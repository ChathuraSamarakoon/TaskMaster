import './globals.css';
import Navbar from '../components/Navbar';

export const metadata = {
    title: 'TaskMaster',
    description: 'Task Management System Web Application',
};

export default function RootLayout({ children }) {
    return (
        <html lang="en">
            <body className="bg-[#f8f9fa] min-h-screen flex flex-col text-gray-800">
                <Navbar />
                
                <main className="container mx-auto p-4 md:p-8 flex-grow">
                    {children}
                </main>
            </body>
        </html>
    );
}