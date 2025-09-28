const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  username: { type: String, required: true, unique: true, index: true },
  email:    { type: String, required: true, unique: true, lowercase: true, index: true },
  mobile:   { type: String, unique: true, sparse: true },
  password: { type: String },
  role:     { type: String, enum: ['Founder','Entrepreneur','Investor'], default: 'Entrepreneur' },
  profilePic: String,
  isEmailVerified: { type: Boolean, default: false },
  isMobileVerified: { type: Boolean, default: false },
  emailVerifyToken: String,
  emailVerifyExpires: Date,
  otp: String,
  otpExpires: Date,
  googleId: String,
}, { timestamps: true });

module.exports = mongoose.model('User', userSchema);
