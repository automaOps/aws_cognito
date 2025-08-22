// routes/users.js
const express = require('express');
const router = express.Router();

let users = []; // in-memory

// GET all users
router.get('/', (req, res) => {
  res.json(users);
});

// POST create user
router.post('/', (req, res) => {
  const { name, age } = req.body || {};
  if (!name || !age) return res.status(400).json({ error: 'Name and age are required' });
  const user = { id: users.length + 1, name, age };
  users.push(user);
  res.status(201).json(user);
});

module.exports = router;
