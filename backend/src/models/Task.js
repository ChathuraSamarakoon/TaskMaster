const mongoose = require('mongoose');

// Define the schema for a Task based on project requirements
const taskSchema = new mongoose.Schema({
    title: {
        type: String,
        required: [true, 'Task title is required']
    },
    description: {
        type: String
    },
    status: {
        type: String,
        enum: ['Pending', 'In Progress', 'Completed'],
        default: 'Pending'
    },
    dueDate: {
        type: Date
    }
}, {
    timestamps: true 
});

module.exports = mongoose.model('Task', taskSchema);