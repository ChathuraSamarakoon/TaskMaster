const express = require('express');
const cors = require('cors');
const taskRoutes = require('./routes/task.routes');

const app = express();

// Middleware
app.use(cors());
// Parse incoming JSON requests
app.use(express.json());

// Health-check route to verify the server is running
app.get('/api/health', (req, res) => {
    res.status(200).json({ message: 'Server is up and running smoothly!' });
});

// Mount the task routes at /api/tasks
app.use('/api/tasks', taskRoutes);

module.exports = app;