export default function DashboardCards({ stats }) {
    const { total = 0, pending = 0, inProgress = 0, completed = 0 } = stats || {};

    return (
        // Grid layout to display cards responsively (1 column on mobile, 4 on desktop)
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            
            {/* Total Tasks Card */}
            <div className="bg-white rounded-xl p-6 border border-gray-200 shadow-sm flex flex-col justify-between">
                <div className="flex justify-between items-start">
                    <span className="text-gray-500 text-sm font-medium">Total Tasks</span>
                    
                    <div className="p-2 bg-gray-100 rounded-md">
                        <svg className="w-4 h-4 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 10h16M4 14h16M4 18h16"></path>
                        </svg>
                    </div>
                </div>
                <span className="text-4xl font-bold text-gray-900 mt-4">{total}</span>
            </div>

            {/* Pending Card  */}
            <div className="bg-white rounded-xl p-6 border border-gray-200 border-t-4 border-t-yellow-400 shadow-sm flex flex-col justify-between">
                <div className="flex justify-between items-start">
                    <span className="text-gray-500 text-sm font-medium">Pending</span>
                    <div className="p-2 bg-yellow-50 rounded-md">
                        <svg className="w-4 h-4 text-yellow-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                        </svg>
                    </div>
                </div>
                <span className="text-4xl font-bold text-gray-900 mt-4">{pending}</span>
            </div>

            {/* In Progress Card */}
            <div className="bg-white rounded-xl p-6 border border-gray-200 border-t-4 border-t-indigo-500 shadow-sm flex flex-col justify-between">
                <div className="flex justify-between items-start">
                    <span className="text-gray-500 text-sm font-medium">In Progress</span>
                    <div className="p-2 bg-indigo-50 rounded-md">
                        <svg className="w-4 h-4 text-indigo-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"></path>
                        </svg>
                    </div>
                </div>
                <span className="text-4xl font-bold text-gray-900 mt-4">{inProgress}</span>
            </div>

            {/* Completed Card  */}
            <div className="bg-white rounded-xl p-6 border border-gray-200 border-t-4 border-t-emerald-400 shadow-sm flex flex-col justify-between">
                <div className="flex justify-between items-start">
                    <span className="text-gray-500 text-sm font-medium">Completed</span>
                    <div className="p-2 bg-emerald-50 rounded-md">
                        <svg className="w-4 h-4 text-emerald-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                        </svg>
                    </div>
                </div>
                <span className="text-4xl font-bold text-gray-900 mt-4">{completed}</span>
            </div>

        </div>
    );
}