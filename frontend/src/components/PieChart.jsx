'use client'; 

import { PieChart as RechartsPieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';

export default function PieChart({ stats }) {
    const data = [
        { name: 'Pending', value: stats?.pending || 0, color: '#FBBF24' },      
        { name: 'In Progress', value: stats?.inProgress || 0, color: '#6366F1' }, 
        { name: 'Completed', value: stats?.completed || 0, color: '#34D399' },    
    ];

    const total = data.reduce((sum, item) => sum + item.value, 0);

    return (
        <div className="bg-white rounded-xl p-6 border border-gray-200 shadow-sm flex flex-col h-full">
            <h3 className="text-lg font-bold text-gray-900 mb-2">Task Status Overview</h3>
            
            <div className="flex-grow flex flex-col items-center justify-center">
                {total > 0 ? (
                    <>
                        {/* Chart Area  */}
                        <div className="h-[170px] w-full">
                            <ResponsiveContainer width="100%" height="100%">
                                <RechartsPieChart>
                                    <Pie
                                        data={data}
                                        cx="50%"
                                        cy="50%"
                                        innerRadius={60}
                                        outerRadius={85}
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
                        </div>
                        
                        {/* Custom Legend Area  */}
                        <div className="flex justify-center gap-6 mt-6 flex-wrap w-full relative z-10">
                            {data.map((entry, index) => {
                                const percentage = Math.round((entry.value / total) * 100);
                                
                                return (
                                    <div key={index} className="flex items-start gap-2">
                                        <span 
                                            className="w-3 h-3 rounded-full mt-1" 
                                            style={{ backgroundColor: entry.color }}
                                        ></span>
                                        <div className="text-sm text-gray-600 flex flex-col">
                                            <span className="font-medium text-gray-800">{entry.name}</span>
                                            <span className="text-gray-500 text-xs">({percentage}%)</span>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </>
                ) : (
                    <div className="flex items-center justify-center h-full text-gray-400">
                        No tasks available to chart
                    </div>
                )}
            </div>
        </div>
    );
}