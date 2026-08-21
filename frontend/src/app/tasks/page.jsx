'use client';

import { useState, useEffect } from 'react';
import { format } from 'date-fns';
import toast, { Toaster } from 'react-hot-toast';
import api from '../../lib/api';
import TaskForm from '../../components/TaskForm';

export default function TasksPage() {
    const [tasks, setTasks] = useState([]);
    const [loading, setLoading] = useState(true);
    
    // Modal state management
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingTask, setEditingTask] = useState(null);

    // Fetch tasks directly inside useEffect to satisfy React lint rules completely
    useEffect(() => {
        const fetchTasks = async () => {
            try {
                const response = await api.get('/tasks');
                setTasks(response.data);
            } catch (error) {
                console.error('Error fetching tasks:', error);
                toast.error('Failed to load tasks');
            } finally {
                setLoading(false);
            }
        };

        fetchTasks();
    }, []);

    // Keep a standalone fetchTasks reference for updating after add/edit/delete
    const fetchTasksAgain = async () => {
        try {
            const response = await api.get('/tasks');
            setTasks(response.data);
        } catch (error) {
            console.error('Error fetching tasks:', error);
            toast.error('Failed to load tasks');
        }
    };

    // Handle opening the modal for a new task
    const openAddModal = () => {
        setEditingTask(null);
        setIsModalOpen(true);
    };

    // Handle opening the modal to edit an existing task
    const openEditModal = (task) => {
        setEditingTask(task);
        setIsModalOpen(true);
    };

    // Handle closing the modal
    const closeModal = () => {
        setIsModalOpen(false);
        setEditingTask(null);
    };

    // Handle saving a task (both Create and Update)
    const handleSaveTask = async (taskData) => {
        try {
            if (editingTask) {
                // Update existing task
                await api.put(`/tasks/${editingTask._id}`, taskData);
                toast.success('Task updated successfully!');
            } else {
                // Create new task
                await api.post('/tasks', taskData);
                toast.success('Task created successfully!');
            }
            // Refresh the list and close the modal
            fetchTasksAgain();
            closeModal();
        } catch (error) {
            console.error('Error saving task:', error);
            toast.error('Failed to save task');
        }
    };

    // Handle deleting a task
    const handleDelete = async (id) => {
        if (window.confirm('Are you sure you want to delete this task?')) {
            try {
                await api.delete(`/tasks/${id}`);
                toast.success('Task deleted successfully!');
                fetchTasksAgain();
            } catch (error) {
                console.error('Error deleting task:', error);
                toast.error('Failed to delete task');
            }
        }
    };

    return (
        <div className="flex flex-col h-full">
            {/* Toaster component to render our notifications */}
            <Toaster position="top-right" />

            {/* Header Section matching the UI design */}
            <div className="flex justify-between items-end mb-8">
                <div>
                    <h1 className="text-3xl font-bold text-gray-900 mb-1">All Tasks</h1>
                    <p className="text-gray-500 text-sm">Manage and track your project tasks.</p>
                </div>
                <button 
                    onClick={openAddModal}
                    className="bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-2.5 rounded-lg font-medium text-sm transition-colors flex items-center gap-2 shadow-sm"
                >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4"></path>
                    </svg>
                    Add Task
                </button>
            </div>

            {/* Tasks List / Table Section */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
                {/* Table Header */}
                <div className="grid grid-cols-12 gap-4 p-4 bg-gray-50 border-b border-gray-200 text-xs font-semibold text-gray-500 uppercase tracking-wider">
                    <div className="col-span-4">Task Title</div>
                    <div className="col-span-4">Description</div>
                    <div className="col-span-2">Status</div>
                    <div className="col-span-2 text-right">Actions</div>
                </div>

                {/* Table Body */}
                <div className="divide-y divide-gray-100">
                    {loading ? (
                        <div className="p-8 text-center text-gray-500">Loading tasks...</div>
                    ) : tasks.length === 0 ? (
                        <div className="p-8 text-center text-gray-500">No tasks found. Click "Add Task" to create one.</div>
                    ) : (
                        tasks.map((task) => (
                            <div key={task._id} className="grid grid-cols-12 gap-4 p-4 items-center hover:bg-gray-50 transition-colors">
                                {/* Title and Date */}
                                <div className="col-span-4">
                                    <p className="text-sm font-semibold text-gray-900 truncate">{task.title}</p>
                                    <p className="text-xs text-gray-500 mt-0.5">
                                        {task.dueDate ? format(new Date(task.dueDate), 'MMM d, yyyy') : 'No date'}
                                    </p>
                                </div>
                                
                                {/* Description */}
                                <div className="col-span-4">
                                    <p className="text-sm text-gray-600 truncate">
                                        {task.description || '-'}
                                    </p>
                                </div>
                                
                                {/* Status Badge */}
                                <div className="col-span-2">
                                    <span className={`inline-block px-2.5 py-1 rounded-full text-xs font-medium
                                        ${task.status === 'Pending' ? 'bg-yellow-100 text-yellow-700' : ''}
                                        ${task.status === 'In Progress' ? 'bg-indigo-100 text-indigo-700' : ''}
                                        ${task.status === 'Completed' ? 'bg-emerald-100 text-emerald-700' : ''}
                                    `}>
                                        {task.status}
                                    </span>
                                </div>
                                
                                {/* Actions (Edit / Delete) */}
                                <div className="col-span-2 flex justify-end gap-2">
                                    <button 
                                        onClick={() => openEditModal(task)}
                                        className="p-1.5 text-gray-400 hover:text-indigo-600 rounded transition-colors"
                                        title="Edit Task"
                                    >
                                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"></path>
                                        </svg>
                                    </button>
                                    <button 
                                        onClick={() => handleDelete(task._id)}
                                        className="p-1.5 text-gray-400 hover:text-red-600 rounded transition-colors"
                                        title="Delete Task"
                                    >
                                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path>
                                        </svg>
                                    </button>
                                </div>
                            </div>
                        ))
                    )}
                </div>
            </div>

            {/* Render Modal if it is open */}
            {isModalOpen && (
                <TaskForm 
                    key={editingTask ? editingTask._id : 'new-task'} 
                    existingTask={editingTask} 
                    onClose={closeModal} 
                    onSave={handleSaveTask} 
                />
            )}
        </div>
    );
}