'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function Navbar() {
    const pathname = usePathname();

    return (
        <nav className="bg-white border-b border-gray-200">
            <div className="container mx-auto px-4 flex items-center h-16">
                {/* Branding link  */}
                <Link href="/dashboard" className="text-2xl font-bold text-indigo-700 mr-8">
                    TaskMaster
                </Link>
                
                {/* Navigation links with active states */}
                <div className="flex space-x-6 h-full">
                    <Link 
                        href="/dashboard" 
                        className={`flex items-center px-1 pt-1 text-sm font-medium border-b-2 transition-colors ${
                            pathname === '/dashboard' || pathname === '/'
                                ? 'text-gray-900 border-indigo-700' 
                                : 'text-gray-600 border-transparent hover:text-gray-900 hover:border-gray-300'
                        }`}
                    >
                        Dashboard
                    </Link>
                    <Link 
                        href="/tasks" 
                        className={`flex items-center px-1 pt-1 text-sm font-medium border-b-2 transition-colors ${
                            pathname === '/tasks' 
                                ? 'text-gray-900 border-indigo-700' 
                                : 'text-gray-600 border-transparent hover:text-gray-900 hover:border-gray-300'
                        }`}
                    >
                        Tasks
                    </Link>
                </div>
            </div>
        </nav>
    );
}