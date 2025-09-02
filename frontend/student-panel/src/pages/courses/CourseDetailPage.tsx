
import { useParams, Link, useNavigate } from 'react-router-dom';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import {
    Clock,
    Users,
    Star,
    BookOpen,
    PlayCircle,
    CheckCircle,
    User,
    Calendar,
    Trophy,
    ArrowLeft,
    DollarSign,
} from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Progress } from '@/components/ui/progress';
import { Skeleton } from '@/components/ui/skeleton';
import LoadingSpinner from '@/components/shared/LoadingSpinner';
import { coursesApi } from '@/lib/api';
import { cn } from '@/lib/utils';
import { CourseDetails, Enrollment } from '@/types';

export function CourseDetailPage() {
    const { courseId } = useParams<{ courseId: string }>();
    const navigate = useNavigate();
    const queryClient = useQueryClient();

    const { data: course, isLoading: courseLoading, error } = useQuery<CourseDetails>({
        queryKey: ['course', courseId],
        queryFn: () => coursesApi.getCourse(courseId!),
        enabled: !!courseId,
    });

    const { data: enrollments } = useQuery<Enrollment[]>({
        queryKey: ['enrollments', 'me'],
        queryFn: () => coursesApi.getMyEnrollments(),
    });

    const enrollment = enrollments?.find((e: Enrollment) => e.course_id === courseId);
    const isEnrolled = !!enrollment;

    const enrollMutation = useMutation({
        mutationFn: (courseId: string) => coursesApi.enrollInCourse({ course_id: courseId }),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['enrollments', 'me'] });
            queryClient.invalidateQueries({ queryKey: ['course', courseId] });
        },
    });

    const formatDuration = (hours: number) => {
        if (hours < 1) {
            return `${Math.round(hours * 60)}m`;
        }
        return `${Math.floor(hours)}h ${Math.round((hours % 1) * 60)}m`;
    };

    const levelColors = {
        beginner: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300',
        intermediate: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300',
        advanced: 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300',
    };

    const handleEnroll = () => {
        if (courseId) {
            enrollMutation.mutate(courseId);
        }
    };

    if (error) {
        return (
            <div className="container mx-auto px-4 py-8">
                <div className="text-center">
                    <h1 className="text-2xl font-bold text-destructive mb-4">Course Not Found</h1>
                    <p className="text-muted-foreground mb-6">
                        The course you're looking for doesn't exist or has been removed.
                    </p>
                    <Button onClick={() => navigate('/courses')}>
                        Browse Courses
                    </Button>
                </div>
            </div>
        );
    }

    if (courseLoading) {
        return (
            <div className="container mx-auto px-4 py-8">
                <div className="space-y-6">
                    <Skeleton className="h-8 w-32" />
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                        <div className="lg:col-span-2 space-y-6">
                            <Skeleton className="h-64 w-full" />
                            <Skeleton className="h-32 w-full" />
                        </div>
                        <div className="space-y-4">
                            <Skeleton className="h-48 w-full" />
                            <Skeleton className="h-32 w-full" />
                        </div>
                    </div>
                </div>
            </div>
        );
    }

    if (!course) return null;

    const instructorInitials = course.instructor_name
        ?.split(' ')
        .map((name: string) => name.charAt(0))
        .join('')
        .toUpperCase() || 'I';

    return (
        <div className="container mx-auto px-4 py-8">
            {/* Back Button */}
            <Button
                variant="ghost"
                onClick={() => navigate(-1)}
                className="mb-6"
            >
                <ArrowLeft className="mr-2 h-4 w-4" />
                Back
            </Button>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Main Content */}
                <div className="lg:col-span-2 space-y-6">
                    {/* Course Hero */}
                    <div className="relative">
                        {course.thumbnail_url ? (
                            <img
                                src={course.thumbnail_url}
                                alt={course.title}
                                className="w-full h-64 sm:h-80 object-cover rounded-lg"
                            />
                        ) : (
                            <div className="w-full h-64 sm:h-80 bg-muted rounded-lg flex items-center justify-center">
                                <BookOpen className="h-16 w-16 text-muted-foreground" />
                            </div>
                        )}

                        {/* Play button overlay */}
                        <div className="absolute inset-0 flex items-center justify-center">
                            <Button size="lg" className="rounded-full w-16 h-16">
                                <PlayCircle className="h-8 w-8" />
                            </Button>
                        </div>
                    </div>

                    {/* Course Info */}
                    <div className="space-y-4">
                        <div className="flex items-center gap-2">
                            <Badge
                                variant="secondary"
                                className={cn(
                                    "capitalize",
                                    levelColors[course.level as keyof typeof levelColors]
                                )}
                            >
                                {course.level}
                            </Badge>
                            <Badge variant="outline">{course.category}</Badge>
                            {isEnrolled && (
                                <Badge className="bg-green-500">
                                    Enrolled
                                </Badge>
                            )}
                        </div>

                        <h1 className="text-3xl sm:text-4xl font-bold">{course.title}</h1>

                        <p className="text-lg text-muted-foreground">
                            {course.description}
                        </p>

                        {/* Course Stats */}
                        <div className="flex flex-wrap items-center gap-6 text-sm text-muted-foreground">
                            <div className="flex items-center gap-1">
                                <Clock className="h-4 w-4" />
                                <span>{formatDuration(course.duration_hours)}</span>
                            </div>
                            <div className="flex items-center gap-1">
                                <Users className="h-4 w-4" />
                                <span>{course.enrollment_count} students</span>
                            </div>
                            <div className="flex items-center gap-1">
                                <BookOpen className="h-4 w-4" />
                                <span>{course.lesson_count} lessons</span>
                            </div>
                            {course.rating && (
                                <div className="flex items-center gap-1">
                                    <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                                    <span>{course.rating.toFixed(1)} ({course.rating_count} reviews)</span>
                                </div>
                            )}
                        </div>

                        {/* Progress for enrolled students */}
                        {isEnrolled && enrollment && (
                            <Card>
                                <CardContent className="p-4">
                                    <div className="flex items-center justify-between mb-2">
                                        <span className="text-sm font-medium">Your Progress</span>
                                        <span className="text-sm text-muted-foreground">
                                            {enrollment.progress_percent}%
                                        </span>
                                    </div>
                                    <Progress value={enrollment.progress_percent} className="h-2" />
                                    <p className="text-xs text-muted-foreground mt-2">
                                        {enrollment.progress_percent === 100 ? 'Course completed!' :
                                            `${Math.round((enrollment.progress_percent / 100) * course.lesson_count)} of ${course.lesson_count} lessons completed`}
                                    </p>
                                </CardContent>
                            </Card>
                        )}
                    </div>

                    {/* What You'll Learn */}
                    <Card>
                        <CardHeader>
                            <CardTitle>What You'll Learn</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <ul className="space-y-2">
                                {course.learning_objectives?.map((objective: string, index: number) => (
                                    <li key={index} className="flex items-start gap-2">
                                        <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                                        <span>{objective}</span>
                                    </li>
                                ))}
                            </ul>
                        </CardContent>
                    </Card>

                    {/* Course Requirements */}
                    {course.requirements && course.requirements.length > 0 && (
                        <Card>
                            <CardHeader>
                                <CardTitle>Requirements</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <ul className="space-y-2">
                                    {course.requirements.map((requirement: string, index: number) => (
                                        <li key={index} className="flex items-start gap-2">
                                            <span className="text-muted-foreground">•</span>
                                            <span>{requirement}</span>
                                        </li>
                                    ))}
                                </ul>
                            </CardContent>
                        </Card>
                    )}

                    {/* Course Content */}
                    <Card>
                        <CardHeader>
                            <CardTitle>Course Content</CardTitle>
                            <CardDescription>
                                {course.lesson_count} lessons • {formatDuration(course.duration_hours)} total length
                            </CardDescription>
                        </CardHeader>
                        <CardContent>
                            <div className="space-y-3">
                                {/* Mock lessons - in real app would come from API */}
                                {[
                                    { title: 'Introduction and Setup', duration: '15:30', isComplete: isEnrolled },
                                    { title: 'Getting Started', duration: '22:45', isComplete: isEnrolled && enrollment.progress_percent > 20 },
                                    { title: 'Core Concepts', duration: '28:12', isComplete: isEnrolled && enrollment.progress_percent > 40 },
                                    { title: 'Advanced Techniques', duration: '31:25', isComplete: isEnrolled && enrollment.progress_percent > 60 },
                                    { title: 'Best Practices', duration: '19:38', isComplete: isEnrolled && enrollment.progress_percent > 80 },
                                ].map((lesson, index) => (
                                    <div key={index} className="flex items-center justify-between p-3 rounded-lg border hover:bg-accent/50 transition-colors">
                                        <div className="flex items-center gap-3">
                                            {lesson.isComplete ? (
                                                <CheckCircle className="h-5 w-5 text-green-500" />
                                            ) : (
                                                <PlayCircle className="h-5 w-5 text-muted-foreground" />
                                            )}
                                            <div>
                                                <h4 className="font-medium">{lesson.title}</h4>
                                                <p className="text-sm text-muted-foreground">{lesson.duration}</p>
                                            </div>
                                        </div>
                                        {isEnrolled && (
                                            <Button variant="ghost" size="sm">
                                                {lesson.isComplete ? 'Review' : 'Start'}
                                            </Button>
                                        )}
                                    </div>
                                ))}
                            </div>
                        </CardContent>
                    </Card>

                    {/* Instructor */}
                    <Card>
                        <CardHeader>
                            <CardTitle>Instructor</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="flex items-start gap-4">
                                <Avatar className="h-16 w-16">
                                    <AvatarImage src={course.instructor_avatar} alt={course.instructor_name} />
                                    <AvatarFallback>{instructorInitials}</AvatarFallback>
                                </Avatar>
                                <div className="flex-1">
                                    <h3 className="font-semibold text-lg">{course.instructor_name}</h3>
                                    <p className="text-muted-foreground">
                                        Experienced instructor with expertise in {course.category.toLowerCase()}
                                    </p>
                                    <div className="flex items-center gap-4 mt-2 text-sm text-muted-foreground">
                                        <div className="flex items-center gap-1">
                                            <Users className="h-4 w-4" />
                                            <span>5,000+ students</span>
                                        </div>
                                        <div className="flex items-center gap-1">
                                            <BookOpen className="h-4 w-4" />
                                            <span>12 courses</span>
                                        </div>
                                        <div className="flex items-center gap-1">
                                            <Star className="h-4 w-4" />
                                            <span>4.8 rating</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                </div>

                {/* Sidebar */}
                <div className="space-y-6">
                    {/* Enrollment Card */}
                    <Card>
                        <CardContent className="p-6">
                            {!isEnrolled ? (
                                <div className="space-y-4">
                                    <div className="text-center">
                                        <div className="flex items-center justify-center gap-1 mb-2">
                                            <DollarSign className="h-5 w-5" />
                                            <span className="text-2xl font-bold">{course.price}</span>
                                        </div>
                                        <p className="text-sm text-muted-foreground">One-time payment</p>
                                    </div>
                                    <Button
                                        onClick={handleEnroll}
                                        disabled={enrollMutation.isPending}
                                        className="w-full"
                                        size="lg"
                                    >
                                        {enrollMutation.isPending ? (
                                            <>
                                                <LoadingSpinner size="sm" className="mr-2" />
                                                Enrolling...
                                            </>
                                        ) : (
                                            'Enroll Now'
                                        )}
                                    </Button>
                                </div>
                            ) : (
                                <div className="space-y-4">
                                    <div className="text-center">
                                        <CheckCircle className="h-8 w-8 text-green-500 mx-auto mb-2" />
                                        <p className="font-medium">You're enrolled!</p>
                                        <p className="text-sm text-muted-foreground">
                                            Continue where you left off
                                        </p>
                                    </div>
                                    <Button asChild className="w-full" size="lg">
                                        <Link to={`/courses/${courseId}/learn`}>
                                            Continue Learning
                                        </Link>
                                    </Button>
                                </div>
                            )}
                        </CardContent>
                    </Card>

                    {/* Course Features */}
                    <Card>
                        <CardHeader>
                            <CardTitle className="text-lg">This course includes:</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-3">
                            <div className="flex items-center gap-3">
                                <Clock className="h-5 w-5 text-muted-foreground" />
                                <span className="text-sm">{formatDuration(course.duration_hours)} on-demand video</span>
                            </div>
                            <div className="flex items-center gap-3">
                                <BookOpen className="h-5 w-5 text-muted-foreground" />
                                <span className="text-sm">{course.lesson_count} lessons</span>
                            </div>
                            <div className="flex items-center gap-3">
                                <User className="h-5 w-5 text-muted-foreground" />
                                <span className="text-sm">Full lifetime access</span>
                            </div>
                            <div className="flex items-center gap-3">
                                <Calendar className="h-5 w-5 text-muted-foreground" />
                                <span className="text-sm">Learn at your own pace</span>
                            </div>
                            {course.certificate_eligible && (
                                <div className="flex items-center gap-3">
                                    <Trophy className="h-5 w-5 text-muted-foreground" />
                                    <span className="text-sm">Certificate of completion</span>
                                </div>
                            )}
                        </CardContent>
                    </Card>

                    {/* Tags */}
                    {course.tags && course.tags.length > 0 && (
                        <Card>
                            <CardHeader>
                                <CardTitle className="text-lg">Topics</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <div className="flex flex-wrap gap-2">
                                    {course.tags.map((tag: string) => (
                                        <Badge key={tag} variant="outline" className="text-xs">
                                            {tag}
                                        </Badge>
                                    ))}
                                </div>
                            </CardContent>
                        </Card>
                    )}
                </div>
            </div>
        </div>
    );
}

export default CourseDetailPage;
