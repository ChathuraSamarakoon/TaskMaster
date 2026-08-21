'use client'; 

import { useState, useEffect } from 'react';
import api from '../../lib/api';
import DashboardCards from '../../components/DashboardCards';
import PieChart from '../../components/PieChart';
import RecentTasks from '../../components/RecentTasks';

export default function Dashboard() {
    
    const [stats, setStats] = useState({ total: 0, pending: 0, inProgress: 0, completed: 0 });
    
    const [recentTasks, setRecentTasks] = useState([]);
    
    // States for handling loading and errors
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        // Function to fetch both stats and recent tasks concurrently
        const fetchDashboardData = async () => {
            try {
                setLoading(true);
                
                // Using Promise.all to make both API calls at the same time for better performance
                const [statsResponse, recentResponse] = await Promise.all([
                    api.get('/tasks/stats'),
                    api.get('/tasks/recent')
                ]);

                
                const statsData = statsResponse.data;
                let total = 0, pending = 0, inProgress = 0, completed = 0;

                statsData.forEach(item => {
                    total += item.count;
                    if (item._id === 'Pending') pending = item.count;
                    if (item._id === 'In Progress') inProgress = item.count;
                    if (item._id === 'Completed') completed = item.count;
                });

                // Update states with the fetched and transformed data
                setStats({ total, pending, inProgress, completed });
                setRecentTasks(recentResponse.data);
                
            } catch (err) {
                console.error('Error fetching dashboard data:', err);
                setError('Failed to load dashboard data. Please make sure the backend is running.');
            } finally {
                setLoading(false);
            }
        };

        fetchDashboardData();
    }, []); // Empty dependency array means this runs once when the component mounts

    // Show loading state
    if (loading) {
        return (
            <div className="flex justify-center items-center h-64">
                <div className="text-indigo-600 font-semibold text-lg">Loading dashboard...</div>
            </div>
        );
    }

    // Show error state
    if (error) {
        return (
            <div className="bg-red-50 text-red-600 p-4 rounded-lg text-center border border-red-200">
                {error}
            </div>
        );
    }

    // Main Dashboard UI
    return (
        <div className="flex flex-col gap-6">
            
            {/* Dashboard Header matching your design */}
            <div className="mb-2">
                <h1 className="text-4xl font-extrabold text-gray-900 tracking-tight">Overview</h1>
                <p className="text-gray-500 mt-2 text-sm">Welcome back. Here's what's happening with your tasks today.</p>
            </div>

            {/* Top Cards Section */}
            <DashboardCards stats={stats} />

            {/* Bottom Section: Chart and Recent Tasks side by side on large screens */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <PieChart stats={stats} />
                <RecentTasks tasks={recentTasks} />
            </div>
            
        </div>
    );
}