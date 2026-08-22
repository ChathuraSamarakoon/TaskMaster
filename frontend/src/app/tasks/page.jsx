'use client';

import { useState, useEffect } from 'react';
import { format } from 'date-fns';
import toast, { Toaster } from 'react-hot-toast';
import api from '../../lib/api';
import TaskForm from '../../components/TaskForm';

export default function TasksPage() {
    const [tasks, setTasks] = useState([]);
    const [loading, setLoading] = useState(true);
    
    // Search and Filter state management
    const [searchQuery, setSearchQuery] = useState('');
    const [statusFilter, setStatusFilter] = useState('All');

    // Modal state management
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingTask, setEditingTask] = useState(null);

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

    const fetchTasksAgain = async () => {
        try {
            const response = await api.get('/tasks');
            setTasks(response.data);
        } catch (error) {
            console.error('Error fetching tasks:', error);
            toast.error('Failed to load tasks');
        }
    };

    const openAddModal = () => {
        setEditingTask(null);
        setIsModalOpen(true);
    };

    const openEditModal = (task) => {
        setEditingTask(task);
        setIsModalOpen(true);
    };

    const closeModal = () => {
        setIsModalOpen(false);
        setEditingTask(null);
    };

    const handleSaveTask = async (taskData) => {
        try {
            if (editingTask) {
                await api.put(`/tasks/${editingTask._id}`, taskData);
                toast.success('Task updated successfully!');
            } else {
                await api.post('/tasks', taskData);
                toast.success('Task created successfully!');
            }
            fetchTasksAgain();
            closeModal();
        } catch (error) {
            console.error('Error saving task:', error);
            toast.error('Failed to save task');
        }
    };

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

    // Filter tasks based on search query and selected status
    const filteredTasks = tasks.filter((task) => {
        const matchesSearch = task.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                              (task.description && task.description.toLowerCase().includes(searchQuery.toLowerCase()));
        
        const matchesStatus = statusFilter === 'All' || task.status === statusFilter;
        
        return matchesSearch && matchesStatus;
    });

    return (
        <div className="flex flex-col h-full">
            <Toaster position="top-right" />

            {/* Header Section */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-6 gap-4">
                <div>
                    <h1 className="text-3xl font-bold text-gray-900 mb-1">All Tasks</h1>
                    <p className="text-gray-500 text-sm">Manage and track your project tasks.</p>
                </div>
                <button 
                    onClick={openAddModal}
                    className="bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-2.5 rounded-lg font-medium text-sm transition-colors flex items-center gap-2 shadow-sm whitespace-nowrap"
                >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4"></path>
                    </svg>
                    Add Task
                </button>
            </div>

            {/* Search and Filter Section */}
            <div className="flex flex-col sm:flex-row gap-4 mb-6">
                {/* Search Bar */}
                <div className="relative flex-1">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <svg className="h-5 w-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path>
                        </svg>
                    </div>
                    <input
                        type="text"
                        placeholder="Search tasks..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="pl-10 w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 text-sm"
                    />
                </div>

                {/* Status Filter Dropdown */}
                <select
                    value={statusFilter}
                    onChange={(e) => setStatusFilter(e.target.value)}
                    className="px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 text-sm bg-white min-w-[150px]"
                >
                    <option value="All">All Statuses</option>
                    <option value="Pending">Pending</option>
                    <option value="In Progress">In Progress</option>
                    <option value="Completed">Completed</option>
                </select>
            </div>

            {/* Tasks List / Table Section */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
                
                {/* Table Header */}
                <div className="grid grid-cols-12 gap-4 p-4 bg-gray-50 border-b border-gray-200 text-xs font-semibold text-gray-500 uppercase tracking-wider hidden sm:grid">
                    <div className="col-span-3">Task Title</div>
                    <div className="col-span-3">Description</div>
                    <div className="col-span-2">Status</div>
                    <div className="col-span-2">Due Date</div>
                    <div className="col-span-2 text-right">Actions</div>
                </div>

                <div className="divide-y divide-gray-100">
                    {loading ? (
                        <div className="p-8 text-center text-gray-500">Loading tasks...</div>
                    ) : filteredTasks.length === 0 ? (
                        <div className="p-8 text-center text-gray-500">
                            {tasks.length === 0 ? 'No tasks found. Click "Add Task" to create one.' : 'No tasks match your search or filter.'}
                        </div>
                    ) : (
                        filteredTasks.map((task) => (
                            <div key={task._id} className="grid grid-cols-1 sm:grid-cols-12 gap-4 p-4 items-center hover:bg-gray-50 transition-colors">
                                
                                {/* Title */}
                                <div className="sm:col-span-3">
                                    <p className="text-sm font-semibold text-gray-900 truncate">{task.title}</p>
                                </div>
                                
                                {/* Description */}
                                <div className="sm:col-span-3">
                                    <p className="text-sm text-gray-600 truncate">
                                        {task.description || '-'}
                                    </p>
                                </div>
                                
                                {/* Status */}
                                <div className="sm:col-span-2 flex items-center">
                                    <span className={`inline-block px-2.5 py-1 rounded-full text-xs font-medium
                                        ${task.status === 'Pending' ? 'bg-yellow-100 text-yellow-700' : ''}
                                        ${task.status === 'In Progress' ? 'bg-indigo-100 text-indigo-700' : ''}
                                        ${task.status === 'Completed' ? 'bg-emerald-100 text-emerald-700' : ''}
                                    `}>
                                        {task.status}
                                    </span>
                                </div>

                                {/*  Due Date  */}
                                <div className="sm:col-span-2 flex items-center">
                                    <p className="text-sm text-gray-600">
                                        {task.dueDate ? format(new Date(task.dueDate), 'MMM d, yyyy') : '-'}
                                    </p>
                                </div>
                                
                                {/* Actions */}
                                <div className="sm:col-span-2 flex justify-end gap-2">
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