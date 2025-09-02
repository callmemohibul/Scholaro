import React from 'react';
import { Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import {
    BookOpen,
    Clock,
    Trophy,
    TrendingUp,
    PlayCircle,
    ChevronRight,
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import CourseCard from '@/components/shared/CourseCard';

import { Skeleton } from '@/components/ui/skeleton';
import { coursesApi } from '@/lib/api';
import { useAuthStore } from '@/store';
import { cn } from '@/lib/utils';

const Dashboard: React.FC = () => {
    const { user } = useAuthStore();

    // Fetch user's enrolled courses
    const { data: enrollments, isLoading: enrollmentsLoading } = useQuery({
        queryKey: ['enrollments', 'me'],
        queryFn: () => coursesApi.getMyEnrollments(),
    });

    // Fetch recommended courses
    const { data: recommendedCourses, isLoading: recommendedLoading } = useQuery({
        queryKey: ['courses', 'recommended'],
        queryFn: () => coursesApi.getRecommendedCourses(6),
    });

    const statsCards = [
        {
            title: 'Enrolled Courses',
            value: enrollments?.length || 0,
            icon: BookOpen,
            color: 'text-blue-600',
            bgColor: 'bg-blue-100 dark:bg-blue-900/20',
        },
        {
            title: 'Hours Learned',
            value: '24.5',
            icon: Clock,
            color: 'text-green-600',
            bgColor: 'bg-green-100 dark:bg-green-900/20',
        },
        {
            title: 'Certificates',
            value: '3',
            icon: Trophy,
            color: 'text-yellow-600',
            bgColor: 'bg-yellow-100 dark:bg-yellow-900/20',
        },
        {
            title: 'Learning Streak',
            value: '7 days',
            icon: TrendingUp,
            color: 'text-purple-600',
            bgColor: 'bg-purple-100 dark:bg-purple-900/20',
        },
    ];

    return (
        <div className="space-y-8">
            {/* Welcome Header */}
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
                <div className="space-y-1">
                    <h1 className="text-3xl sm:text-4xl font-bold tracking-tight bg-gradient-to-r from-foreground to-foreground/70 bg-clip-text text-transparent">
                        Welcome back, {user?.display_name?.split(' ')[0]}! 👋
                    </h1>
                    <p className="text-muted-foreground text-lg">
                        Continue your learning journey and reach new milestones
                    </p>
                </div>
                <Button asChild className="rounded-xl px-6 py-3 text-base font-semibold shadow-lg hover:shadow-xl transition-all duration-300 bg-primary hover:bg-primary/90">
                    <Link to="/courses">
                        <BookOpen className="mr-2 h-5 w-5" />
                        Browse Courses
                    </Link>
                </Button>
            </div>

            {/* Stats Grid */}
            <section aria-label="Learning statistics" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {statsCards.map((stat, index) => (
                    <Card key={stat.title} className="modern-card-elevated group hover:border-primary/20 animate-slide-up" style={{ animationDelay: `${index * 100}ms` }}>
                        <CardContent className="p-6">
                            <div className="flex items-center justify-between">
                                <div className="space-y-2">
                                    <p className="text-sm font-medium text-muted-foreground uppercase tracking-wide">
                                        {stat.title}
                                    </p>
                                    <p className="text-3xl font-bold text-foreground" aria-label={`${stat.title}: ${stat.value}`}>
                                        {stat.value}
                                    </p>
                                </div>
                                <div className={cn('p-3 rounded-xl transition-transform duration-200 group-hover:scale-110', stat.bgColor)} aria-hidden="true">
                                    <stat.icon className={cn('h-6 w-6', stat.color)} />
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                ))}
            </section>

            {/* Continue Learning Section */}
            <Card className="modern-card-elevated">
                <CardHeader className="flex flex-row items-center justify-between pb-4">
                    <CardTitle className="flex items-center text-xl font-semibold">
                        <div className="p-2 rounded-lg bg-primary/10 mr-3">
                            <PlayCircle className="h-5 w-5 text-primary" />
                        </div>
                        Continue Learning
                    </CardTitle>
                    <Button variant="ghost" size="sm" asChild className="rounded-lg hover:bg-accent/80 transition-all duration-200">
                        <Link to="/my-learning">
                            View All
                            <ChevronRight className="ml-1 h-4 w-4" />
                        </Link>
                    </Button>
                </CardHeader>
                <CardContent>
                    {enrollmentsLoading ? (
                        <div className="space-y-4">
                            {Array.from({ length: 3 }).map((_, i) => (
                                <div key={i} className="flex items-center space-x-4 p-3 rounded-lg border">
                                    <Skeleton className="h-12 w-12 rounded" />
                                    <div className="flex-1 space-y-2">
                                        <Skeleton className="h-4 w-3/4" />
                                        <Skeleton className="h-3 w-1/2" />
                                        <Skeleton className="h-2 w-full" />
                                    </div>
                                </div>
                            ))}
                        </div>
                    ) : enrollments && enrollments.length > 0 ? (
                        <div className="space-y-4">
                            {enrollments.slice(0, 3).map((enrollment, index) => (
                                <div key={enrollment.id} className="flex items-center space-x-4 p-4 rounded-xl border border-border/50 hover:border-primary/20 hover:bg-accent/30 transition-all duration-200 group animate-slide-in" style={{ animationDelay: `${index * 100}ms` }}>
                                    <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center group-hover:scale-105 transition-transform duration-200">
                                        <BookOpen className="h-7 w-7 text-primary" />
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <h3 className="font-semibold truncate text-foreground text-base">Course Title</h3>
                                        <p className="text-sm text-muted-foreground mb-2">Next: Introduction to Hooks</p>
                                        <div className="flex items-center space-x-3">
                                            <Progress value={enrollment.progress_percent} className="flex-1 h-2" />
                                            <span className="text-sm font-medium text-foreground">
                                                {enrollment.progress_percent}%
                                            </span>
                                        </div>
                                    </div>
                                    <Button variant="default" size="sm" asChild className="rounded-lg px-4 py-2 font-medium">
                                        <Link to={`/courses/${enrollment.course_id}`}>
                                            Continue
                                        </Link>
                                    </Button>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <div className="text-center py-12">
                            <div className="p-4 rounded-full bg-muted/50 w-fit mx-auto mb-6">
                                <BookOpen className="h-12 w-12 text-muted-foreground" />
                            </div>
                            <h3 className="text-xl font-semibold mb-2">No courses yet</h3>
                            <p className="text-muted-foreground mb-6 max-w-sm mx-auto">
                                Start your learning journey by enrolling in a course that interests you
                            </p>
                            <Button asChild className="rounded-xl px-6 py-3 font-semibold">
                                <Link to="/courses">Browse Courses</Link>
                            </Button>
                        </div>
                    )}
                </CardContent>
            </Card>

            {/* Recommended Courses */}
            <section aria-label="Recommended courses">
                <div className="flex items-center justify-between mb-6">
                    <div>
                        <h2 className="text-2xl font-semibold text-foreground">Recommended for You</h2>
                        <p className="text-muted-foreground mt-1">Curated courses based on your interests</p>
                    </div>
                    <Button variant="ghost" size="sm" asChild className="rounded-lg hover:bg-accent/80 transition-all duration-200">
                        <Link to="/courses" aria-label="View all recommended courses">
                            View All
                            <ChevronRight className="ml-1 h-4 w-4" aria-hidden="true" />
                        </Link>
                    </Button>
                </div>

                {recommendedLoading ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {Array.from({ length: 6 }).map((_, i) => (
                            <Card key={i}>
                                <Skeleton className="h-48 w-full rounded-t-lg" />
                                <CardContent className="p-4">
                                    <Skeleton className="h-4 w-3/4 mb-2" />
                                    <Skeleton className="h-3 w-full mb-3" />
                                    <Skeleton className="h-3 w-1/2" />
                                </CardContent>
                            </Card>
                        ))}
                    </div>
                ) : recommendedCourses && recommendedCourses.length > 0 ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {recommendedCourses.map((course) => (
                            <CourseCard key={course.id} course={course} />
                        ))}
                    </div>
                ) : (
                    <Card className="modern-card">
                        <CardContent className="p-12 text-center">
                            <div className="p-4 rounded-full bg-muted/50 w-fit mx-auto mb-6">
                                <BookOpen className="h-12 w-12 text-muted-foreground" />
                            </div>
                            <h3 className="text-xl font-semibold mb-2">No recommendations yet</h3>
                            <p className="text-muted-foreground max-w-md mx-auto">
                                Complete your profile or browse courses to get personalized recommendations tailored just for you
                            </p>
                        </CardContent>
                    </Card>
                )}
            </section>

            {/* Quick Actions */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <Card className="modern-card-elevated">
                    <CardHeader className="pb-4">
                        <CardTitle className="flex items-center text-xl font-semibold">
                            <div className="p-2 rounded-lg bg-green-100 dark:bg-green-900/20 mr-3">
                                <Trophy className="h-5 w-5 text-green-600" />
                            </div>
                            Learning Goals
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="space-y-4">
                            <div className="flex items-center justify-between p-3 rounded-lg bg-muted/50">
                                <span className="font-medium">Complete React course</span>
                                <Badge className="bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-300">75%</Badge>
                            </div>
                            <div className="flex items-center justify-between p-3 rounded-lg bg-muted/50">
                                <span className="font-medium">Learn TypeScript</span>
                                <Badge className="bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-300">45%</Badge>
                            </div>
                            <div className="flex items-center justify-between p-3 rounded-lg bg-muted/50">
                                <span className="font-medium">Build portfolio project</span>
                                <Badge className="bg-blue-100 text-blue-800 dark:bg-blue-900/20 dark:text-blue-300">20%</Badge>
                            </div>
                        </div>
                        <Button variant="outline" className="w-full mt-6 rounded-xl font-medium" asChild>
                            <Link to="/progress">View Progress</Link>
                        </Button>
                    </CardContent>
                </Card>

                <Card className="modern-card-elevated">
                    <CardHeader className="pb-4">
                        <CardTitle className="flex items-center text-xl font-semibold">
                            <div className="p-2 rounded-lg bg-orange-100 dark:bg-orange-900/20 mr-3">
                                <Clock className="h-5 w-5 text-orange-600" />
                            </div>
                            Upcoming Deadlines
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="space-y-4">
                            <div className="flex items-center justify-between p-3 rounded-lg border border-border/50 hover:border-destructive/30 transition-colors">
                                <div>
                                    <p className="font-medium">React Quiz</p>
                                    <p className="text-sm text-muted-foreground">Introduction to React</p>
                                </div>
                                <Badge variant="destructive" className="font-medium">2 days</Badge>
                            </div>
                            <div className="flex items-center justify-between p-3 rounded-lg border border-border/50 hover:border-secondary/30 transition-colors">
                                <div>
                                    <p className="font-medium">Portfolio Assignment</p>
                                    <p className="text-sm text-muted-foreground">Advanced TypeScript</p>
                                </div>
                                <Badge variant="secondary" className="font-medium">1 week</Badge>
                            </div>
                        </div>
                        <Button variant="outline" className="w-full mt-6 rounded-xl font-medium" asChild>
                            <Link to="/assignments">View All Assignments</Link>
                        </Button>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
};

export default Dashboard;
