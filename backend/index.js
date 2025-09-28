require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const http = require('http');

const authRoutes = require('./routes/auth'); // create next

const app = express();
app.use(cors({ origin: 'http://localhost:3000', credentials: true }));
app.use(express.json());
app.use('/api/auth', authRoutes);

const server = http.createServer(app);
const { Server } = require('socket.io');
const io = new Server(server, { cors: { origin: "http://localhost:3000", credentials: true } });

// basic socket handlers (for chat)
io.on('connection', socket => {
  console.log('socket connected', socket.id);
  socket.on('join', (userId) => { socket.join(userId); });
  socket.on('private_message', ({ to, from, text }) => {
    // save to DB (call your function) ...
    io.to(to).emit('private_message', { from, text, createdAt: new Date() });
  });
});

mongoose.connect(process.env.MONGO_URI).then(() => {
  console.log('mongo connected');
  const PORT = process.env.PORT || 5000;
  server.listen(PORT, ()=> console.log('server', PORT));
}).catch(err => console.error(err));
