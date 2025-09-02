import React from 'react';
import { useQuery } from '@tanstack/react-query';
import {
    Users,
    BookOpen,
    GraduationCap,
    DollarSign,
    TrendingUp,
    Activity,
    AlertTriangle,
    Calendar,
} from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { MetricCard } from '@/components/shared/MetricCard';
import { Progress } from '@/components/ui/progress';
import {
    LineChart,
    Line,
    AreaChart,
    Area,
    BarChart,
    Bar,
    PieChart,
    Pie,
    Cell,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
    Legend,
} from 'recharts';
import { formatCurrency, formatDate } from '@/lib/utils';
import { queryKeys } from '@/lib/query';

// Mock data - replace with actual API calls
const mockDashboardData = {
    metrics: {
        totalUsers: 15420,
        activeUsers: 8930,
        totalCourses: 245,
        publishedCourses: 189,
        totalEnrollments: 45780,
        completedCourses: 12450,
        revenue: 892450,
        avgCourseCompletion: 72.5,
    },
    trends: {
        userGrowth: [
            { date: '2024-01', users: 12500, active: 7200 },
            { date: '2024-02', users: 13200, active: 7800 },
            { date: '2024-03', users: 14100, active: 8200 },
            { date: '2024-04', users: 14800, active: 8600 },
            { date: '2024-05', users: 15420, active: 8930 },
        ],
        enrollmentTrend: [
            { date: '2024-01', enrollments: 850 },
            { date: '2024-02', enrollments: 920 },
            { date: '2024-03', enrollments: 1150 },
            { date: '2024-04', enrollments: 980 },
            { date: '2024-05', enrollments: 1280 },
        ],
        revenueByMonth: [
            { month: 'Jan', revenue: 65000 },
            { month: 'Feb', revenue: 72000 },
            { month: 'Mar', revenue: 89000 },
            { month: 'Apr', revenue: 78000 },
            { month: 'May', revenue: 94000 },
        ],
        topCourses: [
            { name: 'React Fundamentals', enrollments: 1250, completion: 85 },
            { name: 'Node.js Backend', enrollments: 980, completion: 78 },
            { name: 'Python for Data Science', enrollments: 850, completion: 72 },
            { name: 'Machine Learning Basics', enrollments: 720, completion: 68 },
            { name: 'DevOps Essentials', enrollments: 650, completion: 75 },
        ],
        coursesByCategory: [
            { name: 'Programming', value: 45, color: '#3b82f6' },
            { name: 'Data Science', value: 25, color: '#10b981' },
            { name: 'Design', value: 15, color: '#f59e0b' },
            { name: 'Business', value: 10, color: '#ef4444' },
            { name: 'Other', value: 5, color: '#8b5cf6' },
        ],
    },
    recentActivity: [
        {
            id: '1',
            type: 'user_registration',
            message: 'New user registered: John Doe',
            timestamp: '2024-01-15T10:30:00Z',
        },
        {
            id: '2',
            type: 'course_completion',
            message: 'Course completed: React Fundamentals by Sarah Wilson',
            timestamp: '2024-01-15T09:45:00Z',
        },
        {
            id: '3',
            type: 'course_published',
            message: 'New course published: Advanced TypeScript',
            timestamp: '2024-01-15T09:15:00Z',
        },
        {
            id: '4',
            type: 'system_alert',
            message: 'Server maintenance completed successfully',
            timestamp: '2024-01-15T08:00:00Z',
        },
    ],
    systemAlerts: [
        {
            id: '1',
            type: 'warning',
            title: 'High CPU Usage',
            message: 'Server CPU usage is above 80%',
            timestamp: '2024-01-15T11:00:00Z',
        },
        {
            id: '2',
            type: 'info',
            title: 'Backup Completed',
            message: 'Daily backup completed successfully',
            timestamp: '2024-01-15T03:00:00Z',
        },
    ],
};

