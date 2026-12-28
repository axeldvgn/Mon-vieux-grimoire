const express = require('express');

const app = express();

const cors = require('cors');
app.use(cors());

app.use(express.json());

app.get('/api/test', (req, res) => {
  res.status(200).json({ message: 'API OK' });
});

const bookRoutes = require('./routes/books');
app.use('/api/books', bookRoutes);

const userRoutes = require('./routes/users');
app.use('/api/auth', userRoutes);

module.exports = app;
