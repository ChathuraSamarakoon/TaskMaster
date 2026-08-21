const express = require('express');
const router = express.Router();
const { 
    getAllTasks, 
    getTaskById, 
    createTask, 
    updateTask, 
    deleteTask,
    getTaskStats,
    getRecentTasks 
} = require('../controllers/task.controller');

// Map endpoints to their respective controller functions
router.route('/stats')
    .get(getTaskStats);

router.route('/recent')
    .get(getRecentTasks);
    
router.route('/')
    .get(getAllTasks)
    .post(createTask);

router.route('/:id')
    .get(getTaskById)
    .put(updateTask)
    .delete(deleteTask);

module.exports = router;