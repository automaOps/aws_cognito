// routes/userProfession.js
const express = require('express');
const router = express.Router();

let professions = []; // in-memory

// GET all professions
router.get('/', (req, res) => {
  res.json(professions);
});

// POST create profession
router.post('/', (req, res) => {
  const { userId, title, experience } = req.body || {};
  if (!userId || !title || !experience) return res.status(400).json({ error: 'userId, title, experience required' });
  const profession = { id: professions.length + 1, userId, title, experience };
  professions.push(profession);
  res.status(201).json(profession);
});

module.exports = router;
