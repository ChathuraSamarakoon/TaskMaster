import { format } from 'date-fns';

export default function RecentTasks({ tasks }) {
    return (
        <div className="bg-white rounded-xl p-6 border border-gray-200 shadow-sm flex flex-col h-full">
            <div className="flex justify-between items-center mb-6">
                <h3 className="text-lg font-bold text-gray-900">Recent Tasks</h3>
                <span className="text-xs font-bold text-indigo-700 cursor-pointer uppercase tracking-wide">View All</span>
            </div>
            
            <div className="flex flex-col gap-3">
                {tasks && tasks.length > 0 ? (
                    tasks.map((task) => (
                        
                        <div key={task._id} className="flex justify-between items-center p-3 hover:bg-gray-50 rounded-lg border border-gray-100 transition-colors">
                            
                            <div className="flex flex-col">
                                <span className="text-sm font-semibold text-gray-800">{task.title}</span>
                                <span className="text-xs text-gray-500">
                                    {/* Format the due date or show a placeholder if none exists */}
                                    {task.dueDate ? format(new Date(task.dueDate), 'MMM d, yyyy') : 'No Due Date'}
                                </span>
                            </div>
                            
                            
                            <span className={`text-[10px] font-bold px-2 py-1 rounded uppercase tracking-wider
                                ${task.status === 'Pending' ? 'bg-yellow-100 text-yellow-700' : ''}
                                ${task.status === 'In Progress' ? 'bg-indigo-100 text-indigo-700' : ''}
                                ${task.status === 'Completed' ? 'bg-emerald-100 text-emerald-700' : ''}
                            `}>
                                {task.status}
                            </span>
                            
                        </div>
                    ))
                ) : (
                    <div className="text-center text-sm text-gray-400 py-4">No recent tasks</div>
                )}
            </div>
        </div>
    );
}