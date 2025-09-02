import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import {
    BookOpen,
    Clock,
    PlayCircle,
    CheckCircle,
    Trophy,
    TrendingUp,
    Grid,
    List,
} from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Skeleton } from '@/components/ui/skeleton';
import CourseCard from '@/components/shared/CourseCard';
import { coursesApi } from '@/lib/api';
import { Enrollment } from '@/types';


const MyLearningPage: React.FC = () => {
    const [filter, setFilter] = useState<'all' | 'in-progress' | 'completed'>('all');
    const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

    const { data: enrollments, isLoading } = useQuery<Enrollment[]>({
        queryKey: ['enrollments', 'me'],
        queryFn: () => coursesApi.getMyEnrollments(),
    });

    const formatDuration = (hours: number) => {
        if (hours < 1) {
            return `${Math.round(hours * 60)}m`;
        }
        return `${Math.floor(hours)}h ${Math.round((hours % 1) * 60)}m`;
    };

    const getFilteredEnrollments = () => {
        if (!enrollments) return [];

        switch (filter) {
            case 'in-progress':
                return enrollments.filter((e: Enrollment) => e.progress_percent > 0 && e.progress_percent < 100);
            case 'completed':
                return enrollments.filter((e: Enrollment) => e.progress_percent === 100);
            default:
                return enrollments;
        }
    };

    const filteredEnrollments = getFilteredEnrollments();

    const stats = {
        total: enrollments?.length || 0,
        inProgress: enrollments?.filter((e: Enrollment) => e.progress_percent > 0 && e.progress_percent < 100).length || 0,
        completed: enrollments?.filter((e: Enrollment) => e.progress_percent === 100).length || 0,
        totalHours: enrollments?.reduce((acc: number, e: Enrollment) => acc + (e.course?.duration_hours || 0), 0) || 0,
    };

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
                <div>
                    <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">
                        My Learning
                    </h1>
                    <p className="text-muted-foreground mt-1">
                        Track your progress and continue learning
                    </p>
                </div>
                <div className="flex items-center space-x-2 mt-4 sm:mt-0">
                    <Button
                        variant={viewMode === 'grid' ? 'default' : 'outline'}
                        size="sm"
                        onClick={() => setViewMode('grid')}
                        aria-label="Grid view"
                    >
                        <Grid className="h-4 w-4" />
                    </Button>
                    <Button
                        variant={viewMode === 'list' ? 'default' : 'outline'}
                        size="sm"
                        onClick={() => setViewMode('list')}
                        aria-label="List view"
                    >
                        <List className="h-4 w-4" />
                    </Button>
                </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <Card>
                    <CardContent className="p-4">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm font-medium text-muted-foreground">
                                    Total Courses
                                </p>
                                <p className="text-2xl font-bold">{stats.total}</p>
                            </div>
                            <div className="p-2 rounded-lg bg-blue-100 dark:bg-blue-900/20">
                                <BookOpen className="h-5 w-5 text-blue-600" />
                            </div>
                        </div>
                    </CardContent>
                </Card>

                <Card>
                    <CardContent className="p-4">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm font-medium text-muted-foreground">
                                    In Progress
                                </p>
                                <p className="text-2xl font-bold">{stats.inProgress}</p>
                            </div>
                            <div className="p-2 rounded-lg bg-orange-100 dark:bg-orange-900/20">
                                <PlayCircle className="h-5 w-5 text-orange-600" />
                            </div>
                        </div>
                    </CardContent>
                </Card>

                <Card>
                    <CardContent className="p-4">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm font-medium text-muted-foreground">
                                    Completed
                                </p>
                                <p className="text-2xl font-bold">{stats.completed}</p>
                            </div>
                            <div className="p-2 rounded-lg bg-green-100 dark:bg-green-900/20">
                                <CheckCircle className="h-5 w-5 text-green-600" />
                            </div>
                        </div>
                    </CardContent>
                </Card>

                <Card>
                    <CardContent className="p-4">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm font-medium text-muted-foreground">
                                    Total Hours
                                </p>
                                <p className="text-2xl font-bold">{formatDuration(stats.totalHours)}</p>
                            </div>
                            <div className="p-2 rounded-lg bg-purple-100 dark:bg-purple-900/20">
                                <Clock className="h-5 w-5 text-purple-600" />
                            </div>
                        </div>
                    </CardContent>
                </Card>
            </div>

            {/* Filter Tabs */}
            <Card>
                <CardContent className="p-4">
                    <div className="flex items-center justify-between">
                        <div className="flex space-x-1">
                            <Button
                                variant={filter === 'all' ? 'default' : 'ghost'}
                                size="sm"
                                onClick={() => setFilter('all')}
                            >
                                All Courses ({stats.total})
                            </Button>
                            <Button
                                variant={filter === 'in-progress' ? 'default' : 'ghost'}
                                size="sm"
                                onClick={() => setFilter('in-progress')}
                            >
                                In Progress ({stats.inProgress})
                            </Button>
                            <Button
                                variant={filter === 'completed' ? 'default' : 'ghost'}
                                size="sm"
                                onClick={() => setFilter('completed')}
                            >
                                Completed ({stats.completed})
                            </Button>
                        </div>
                    </div>
                </CardContent>
            </Card>

            {/* Course List */}
            {isLoading ? (
                <div className={viewMode === 'grid'
                    ? 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6'
                    : 'space-y-4'
                }>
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
            ) : filteredEnrollments.length > 0 ? (
                <>
                    {viewMode === 'grid' ? (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {filteredEnrollments.map((enrollment: Enrollment) => (
                                <div key={enrollment.id} className="relative">
                                    <CourseCard
                                        course={enrollment.course}
                                        enrollment={enrollment}
                                        showProgress={true}
                                        variant="catalog"
                                    />

                                    {/* Progress overlay */}
                                    <div className="absolute top-2 left-2">
                                        {enrollment.progress_percent === 100 ? (
                                            <Badge className="bg-green-500">
                                                <Trophy className="h-3 w-3 mr-1" />
                                                Completed
                                            </Badge>
                                        ) : enrollment.progress_percent > 0 ? (
                                            <Badge className="bg-orange-500">
                                                <TrendingUp className="h-3 w-3 mr-1" />
                                                {enrollment.progress_percent}%
                                            </Badge>
                                        ) : (
                                            <Badge variant="secondary">
                                                Not Started
                                            </Badge>
                                        )}
                                    </div>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <div className="space-y-4">
                            {filteredEnrollments.map((enrollment: Enrollment) => (
                                <Card key={enrollment.id} className="hover:shadow-md transition-shadow">
                                    <CardContent className="p-4">
                                        <div className="flex items-center space-x-4">
                                            {enrollment.course?.thumbnail_url ? (
                                                <img
                                                    src={enrollment.course.thumbnail_url}
                                                    alt={enrollment.course.title}
                                                    className="w-24 h-16 object-cover rounded"
                                                />
                                            ) : (
                                                <div className="w-24 h-16 bg-muted rounded flex items-center justify-center">
                                                    <BookOpen className="h-6 w-6 text-muted-foreground" />
                                                </div>
                                            )}

                                            <div className="flex-1 min-w-0">
                                                <div className="flex items-center justify-between mb-2">
                                                    <h3 className="font-semibold truncate">
                                                        <Link
                                                            to={`/courses/${enrollment.course?.id}`}
                                                            className="hover:text-primary transition-colors"
                                                        >
                                                            {enrollment.course?.title || 'Course Title'}
                                                        </Link>
                                                    </h3>
                                                    <div className="flex items-center space-x-2">
                                                        {enrollment.progress_percent === 100 ? (
                                                            <Badge className="bg-green-500">
                                                                <Trophy className="h-3 w-3 mr-1" />
                                                                Completed
                                                            </Badge>
                                                        ) : (
                                                            <Badge variant="outline">
                                                                {enrollment.progress_percent}% Complete
                                                            </Badge>
                                                        )}
                                                    </div>
                                                </div>

                                                <p className="text-sm text-muted-foreground mb-3 line-clamp-2">
                                                    {enrollment.course?.short_description || 'Course description'}
                                                </p>

                                                <div className="flex items-center justify-between">
                                                    <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                                                        <span>{enrollment.course?.lesson_count || 0} lessons</span>
                                                        <span>{formatDuration(enrollment.course?.duration_hours || 0)}</span>
                                                        <span>Last accessed: {new Date(enrollment.last_accessed_at).toLocaleDateString()}</span>
                                                    </div>

                                                    <Button asChild size="sm">
                                                        <Link to={`/courses/${enrollment.course?.id}`}>
                                                            {enrollment.progress_percent === 100 ? 'Review' : 'Continue'}
                                                        </Link>
                                                    </Button>
                                                </div>

                                                {enrollment.progress_percent > 0 && enrollment.progress_percent < 100 && (
                                                    <div className="mt-3">
                                                        <Progress value={enrollment.progress_percent} className="h-2" />
                                                    </div>
                                                )}
                                            </div>
                                        </div>
                                    </CardContent>
                                </Card>
                            ))}
                        </div>
                    )}
                </>
            ) : (
                <Card>
                    <CardContent className="p-8 text-center">
                        <BookOpen className="mx-auto h-12 w-12 text-muted-foreground" />
                        <h3 className="mt-4 text-lg font-medium">
                            {filter === 'all' ? 'No enrolled courses' :
                                filter === 'in-progress' ? 'No courses in progress' :
                                    'No completed courses'}
                        </h3>
                        <p className="text-muted-foreground">
                            {filter === 'all'
                                ? 'Start your learning journey by enrolling in a course'
                                : filter === 'in-progress'
                                    ? 'Complete your first lesson to see courses here'
                                    : 'Finish a course to earn your first completion badge'
                            }
                        </p>
                        {filter === 'all' && (
                            <Button asChild className="mt-4">
                                <Link to="/courses">Browse Courses</Link>
                            </Button>
                        )}
                    </CardContent>
                </Card>
            )}
        </div>
    );
};

export default MyLearningPage;
