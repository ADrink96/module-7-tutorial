const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const jwt = require('jwt-simple');
require('dotenv').config();

const User = require('./models/user');

const app = express();
const port = process.env.PORT || 3000;
const secret = 'super secret';
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb+srv://apullum3_db_user:Ryker0129@aubriedrinwalter.tnwddos.mongodb.net/module7db?retryWrites=true&w=majority&appName=AubrieDrinwalter';

// Middleware
app.use(cors());
app.use(express.json());

// Connect to MongoDB
mongoose.connect(MONGODB_URI)
  .then(() => console.log('✅ Connected to MongoDB'))
  .catch(err => console.error('❌ MongoDB connection error:', err));

// ============== ROUTES ==============

// Create a new user (Registration)
app.post('/api/user', async (req, res) => {
  // Check if username/password provided
  if (!req.body.username || !req.body.password) {
    return res.status(400).json({ error: 'Missing username or password' });
  }

  try {
    // Create new user
    const newUser = new User({
      username: req.body.username,
      password: req.body.password,
      status: req.body.status || 'active'
    });

    await newUser.save();
    res.sendStatus(201); // User created
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// Login / Authenticate user (POST /api/auth)
app.post('/api/auth', async (req, res) => {
  // Check if username/password provided
  if (!req.body.username || !req.body.password) {
    return res.status(400).json({ error: 'Missing username or password' });
  }

  // Find user by username
  try {
    const user = await User.findOne({ username: req.body.username });
    
    // Connection or server error handled by catch
    
    // User not found
    if (!user) {
      return res.status(401).json({ error: 'Bad username' });
    }
    
    // Check if password matches
    if (user.password !== req.body.password) {
      return res.status(401).json({ error: 'Bad password' });
    }
    
    // Successful login - create token
    const username2 = user.username;
    const token = jwt.encode(user.username, secret);
    const auth = 1; // 1 = authorized
    
    // Send back the token and user info
    res.json({ username2, token, auth });
  } catch (err) {
    res.status(400).send(err);
  }
});

// Check status - Protected route (GET /api/status)
app.get('/api/status', async (req, res) => {
  // Check for X-Auth header
  if (!req.headers['x-auth']) {
    return res.status(401).json({ error: 'Missing X-Auth header' });
  }

  try {
    // Get token from X-Auth header
    const token = req.headers['x-auth'];
    
    // Decode the token
    const decoded = jwt.decode(token, secret);
    
    // Find all users and return username and status
    const users = await User.find({}, 'username status');
    
    res.json(users);
  } catch (e) {
    res.status(401).json({ error: 'Invalid token' });
  }
});

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'Server is running', port: port });
});

// Start server
app.listen(port, () => {
  console.log(`🚀 Server is running on Port ${port}`);
});
