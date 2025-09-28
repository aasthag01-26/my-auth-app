const express = require('express');
const router = express.Router();
const crypto = require('crypto');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { OAuth2Client } = require('google-auth-library');
const User = require('../models/User');
const sendEmail = require('../utils/sendEmail'); // we will create

const client = new OAuth2Client(process.env.GOOGLE_CLIENT_ID);

// 1) check username availability
router.get('/check-username', async (req, res) => {
  const { username } = req.query;
  if (!username) return res.status(400).json({ ok: false, msg: 'username required' });
  const exists = await User.findOne({ username: username.toLowerCase() });
  res.json({ available: !exists });
});

// 2) signup
router.post('/signup', async (req, res) => {
  const { username, email, password, mobile } = req.body;
  if (!username || !email || !password) return res.status(400).json({ msg: 'missing fields' });

  // check uniqueness
  if (await User.findOne({ $or: [{ username: username.toLowerCase() }, { email: email.toLowerCase() }] })) {
    return res.status(400).json({ msg: 'username or email already exists' });
  }

  const hash = await bcrypt.hash(password, 10);
  const emailToken = crypto.randomBytes(32).toString('hex');

  const u = new User({
    username: username.toLowerCase(),
    email: email.toLowerCase(),
    password: hash,
    mobile,
    emailVerifyToken: emailToken,
    emailVerifyExpires: Date.now() + 24 * 60 * 60 * 1000
  });
  await u.save();

  // send verification email
  const verifyUrl = `${process.env.BASE_URL}/api/auth/verify-email?token=${emailToken}&email=${u.email}`;
  await sendEmail(u.email, 'Verify your email', `Click ${verifyUrl}`);

  // generate OTP for mobile
  const otp = Math.floor(100000 + Math.random() * 900000).toString();
  u.otp = otp;
  u.otpExpires = Date.now() + 10 * 60 * 1000;
  await u.save();

  // TODO: send via Twilio or other SMS provider

  return res.json({ msg: 'signup created. verify email & mobile', userId: u._id });
});

// 3) verify email
router.get('/verify-email', async (req, res) => {
  const { token, email } = req.query;
  const u = await User.findOne({
    email,
    emailVerifyToken: token,
    emailVerifyExpires: { $gt: Date.now() }
  });
  if (!u) return res.status(400).send('Invalid or expired token');

  u.isEmailVerified = true;
  u.emailVerifyToken = undefined;
  u.emailVerifyExpires = undefined;
  await u.save();

  res.send('Email verified. You can close this tab and login.');
});

// 4) verify otp
router.post('/verify-otp', async (req, res) => {
  const { email, otp } = req.body;
  const u = await User.findOne({ email });
  if (!u || !u.otp || u.otpExpires < Date.now()) return res.status(400).json({ msg: 'OTP invalid or expired' });
  if (u.otp !== otp) return res.status(400).json({ msg: 'Wrong OTP' });

  u.isMobileVerified = true;
  u.otp = undefined;
  u.otpExpires = undefined;
  await u.save();

  res.json({ msg: 'mobile verified' });
});

// 5) login
router.post('/login', async (req, res) => {
  const { emailOrUsername, password } = req.body;
  const u = await User.findOne({
    $or: [{ email: emailOrUsername.toLowerCase() }, { username: emailOrUsername.toLowerCase() }]
  });
  if (!u) return res.status(400).json({ msg: 'invalid credentials' });

  const ok = await bcrypt.compare(password, u.password);
  if (!ok) return res.status(400).json({ msg: 'invalid credentials' });

  if (!u.isEmailVerified) return res.status(403).json({ msg: 'Please verify email first' });

  const token = jwt.sign({ userId: u._id, role: u.role }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN
  });

  res.json({ token, user: { id: u._id, username: u.username, role: u.role } });
});

// 6) google login
router.post('/google', async (req, res) => {
  try {
    const { id_token } = req.body;
    if (!id_token) return res.status(400).json({ msg: 'id_token required' });

    const ticket = await client.verifyIdToken({
      idToken: id_token,
      audience: process.env.GOOGLE_CLIENT_ID
    });
    const payload = ticket.getPayload();

    let user = await User.findOne({ email: payload.email });
    if (!user) {
      user = new User({
        email: payload.email,
        username: payload.email.split('@')[0], // may need collision handling
        googleId: payload.sub,
        isEmailVerified: true,
        profilePic: payload.picture
      });
      await user.save();
    }

    const token = jwt.sign({ userId: user._id, role: user.role }, process.env.JWT_SECRET, {
      expiresIn: process.env.JWT_EXPIRES_IN
    });

    res.json({
      token,
      user: { id: user._id, username: user.username, role: user.role }
    });
  } catch (err) {
    console.error(err);
    res.status(401).json({ msg: 'Invalid Google token' });
  }
});

module.exports = router;
