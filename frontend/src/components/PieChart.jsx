'use client'; 

import { PieChart as RechartsPieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';

export default function PieChart({ stats }) {
    // Formatting data for the pie chart based on the fetched stats
    const data = [
        { name: 'Pending', value: stats?.pending || 0, color: '#FBBF24' },      
        { name: 'In Progress', value: stats?.inProgress || 0, color: '#6366F1' }, 
        { name: 'Completed', value: stats?.completed || 0, color: '#34D399' },    
    ];

    // Calculate total to check if there is data to display
    const total = data.reduce((sum, item) => sum + item.value, 0);

    return (
        <div className="bg-white rounded-xl p-6 border border-gray-200 shadow-sm flex flex-col h-full">
            <h3 className="text-lg font-bold text-gray-900 mb-6">Task Status Overview</h3>
            
            <div className="flex-grow min-h-[250px]">
                {total > 0 ? (
                    // ResponsiveContainer makes the chart adapt to its parent size
                    <ResponsiveContainer width="100%" height="100%">
                        <RechartsPieChart>
                            <Pie
                                data={data}
                                cx="50%"
                                cy="50%"
                                innerRadius={70}
                                outerRadius={90}
                                paddingAngle={5}
                                dataKey="value"
                            >
                                {data.map((entry, index) => (
                                    <Cell key={`cell-${index}`} fill={entry.color} />
                                ))}
                            </Pie>
                            <Tooltip />
                        </RechartsPieChart>
                    </ResponsiveContainer>
                ) : (
                    // Fallback UI if there are no tasks yet
                    <div className="flex items-center justify-center h-full text-gray-400">
                        No tasks available to chart
                    </div>
                )}
            </div>
        </div>
    );
}