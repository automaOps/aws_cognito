// routes/userLocation.js
const express = require('express');
const router = express.Router();

let locations = []; // in-memory

// GET all locations
router.get('/', (req, res) => {
  res.json(locations);
});

// POST create a location
router.post('/', (req, res) => {
  const { userId, city, country } = req.body || {};
  if (!userId || !city || !country) return res.status(400).json({ error: 'userId, city, country required' });
  const location = { id: locations.length + 1, userId, city, country };
  locations.push(location);
  res.status(201).json(location);
});

module.exports = router;
