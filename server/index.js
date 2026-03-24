const express = require('express');
const cors = require('cors');
require('dotenv').config();

const authRoutes = require('./routes/auth');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use('/api', authRoutes);

// Database initialization (optional check)
const db = require('./db');
db.query('SELECT NOW()', (err, res) => {
  if (err) {
    console.error('Error connecting to database:', err.stack);
  } else {
    console.log('Database connected successfully at:', res.rows[0].now);
  }
});

// Hello world
app.get('/', (req, res) => {
  res.send('API running on port ' + PORT);
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
