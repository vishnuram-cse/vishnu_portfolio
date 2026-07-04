const express = require('express');
const router = express.Router();
const db = require('../db');

// Simple email regex validation
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// POST /api/contact - Submit contact message
router.post('/', async (req, res, next) => {
  try {
    const { name, email, message } = req.body;

    // Validate empty fields
    if (!name || !name.trim()) {
      return res.status(400).json({ error: 'Name field is required' });
    }
    if (!email || !email.trim()) {
      return res.status(400).json({ error: 'Email field is required' });
    }
    if (!message || !message.trim()) {
      return res.status(400).json({ error: 'Message field is required' });
    }

    // Validate email format
    if (!emailRegex.test(email.trim())) {
      return res.status(400).json({ error: 'Invalid email address format' });
    }

    // Insert into database
    const query = 'INSERT INTO messages (name, email, message) VALUES (?, ?, ?)';
    const [result] = await db.query(query, [name.trim(), email.trim(), message.trim()]);

    res.status(201).json({
      success: true,
      message: 'Message sent successfully!',
      messageId: result.insertId
    });
  } catch (err) {
    console.error('Error saving contact message:', err.message);
    next(err); // Pass error to global error handling middleware
  }
});

module.exports = router;
