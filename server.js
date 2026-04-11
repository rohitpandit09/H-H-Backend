const express = require('express');
const cors = require('cors');
require('dotenv').config();
const authRoutes = require('./src/routes/authRoutes');
const monumentRoutes = require('./src/routes/monumentRoutes');
const translationRoutes = require('./src/routes/translationRoutes');
const expertRoutes = require('./src/routes/expertRoutes');
const eventRoutes = require('./src/routes/eventRoutes');

const connectDB = require('./src/config/db');

const app = express();

// Middleware
app.use(express.json());
app.use(cors());
app.use('/api/auth', authRoutes);
app.use('/api/monuments', monumentRoutes);
app.use('/api/translate', translationRoutes);
app.use('/api/experts', expertRoutes);
app.use('/api/events', eventRoutes);

// DB connection
connectDB();

// Test route
app.get('/', (req, res) => {
    res.send('API running...');
});

// Routes (we’ll plug later)

// Server start
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});