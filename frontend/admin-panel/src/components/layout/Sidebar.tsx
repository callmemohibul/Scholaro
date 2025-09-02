import React from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import {
    LayoutDashboard,
    Users,
    BookOpen,
    FileText,
    ClipboardCheck,
    UserCheck,
    Building,
    Settings,
    BarChart3,
    Shield,
    ChevronDown,
    ChevronRight,
    X,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ScrollArea } from '@/components/ui/scroll-area';

interface SidebarProps {
    isOpen: boolean;
    onClose: () => void;
}

interface NavItem {
    title: string;
    href?: string;
    icon: React.ComponentType<{ className?: string }>;
    badge?: string;
    children?: NavItem[];
}

const navigation: NavItem[] = [
    {
        title: 'Dashboard',
        href: '/',
        icon: LayoutDashboard,
    },
    {
        title: 'Users',
        icon: Users,
        children: [
            { title: 'All Users', href: '/users', icon: Users },
            { title: 'Roles & Permissions', href: '/users/roles', icon: Shield },
            { title: 'User Analytics', href: '/users/analytics', icon: BarChart3 },
        ],
    },
    {
        title: 'Courses',
        icon: BookOpen,
        children: [
            { title: 'All Courses', href: '/courses', icon: BookOpen },
            { title: 'Course Analytics', href: '/courses/analytics', icon: BarChart3 },
            { title: 'Categories', href: '/courses/categories', icon: FileText },
        ],
    },
    {
        title: 'Content',
        icon: FileText,
        children: [
            { title: 'Media Library', href: '/content/media', icon: FileText },
            { title: 'Content Moderation', href: '/content/moderation', icon: Shield, badge: '5' },
        ],
    },
    {
        title: 'Assessments',
        icon: ClipboardCheck,
        children: [
            { title: 'All Assessments', href: '/assessments', icon: ClipboardCheck },
            { title: 'Question Bank', href: '/assessments/questions', icon: FileText },
            { title: 'Grading', href: '/assessments/grading', icon: BarChart3 },
        ],
    },
    {
        title: 'Enrollment',
        href: '/enrollment',
        icon: UserCheck,
    },
    {
        title: 'Analytics',
        icon: BarChart3,
        children: [
            { title: 'Overview', href: '/analytics', icon: BarChart3 },
            { title: 'User Analytics', href: '/analytics/users', icon: Users },
            { title: 'Course Analytics', href: '/analytics/courses', icon: BookOpen },
            { title: 'Revenue', href: '/analytics/revenue', icon: BarChart3 },
        ],
    },
    {
        title: 'Organization',
        icon: Building,
        children: [
            { title: 'Settings', href: '/organization/settings', icon: Settings },
            { title: 'Integrations', href: '/organization/integrations', icon: Building },
            { title: 'Billing', href: '/organization/billing', icon: BarChart3 },
        ],
    },
    {
        title: 'System',
        icon: Settings,
        children: [
            { title: 'Health', href: '/system/health', icon: BarChart3 },
            { title: 'Audit Logs', href: '/system/audit', icon: FileText },
            { title: 'Feature Flags', href: '/system/features', icon: Settings },
        ],
    },
];

