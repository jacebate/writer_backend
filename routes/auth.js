const express = require('express');
const router = express.Router();

// Simple authentication (replace with proper auth in production)
const ADMIN_USERNAME = process.env.ADMIN_USERNAME || 'biggiewareku';
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || '@Faded2002369';

// Login endpoint
router.post('/login', (req, res) => {
  try {
    const { username, password } = req.body;

    if (!username || !password) {
      return res.status(400).json({
        success: false,
        error: 'Username and password are required'
      });
    }

    if (username === ADMIN_USERNAME && password === ADMIN_PASSWORD) {
      // In a real app, you'd generate a JWT token here
      res.json({
        success: true,
        message: 'Login successful',
        user: {
          username: ADMIN_USERNAME,
          role: 'admin'
        },
        // Simple token for demo (use JWT in production)
        token: 'demo-admin-token-' + Date.now()
      });
    } else {
      res.status(401).json({
        success: false,
        error: 'Invalid credentials'
      });
    }
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Login failed'
    });
  }
});

// Verify token (simple demo version)
router.post('/verify', (req, res) => {
  try {
    const { token } = req.body;

    if (token && token.startsWith('demo-admin-token-')) {
      res.json({
        success: true,
        valid: true,
        user: {
          username: ADMIN_USERNAME,
          role: 'admin'
        }
      });
    } else {
      res.json({
        success: false,
        valid: false
      });
    }
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Token verification failed'
    });
  }
});

// Logout endpoint
router.post('/logout', (req, res) => {
  res.json({
    success: true,
    message: 'Logout successful'
  });
});

module.exports = router;