const express = require('express');
const router = express.Router();
const db = require('../db');

// GET /api/projects - Fetch all projects ordered by display_order
router.get('/', async (req, res, next) => {
  try {
    const [rows] = await db.query('SELECT * FROM projects ORDER BY display_order ASC');
    res.json(rows);
  } catch (err) {
    console.error('Error fetching projects:', err.message);
    next(err); // Pass error to global error handling middleware
  }
});

module.exports = router;
