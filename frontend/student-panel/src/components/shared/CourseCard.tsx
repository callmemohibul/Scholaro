
import { Link } from 'react-router-dom';
import { Clock, Users, Star, BookOpen } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Progress } from '@/components/ui/progress';
import { cn } from '@/lib/utils';

interface CourseCardProps {
    course: any; // Using any for mock data compatibility
    variant?: 'catalog' | 'enrolled' | 'compact';
    showProgress?: boolean;
    className?: string;
    enrollment?: any; // Optional enrollment data
}

export function CourseCard({
    course,
    variant = 'catalog',
    showProgress = false,
    className,
    enrollment
}: CourseCardProps) {
    const isEnrolled = !!enrollment;
    const progress = enrollment?.progress_percent || 0;

    const instructorInitials = course.instructor_name
        ?.split(' ')
        .map((name: string) => name.charAt(0))
        .join('')
        .toUpperCase() || 'I';

    const levelColors = {
        beginner: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300',
        intermediate: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300',
        advanced: 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300',
    };

    const formatDuration = (hours: number) => {
        if (hours < 1) {
            return `${Math.round(hours * 60)}m`;
        }
        return `${Math.floor(hours)}h ${Math.round((hours % 1) * 60)}m`;
    };

    if (variant === 'compact') {
        return (
            <Link
                to={`/courses/${course.id}`}
                className={cn(
                    "block p-3 rounded-lg border hover:bg-accent hover:text-accent-foreground transition-colors",
                    className
                )}
            >
                <div className="flex items-center space-x-3">
                    {course.thumbnail_url ? (
                        <img
                            src={course.thumbnail_url}
                            alt={course.title}
                            className="w-12 h-12 rounded object-cover"
                        />
                    ) : (
                        <div className="w-12 h-12 rounded bg-muted flex items-center justify-center">
                            <BookOpen className="h-6 w-6 text-muted-foreground" />
                        </div>
                    )}
                    <div className="flex-1 min-w-0">
                        <h3 className="font-medium truncate">{course.title}</h3>
                        <p className="text-sm text-muted-foreground truncate">
                            {course.lesson_count} lessons • {formatDuration(course.duration_hours)}
                        </p>
                        {showProgress && isEnrolled && (
                            <Progress value={progress} className="mt-1 h-1" />
                        )}
                    </div>
                </div>
            </Link>
        );
    }

    return (
        <Card className={cn("course-card group h-full modern-card-elevated overflow-hidden", className)}>
            <div className="relative overflow-hidden">
                {course.thumbnail_url ? (
                    <img
                        src={course.thumbnail_url}
                        alt={course.title}
                        className="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                ) : (
                    <div className="w-full h-48 bg-gradient-to-br from-primary/10 via-primary/5 to-muted flex items-center justify-center group-hover:from-primary/20 group-hover:via-primary/10 group-hover:to-muted/80 transition-all duration-300">
                        <BookOpen className="h-12 w-12 text-primary/60" />
                    </div>
                )}

                {/* Level badge */}
                <Badge
                    variant="secondary"
                    className={cn(
                        "absolute top-3 right-3 capitalize font-medium shadow-md backdrop-blur-sm",
                        levelColors[course.level as keyof typeof levelColors]
                    )}
                >
                    {course.level}
                </Badge>

                {/* Enrollment status */}
                {isEnrolled && (
                    <Badge className="absolute top-3 left-3 bg-primary text-primary-foreground shadow-md backdrop-blur-sm">
                        Enrolled
                    </Badge>
                )}

                {/* Overlay gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </div>

            <CardHeader className="pb-3">
                <CardTitle className="line-clamp-2 text-xl font-semibold group-hover:text-primary transition-colors duration-200">
                    <Link
                        to={`/courses/${course.id}`}
                        className="focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 rounded-md"
                        aria-label={`View course: ${course.title}`}
                    >
                        {course.title}
                    </Link>
                </CardTitle>
                <CardDescription className="line-clamp-3 text-sm leading-relaxed text-muted-foreground">
                    {course.short_description || course.description}
                </CardDescription>
            </CardHeader>

            <CardContent className="pt-0 space-y-4">
                {/* Instructor */}
                <div className="flex items-center space-x-3">
                    <Avatar className="h-8 w-8 ring-2 ring-primary/20">
                        <AvatarImage src={course.instructor_avatar} alt={course.instructor_name} />
                        <AvatarFallback className="text-xs bg-primary/10 text-primary font-semibold">{instructorInitials}</AvatarFallback>
                    </Avatar>
                    <span className="text-sm font-medium text-foreground">
                        {course.instructor_name}
                    </span>
                </div>

                {/* Course stats */}
                <div className="flex items-center justify-between text-sm">
                    <div className="flex items-center space-x-4 text-muted-foreground">
                        <div className="flex items-center space-x-1">
                            <Clock className="h-4 w-4" />
                            <span>{formatDuration(course.duration_hours)}</span>
                        </div>
                        <div className="flex items-center space-x-1">
                            <Users className="h-4 w-4" />
                            <span>{course.enrollment_count}</span>
                        </div>
                    </div>
                    {course.rating && (
                        <div className="flex items-center space-x-1 bg-yellow-50 dark:bg-yellow-900/20 px-2 py-1 rounded-full">
                            <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                            <span className="font-medium text-yellow-700 dark:text-yellow-300">{course.rating.toFixed(1)}</span>
                        </div>
                    )}
                </div>

                {/* Tags */}
                {course.tags.length > 0 && (
                    <div className="flex flex-wrap gap-2">
                        {course.tags.slice(0, 3).map((tag: string) => (
                            <Badge key={tag} variant="outline" className="text-xs px-2 py-1 rounded-full bg-primary/5 text-primary border-primary/20 hover:bg-primary/10 transition-colors">
                                {tag}
                            </Badge>
                        ))}
                        {course.tags.length > 3 && (
                            <Badge variant="outline" className="text-xs px-2 py-1 rounded-full bg-muted/50 text-muted-foreground">
                                +{course.tags.length - 3}
                            </Badge>
                        )}
                    </div>
                )}

                {/* Progress for enrolled courses */}
                {showProgress && isEnrolled && (
                    <div className="p-3 rounded-lg bg-muted/30 border border-border/50">
                        <div className="flex justify-between text-sm font-medium mb-2">
                            <span className="text-foreground">Progress</span>
                            <span className="text-primary">{progress}%</span>
                        </div>
                        <Progress value={progress} className="h-2" />
                    </div>
                )}

                {/* Action button */}
                <Button
                    asChild
                    className={cn(
                        "w-full font-semibold rounded-xl transition-all duration-200",
                        isEnrolled
                            ? "bg-primary/10 text-primary hover:bg-primary/20 border-primary/20"
                            : "bg-primary hover:bg-primary/90 shadow-lg hover:shadow-xl"
                    )}
                    variant={isEnrolled ? "outline" : "default"}
                >
                    <Link
                        to={`/courses/${course.id}`}
                        aria-label={`${isEnrolled ? 'Continue learning' : 'View details for'} ${course.title}`}
                    >
                        {isEnrolled ? 'Continue Learning' : 'View Course'}
                    </Link>
                </Button>
            </CardContent>
        </Card>
    );
}

export default CourseCard;
