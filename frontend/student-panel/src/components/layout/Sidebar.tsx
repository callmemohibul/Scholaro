import React from 'react';
import { NavLink } from 'react-router-dom';
import {
    Home,
    BookOpen,
    Search,
    Trophy,
    MessageSquare,
    User,
    Settings,
    ChevronRight,
    PlayCircle,
    FileText,
    X,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { useUIStore } from '@/store';
import { cn } from '@/lib/utils';

interface NavigationItem {
    label: string;
    href: string;
    icon: React.ComponentType<{ className?: string }>;
    badge?: string | number;
}

const mainNavigation: NavigationItem[] = [
    {
        label: 'Dashboard',
        href: '/dashboard',
        icon: Home,
    },
    {
        label: 'Course Catalog',
        href: '/courses',
        icon: Search,
    },
    {
        label: 'My Learning',
        href: '/my-learning',
        icon: BookOpen,
    },
    {
        label: 'Progress',
        href: '/progress',
        icon: Trophy,
    },
    {
        label: 'Discussions',
        href: '/discussions',
        icon: MessageSquare,
        badge: 5,
    },
];

const accountNavigation: NavigationItem[] = [
    {
        label: 'Profile',
        href: '/profile',
        icon: User,
    },
    {
        label: 'Settings',
        href: '/settings',
        icon: Settings,
    },
];

// Mock enrolled courses data - in real app this would come from API
const enrolledCourses = [
    {
        id: '1',
        title: 'Introduction to React',
        progress: 75,
        nextLesson: 'State Management with Hooks',
    },
    {
        id: '2',
        title: 'Advanced TypeScript',
        progress: 45,
        nextLesson: 'Generic Types',
    },
    {
        id: '3',
        title: 'Node.js Fundamentals',
        progress: 20,
        nextLesson: 'Express.js Basics',
    },
];

export function Sidebar() {
    const { sidebarOpen, setSidebarOpen } = useUIStore();
    // const { user } = useAuthStore();
    // const location = useLocation();

    const closeSidebar = () => setSidebarOpen(false);

    return (
        <>
            {/* Mobile overlay */}
            {sidebarOpen && (
                <div
                    className="fixed inset-0 z-40 bg-black/50 md:hidden"
                    onClick={closeSidebar}
                    aria-hidden="true"
                />
            )}

            {/* Sidebar */}
            <aside
                className={cn(
                    'fixed left-0 top-16 z-40 h-[calc(100vh-4rem)] w-64 transform border-r border-border/40 bg-card/95 backdrop-blur-md text-foreground transition-transform duration-300 ease-in-out md:translate-x-0 shadow-lg',
                    sidebarOpen ? 'translate-x-0' : '-translate-x-full'
                )}
                aria-label="Sidebar navigation"
            >
                <div className="flex h-full flex-col overflow-y-auto">
                    {/* Mobile close button */}
                    <div className="flex justify-end p-4 md:hidden border-b border-border/40">
                        <Button
                            variant="ghost"
                            size="icon"
                            onClick={closeSidebar}
                            aria-label="Close sidebar"
                            className="hover:bg-accent/80 rounded-xl transition-all duration-200"
                        >
                            <X className="h-5 w-5" />
                        </Button>
                    </div>

                    {/* Main Navigation */}
                    <nav className="flex-1 space-y-2 px-4 py-6">
                        <div className="space-y-2">
                            {mainNavigation.map((item) => (
                                <NavLink
                                    key={item.href}
                                    to={item.href}
                                    className={({ isActive }) =>
                                        cn(
                                            'flex items-center rounded-xl px-4 py-3 text-sm font-medium transition-all duration-200 hover:bg-accent/80 focus:bg-accent/80 focus:outline-none group',
                                            isActive
                                                ? 'bg-primary/10 text-primary shadow-sm border border-primary/20'
                                                : 'text-foreground/80 hover:text-foreground'
                                        )
                                    }
                                    onClick={() => {
                                        // Close sidebar on mobile when navigating
                                        if (window.innerWidth < 768) {
                                            closeSidebar();
                                        }
                                    }}
                                >
                                    <item.icon className="mr-3 h-5 w-5 group-hover:scale-110 transition-transform duration-200" />
                                    <span className="flex-1 font-medium">{item.label}</span>
                                    {item.badge && (
                                        <Badge variant="secondary" className="ml-auto bg-primary/20 text-primary">
                                            {item.badge}
                                        </Badge>
                                    )}
                                </NavLink>
                            ))}
                        </div>

                        {/* Currently Enrolled Courses */}
                        <div className="mt-8">
                            <h3 className="px-4 text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-3">
                                My Courses
                            </h3>
                            <div className="space-y-2">
                                {enrolledCourses.map((course) => (
                                    <div key={course.id} className="px-2">
                                        <NavLink
                                            to={`/courses/${course.id}`}
                                            className="block rounded-xl p-3 text-sm hover:bg-accent/60 focus:bg-accent/60 focus:outline-none transition-all duration-200 group"
                                        >
                                            <div className="flex items-center justify-between mb-2">
                                                <span className="font-medium truncate text-foreground/90 group-hover:text-foreground">
                                                    {course.title}
                                                </span>
                                                <ChevronRight className="h-4 w-4 text-muted-foreground group-hover:text-primary transition-colors duration-200" />
                                            </div>
                                            <Progress value={course.progress} className="h-2 mb-2" />
                                            <div className="flex items-center text-xs text-muted-foreground">
                                                <PlayCircle className="mr-2 h-3 w-3" />
                                                <span className="truncate">{course.nextLesson}</span>
                                            </div>
                                        </NavLink>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Quick Actions */}
                        <div className="mt-8">
                            <h3 className="px-4 text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-3">
                                Quick Actions
                            </h3>
                            <div className="space-y-2 px-2">
                                <Button
                                    variant="ghost"
                                    className="w-full justify-start h-10 hover:bg-accent/60 rounded-xl transition-all duration-200 group"
                                    asChild
                                >
                                    <NavLink to="/courses/new">
                                        <BookOpen className="mr-3 h-4 w-4 group-hover:scale-110 transition-transform duration-200" />
                                        <span className="font-medium">Browse Courses</span>
                                    </NavLink>
                                </Button>
                                <Button
                                    variant="ghost"
                                    className="w-full justify-start h-10 hover:bg-accent/60 rounded-xl transition-all duration-200 group"
                                    asChild
                                >
                                    <NavLink to="/assignments">
                                        <FileText className="mr-3 h-4 w-4 group-hover:scale-110 transition-transform duration-200" />
                                        <span className="font-medium">View Assignments</span>
                                    </NavLink>
                                </Button>
                            </div>
                        </div>
                    </nav>

                    {/* Account Navigation */}
                    <div className="border-t border-border/40 p-4 bg-muted/30">
                        <div className="space-y-2">
                            {accountNavigation.map((item) => (
                                <NavLink
                                    key={item.href}
                                    to={item.href}
                                    className={({ isActive }) =>
                                        cn(
                                            'flex items-center rounded-xl px-4 py-3 text-sm font-medium transition-all duration-200 hover:bg-accent/80 focus:bg-accent/80 focus:outline-none group',
                                            isActive
                                                ? 'bg-primary/10 text-primary shadow-sm border border-primary/20'
                                                : 'text-foreground/80 hover:text-foreground'
                                        )
                                    }
                                    onClick={() => {
                                        if (window.innerWidth < 768) {
                                            closeSidebar();
                                        }
                                    }}
                                >
                                    <item.icon className="mr-3 h-5 w-5 group-hover:scale-110 transition-transform duration-200" />
                                    <span className="font-medium">{item.label}</span>
                                </NavLink>
                            ))}
                        </div>
                    </div>
                </div>
            </aside>
        </>
    );
}

export default Sidebar;