export function Sidebar({ isOpen, onClose }: SidebarProps) {
    const location = useLocation();
    const [expandedItems, setExpandedItems] = React.useState<Set<string>>(new Set());

    const toggleExpanded = (title: string) => {
        const newExpanded = new Set(expandedItems);
        if (newExpanded.has(title)) {
            newExpanded.delete(title);
        } else {
            newExpanded.add(title);
        }
        setExpandedItems(newExpanded);
    };

    const isActive = (href?: string) => {
        if (!href) return false;
        return location.pathname === href || location.pathname.startsWith(href + '/');
    };

    const isChildActive = (children?: NavItem[]) => {
        if (!children) return false;
        return children.some(child => isActive(child.href));
    };

    // Auto-expand parent items if child is active
    React.useEffect(() => {
        const newExpanded = new Set<string>();
        navigation.forEach(item => {
            if (item.children && isChildActive(item.children)) {
                newExpanded.add(item.title);
            }
        });
        setExpandedItems(newExpanded);
    }, [location.pathname]);

    return (
        <>
            {/* Mobile overlay */}
            {isOpen && (
                <div
                    className="fixed inset-0 z-40 bg-background/80 backdrop-blur-sm md:hidden"
                    onClick={onClose}
                />
            )}

            {/* Sidebar */}
            <aside
                className={cn(
                    "fixed left-0 top-0 z-50 h-full w-64 transform border-r bg-background transition-transform duration-200 ease-in-out md:relative md:translate-x-0",
                    isOpen ? "translate-x-0" : "-translate-x-full"
                )}
            >
                {/* Header */}
                <div className="flex h-16 items-center justify-between border-b px-6">
                    <div className="flex items-center gap-2">
                        <img src={import.meta.env.BASE_URL + 'scholaro.svg'} alt="Scholaro" className="h-8 w-8 rounded-lg" />
                        <span className="font-semibold">Scholaro</span>
                    </div>
                    <Button
                        variant="ghost"
                        size="icon"
                        className="md:hidden"
                        onClick={onClose}
                    >
                        <X className="h-5 w-5" />
                    </Button>
                </div>

                {/* Navigation */}
                <ScrollArea className="flex-1 px-3 py-4">
                    <nav className="space-y-1">
                        {navigation.map((item) => (
                            <div key={item.title}>
                                {item.children ? (
                                    <>
                                        <Button
                                            variant="ghost"
                                            className={cn(
                                                "w-full justify-between px-3 py-2 text-left font-normal",
                                                isChildActive(item.children) && "bg-accent text-accent-foreground"
                                            )}
                                            onClick={() => toggleExpanded(item.title)}
                                        >
                                            <div className="flex items-center gap-3">
                                                <item.icon className="h-4 w-4" />
                                                <span>{item.title}</span>
                                            </div>
                                            {expandedItems.has(item.title) ? (
                                                <ChevronDown className="h-4 w-4" />
                                            ) : (
                                                <ChevronRight className="h-4 w-4" />
                                            )}
                                        </Button>
                                        {expandedItems.has(item.title) && (
                                            <div className="ml-4 mt-1 space-y-1">
                                                {item.children.map((child) => (
                                                    <NavLink
                                                        key={child.href}
                                                        to={child.href!}
                                                        className={({ isActive }) =>
                                                            cn(
                                                                "flex items-center gap-3 rounded-lg px-3 py-2 text-sm transition-colors hover:bg-accent hover:text-accent-foreground",
                                                                isActive && "bg-accent text-accent-foreground font-medium"
                                                            )
                                                        }
                                                        onClick={() => {
                                                            if (window.innerWidth < 768) {
                                                                onClose();
                                                            }
                                                        }}
                                                    >
                                                        <child.icon className="h-4 w-4" />
                                                        <span className="flex-1">{child.title}</span>
                                                        {child.badge && (
                                                            <Badge variant="secondary" className="ml-auto">
                                                                {child.badge}
                                                            </Badge>
                                                        )}
                                                    </NavLink>
                                                ))}
                                            </div>
                                        )}
                                    </>
                                ) : (
                                    <NavLink
                                        to={item.href!}
                                        className={({ isActive }) =>
                                            cn(
                                                "flex items-center gap-3 rounded-lg px-3 py-2 transition-colors hover:bg-accent hover:text-accent-foreground",
                                                isActive && "bg-accent text-accent-foreground font-medium"
                                            )
                                        }
                                        onClick={() => {
                                            if (window.innerWidth < 768) {
                                                onClose();
                                            }
                                        }}
                                    >
                                        <item.icon className="h-4 w-4" />
                                        <span>{item.title}</span>
                                        {item.badge && (
                                            <Badge variant="secondary" className="ml-auto">
                                                {item.badge}
                                            </Badge>
                                        )}
                                    </NavLink>
                                )}
                            </div>
                        ))}
                    </nav>
                </ScrollArea>
            </aside>
        </>
    );
}
