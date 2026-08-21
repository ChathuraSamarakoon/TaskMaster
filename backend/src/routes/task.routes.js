const express = require('express');
const router = express.Router();
const { 
    getAllTasks, 
    getTaskById, 
    createTask, 
    updateTask, 
    deleteTask 
} = require('../controllers/task.controller');

// Map endpoints to their respective controller functions
router.route('/')
    .get(getAllTasks)
    .post(createTask);

router.route('/:id')
    .get(getTaskById)
    .put(updateTask)
    .delete(deleteTask);

module.exports = router;