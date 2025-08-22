const express = require('express');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

// Health
app.get('/api/health', (req, res) => {
  res.json({ ok: true, service: 'multi-api', time: new Date().toISOString() });
});

// Mount 3 routers
const usersRoute = require('./routes/users');
const userLocationRoute = require('./routes/userLocation');
const userProfessionRoute = require('./routes/userProfession');

app.use('/api/users', usersRoute);
app.use('/api/user-locations', userLocationRoute);
app.use('/api/user-professions', userProfessionRoute);

// Errors
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ error: 'Internal Server Error' });
});

app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