export function Dashboard() {
    // In a real app, these would be actual API calls
    const { data: dashboardData, isLoading } = useQuery({
        queryKey: queryKeys.analytics.dashboard(),
        queryFn: () => Promise.resolve(mockDashboardData),
        staleTime: 5 * 60 * 1000, // 5 minutes
    });

    if (isLoading) {
        return (
            <div className="space-y-6">
                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                    {Array.from({ length: 8 }).map((_, i) => (
                        <Card key={i}>
                            <CardHeader className="space-y-0 pb-2">
                                <div className="h-4 bg-muted animate-pulse rounded" />
                            </CardHeader>
                            <CardContent>
                                <div className="h-8 bg-muted animate-pulse rounded mb-2" />
                                <div className="h-3 bg-muted animate-pulse rounded w-2/3" />
                            </CardContent>
                        </Card>
                    ))}
                </div>
            </div>
        );
    }

    const data = dashboardData!;

    return (
        <div className="space-y-6">
            {/* Page header */}
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
                    <p className="text-muted-foreground">
                        Welcome back! Here's what's happening with your learning platform.
                    </p>
                </div>
                <Button>
                    <Calendar className="mr-2 h-4 w-4" />
                    Export Report
                </Button>
            </div>

            {/* Key metrics */}
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                <MetricCard
                    title="Total Users"
                    value={data.metrics.totalUsers.toLocaleString()}
                    subtitle={`${data.metrics.activeUsers.toLocaleString()} active`}
                    trend={{ value: 12.5, period: 'vs last month', isPositive: true }}
                    icon={Users}
                    variant="default"
                />
                <MetricCard
                    title="Total Courses"
                    value={data.metrics.totalCourses}
                    subtitle={`${data.metrics.publishedCourses} published`}
                    trend={{ value: 8.2, period: 'vs last month', isPositive: true }}
                    icon={BookOpen}
                    variant="success"
                />
                <MetricCard
                    title="Total Enrollments"
                    value={data.metrics.totalEnrollments.toLocaleString()}
                    subtitle={`${data.metrics.completedCourses.toLocaleString()} completed`}
                    trend={{ value: 15.8, period: 'vs last month', isPositive: true }}
                    icon={GraduationCap}
                    variant="default"
                />
                <MetricCard
                    title="Revenue"
                    value={formatCurrency(data.metrics.revenue)}
                    subtitle="This month"
                    trend={{ value: 22.1, period: 'vs last month', isPositive: true }}
                    icon={DollarSign}
                    variant="success"
                />
            </div>

            {/* Charts section */}
            <div className="grid gap-6 lg:grid-cols-2">
                {/* User Growth Chart */}
                <Card>
                    <CardHeader>
                        <CardTitle>User Growth</CardTitle>
                        <CardDescription>Total and active users over time</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <ResponsiveContainer width="100%" height={300}>
                            <AreaChart data={data.trends.userGrowth}>
                                <CartesianGrid strokeDasharray="3 3" />
                                <XAxis dataKey="date" />
                                <YAxis />
                                <Tooltip />
                                <Legend />
                                <Area
                                    type="monotone"
                                    dataKey="users"
                                    stackId="1"
                                    stroke="#3b82f6"
                                    fill="#3b82f6"
                                    fillOpacity={0.6}
                                    name="Total Users"
                                />
                                <Area
                                    type="monotone"
                                    dataKey="active"
                                    stackId="2"
                                    stroke="#10b981"
                                    fill="#10b981"
                                    fillOpacity={0.6}
                                    name="Active Users"
                                />
                            </AreaChart>
                        </ResponsiveContainer>
                    </CardContent>
                </Card>

                {/* Revenue Chart */}
                <Card>
                    <CardHeader>
                        <CardTitle>Monthly Revenue</CardTitle>
                        <CardDescription>Revenue trend over the last 5 months</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <ResponsiveContainer width="100%" height={300}>
                            <BarChart data={data.trends.revenueByMonth}>
                                <CartesianGrid strokeDasharray="3 3" />
                                <XAxis dataKey="month" />
                                <YAxis />
                                <Tooltip formatter={(value) => formatCurrency(value as number)} />
                                <Bar dataKey="revenue" fill="#3b82f6" radius={[4, 4, 0, 0]} />
                            </BarChart>
                        </ResponsiveContainer>
                    </CardContent>
                </Card>

                {/* Courses by Category */}
                <Card>
                    <CardHeader>
                        <CardTitle>Courses by Category</CardTitle>
                        <CardDescription>Distribution of courses across categories</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <ResponsiveContainer width="100%" height={300}>
                            <PieChart>
                                <Pie
                                    data={data.trends.coursesByCategory}
                                    cx="50%"
                                    cy="50%"
                                    outerRadius={80}
                                    dataKey="value"
                                    label={({ name, value }) => `${name}: ${value}%`}
                                >
                                    {data.trends.coursesByCategory.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={entry.color} />
                                    ))}
                                </Pie>
                                <Tooltip />
                            </PieChart>
                        </ResponsiveContainer>
                    </CardContent>
                </Card>

                {/* Top Courses */}
                <Card>
                    <CardHeader>
                        <CardTitle>Top Courses</CardTitle>
                        <CardDescription>Most popular courses by enrollment</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="space-y-4">
                            {data.trends.topCourses.map((course, index) => (
                                <div key={index} className="flex items-center space-x-4">
                                    <div className="flex-1 space-y-1">
                                        <p className="text-sm font-medium leading-none">
                                            {course.name}
                                        </p>
                                        <p className="text-xs text-muted-foreground">
                                            {course.enrollments} enrollments
                                        </p>
                                    </div>
                                    <div className="flex items-center space-x-2">
                                        <Progress value={course.completion} className="w-20" />
                                        <span className="text-xs text-muted-foreground">
                                            {course.completion}%
                                        </span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </CardContent>
                </Card>
            </div>

            {/* Activity and Alerts */}
            <div className="grid gap-6 lg:grid-cols-2">
                {/* Recent Activity */}
                <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                            <Activity className="h-5 w-5" />
                            Recent Activity
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="space-y-4">
                            {data.recentActivity.map((activity) => (
                                <div key={activity.id} className="flex items-start space-x-3">
                                    <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0" />
                                    <div className="flex-1 space-y-1">
                                        <p className="text-sm">{activity.message}</p>
                                        <p className="text-xs text-muted-foreground">
                                            {formatDate(activity.timestamp, 'PPp')}
                                        </p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </CardContent>
                </Card>

                {/* System Alerts */}
                <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                            <AlertTriangle className="h-5 w-5" />
                            System Alerts
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="space-y-4">
                            {data.systemAlerts.map((alert) => (
                                <div key={alert.id} className="flex items-start space-x-3">
                                    <Badge
                                        variant={alert.type === 'warning' ? 'warning' : 'info'}
                                        className="mt-0.5"
                                    >
                                        {alert.type}
                                    </Badge>
                                    <div className="flex-1 space-y-1">
                                        <p className="text-sm font-medium">{alert.title}</p>
                                        <p className="text-xs text-muted-foreground">
                                            {alert.message}
                                        </p>
                                        <p className="text-xs text-muted-foreground">
                                            {formatDate(alert.timestamp, 'PPp')}
                                        </p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
