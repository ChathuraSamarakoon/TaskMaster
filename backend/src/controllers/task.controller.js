const Task = require('../models/Task');

// Get all tasks
const getAllTasks = async (req, res) => {
    try {
        // Fetch all tasks from the database
        const tasks = await Task.find({});
        res.status(200).json(tasks);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching tasks', error: error.message });
    }
};

// Get a single task by ID
const getTaskById = async (req, res) => {
    try {
        const task = await Task.findById(req.params.id);
        if (!task) {
            return res.status(404).json({ message: 'Task not found' });
        }
        res.status(200).json(task);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching task', error: error.message });
    }
};

// Create a new task
const createTask = async (req, res) => {
    try {
        // Create and save the new task
        const newTask = await Task.create(req.body);
        res.status(201).json(newTask);
    } catch (error) {
        res.status(400).json({ message: 'Error creating task', error: error.message });
    }
};

// Update an existing task
const updateTask = async (req, res) => {
    try {
        // Find task by ID and update it, returning the newly updated document
        const updatedTask = await Task.findByIdAndUpdate(
            req.params.id, 
            req.body, 
            { new: true, runValidators: true }
        );
        if (!updatedTask) {
            return res.status(404).json({ message: 'Task not found' });
        }
        res.status(200).json(updatedTask);
    } catch (error) {
        res.status(400).json({ message: 'Error updating task', error: error.message });
    }
};

// Delete a task
const deleteTask = async (req, res) => {
    try {
        const deletedTask = await Task.findByIdAndDelete(req.params.id);
        if (!deletedTask) {
            return res.status(404).json({ message: 'Task not found' });
        }
        res.status(200).json({ message: 'Task deleted successfully' });
    } catch (error) {
        res.status(500).json({ message: 'Error deleting task', error: error.message });
    }
};

// Get task statistics using Mongoose aggregation pipeline
const getTaskStats = async (req, res) => {
    try {
        // Group tasks by their status and count them
        const stats = await Task.aggregate([
            {
                $group: {
                    _id: '$status',
                    count: { $sum: 1 }
                }
            }
        ]);
        res.status(200).json(stats);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching task stats', error: error.message });
    }
};

// Get the 5 most recently created tasks
const getRecentTasks = async (req, res) => {
    try {
        // Find tasks, sort by createdAt in descending order (-1), and limit to 5
        const recentTasks = await Task.find().sort({ createdAt: -1 }).limit(5);
        res.status(200).json(recentTasks);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching recent tasks', error: error.message });
    }
};

module.exports = {
    getAllTasks,
    getTaskById,
    createTask,
    updateTask,
    deleteTask,
    getTaskStats,
    getRecentTasks
};