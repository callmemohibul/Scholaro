import React from 'react';
import { Outlet } from 'react-router-dom';
import Header from './Header';
import Sidebar from './Sidebar';

import { cn } from '@/lib/utils';

interface StudentLayoutProps {
    children?: React.ReactNode;
}

export function StudentLayout({ children }: StudentLayoutProps) {
    // const { sidebarOpen } = useUIStore();

    return (
        <div className="min-h-screen bg-gradient-to-br from-background via-accent/20 to-background">
            {/* Header */}
            <Header />

            <div className="flex">
                {/* Sidebar */}
                <Sidebar />

                {/* Main content */}
                <main
                    className={cn(
                        'flex-1 transition-all duration-300 ease-in-out',
                        'md:ml-64', // Always add margin on desktop when sidebar is present
                        'min-h-[calc(100vh-4rem)]' // Account for header height
                    )}
                >
                    <div className="container mx-auto px-4 py-8 md:py-10 max-w-7xl">
                        <div className="animate-fade-in">
                            {children || <Outlet />}
                        </div>
                    </div>
                </main>
            </div>
        </div>
    );
}

export default StudentLayout;
