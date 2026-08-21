const express = require('express');
const cors = require('cors');

const app = express();

// Middleware
app.use(cors());
// Parse incoming JSON requests
app.use(express.json());

// Health-check route to verify the server is running
app.get('/api/health', (req, res) => {
    res.status(200).json({ message: 'Server is up and running smoothly!' });
});

module.exports = app;