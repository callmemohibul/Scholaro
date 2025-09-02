import React, { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import {
    User,
    Mail,
    Calendar,
    MapPin,
    Edit,
    Trophy,
    BookOpen,
    Clock,
    Star,
    Camera,
} from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { authApi, coursesApi, apiClient } from '@/lib/api';
import { cn } from '@/lib/utils';
import { useAuthStore } from '@/store';
import { Enrollment } from '@/types';

interface ProfileFormData {
    first_name: string;
    last_name: string;
    bio: string;
}


const ProfilePage: React.FC = () => {
    const { user } = useAuthStore();
    const queryClient = useQueryClient();
    const [isEditing, setIsEditing] = useState(false);
    const [formData, setFormData] = useState<ProfileFormData>({
        first_name: user?.first_name || '',
        last_name: user?.last_name || '',
        bio: user?.bio || '',
    });

    const { data: enrollments } = useQuery<Enrollment[]>({
        queryKey: ['enrollments', 'me'],
        queryFn: () => coursesApi.getMyEnrollments(),
    });

    const { data: certificates } = useQuery({
        queryKey: ['certificates', 'me'],
        queryFn: () => apiClient.get('/certificates/me'),
        enabled: false, // Disable for now as endpoint doesn't exist in mock
    });

    const updateProfileMutation = useMutation({
        mutationFn: (data: ProfileFormData) => authApi.updateProfile(data),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['auth', 'me'] });
            setIsEditing(false);
        },
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        updateProfileMutation.mutate(formData);
    };

    const handleInputChange = (field: keyof ProfileFormData, value: string) => {
        setFormData((prev: ProfileFormData) => ({ ...prev, [field]: value }));
    };

    const userInitials = user?.display_name
        ?.split(' ')
        .map(name => name.charAt(0))
        .join('')
        .toUpperCase() || 'U';

    const stats = {
        totalCourses: enrollments?.length || 0,
        completedCourses: enrollments?.filter((e: Enrollment) => e.progress_percent === 100).length || 0,
        totalHours: enrollments?.reduce((acc: number, e: Enrollment) => {
            const watchTime = e.watch_time_minutes || 0;
            return acc + (watchTime / 60);
        }, 0) || 0,
        certificates: Array.isArray(certificates) ? certificates.length : 3, // Mock data
        averageProgress: enrollments?.length
            ? enrollments.reduce((acc: number, e: Enrollment) => acc + e.progress_percent, 0) / enrollments.length
            : 0,
    };

    const achievements = [
        {
            title: 'First Course',
            description: 'Enrolled in your first course',
            icon: BookOpen,
            earned: stats.totalCourses > 0,
            earnedAt: '2023-12-01',
        },
        {
            title: 'Course Completer',
            description: 'Completed your first course',
            icon: Trophy,
            earned: stats.completedCourses > 0,
            earnedAt: stats.completedCourses > 0 ? '2023-11-05' : null,
        },
        {
            title: 'Dedicated Learner',
            description: 'Spent 10+ hours learning',
            icon: Clock,
            earned: stats.totalHours >= 10,
            earnedAt: stats.totalHours >= 10 ? '2023-12-15' : null,
        },
        {
            title: 'Overachiever',
            description: 'Completed 3+ courses',
            icon: Star,
            earned: stats.completedCourses >= 3,
            earnedAt: stats.completedCourses >= 3 ? '2024-01-10' : null,
        },
    ];

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
                <div>
                    <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">
                        My Profile
                    </h1>
                    <p className="text-muted-foreground mt-1">
                        Manage your account and view your learning progress
                    </p>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Profile Info */}
                <div className="lg:col-span-2 space-y-6">
                    {/* Basic Info Card */}
                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between">
                            <div>
                                <CardTitle>Personal Information</CardTitle>
                                <CardDescription>
                                    Your basic profile information
                                </CardDescription>
                            </div>
                            <Button
                                variant="outline"
                                size="sm"
                                onClick={() => isEditing ? setIsEditing(false) : setIsEditing(true)}
                            >
                                <Edit className="h-4 w-4 mr-2" />
                                {isEditing ? 'Cancel' : 'Edit'}
                            </Button>
                        </CardHeader>
                        <CardContent>
                            {isEditing ? (
                                <form onSubmit={handleSubmit} className="space-y-4">
                                    <div className="grid grid-cols-2 gap-4">
                                        <div className="space-y-2">
                                            <Label htmlFor="first_name">First Name</Label>
                                            <Input
                                                id="first_name"
                                                value={formData.first_name}
                                                onChange={(e: React.ChangeEvent<HTMLInputElement>) => handleInputChange('first_name', e.target.value)}
                                                required
                                            />
                                        </div>
                                        <div className="space-y-2">
                                            <Label htmlFor="last_name">Last Name</Label>
                                            <Input
                                                id="last_name"
                                                value={formData.last_name}
                                                onChange={(e: React.ChangeEvent<HTMLInputElement>) => handleInputChange('last_name', e.target.value)}
                                                required
                                            />
                                        </div>
                                    </div>
                                    <div className="space-y-2">
                                        <Label htmlFor="bio">Bio</Label>
                                        <textarea
                                            id="bio"
                                            className="flex min-h-[80px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                                            value={formData.bio}
                                            onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) => handleInputChange('bio', e.target.value)}
                                            placeholder="Tell us about yourself..."
                                            rows={3}
                                        />
                                    </div>
                                    <div className="flex gap-2">
                                        <Button
                                            type="submit"
                                            disabled={updateProfileMutation.isPending}
                                        >
                                            {updateProfileMutation.isPending ? 'Saving...' : 'Save Changes'}
                                        </Button>
                                        <Button
                                            type="button"
                                            variant="outline"
                                            onClick={() => setIsEditing(false)}
                                        >
                                            Cancel
                                        </Button>
                                    </div>
                                </form>
                            ) : (
                                <div className="space-y-4">
                                    <div className="flex items-center space-x-4">
                                        <div className="relative">
                                            <Avatar className="h-20 w-20">
                                                <AvatarImage src={user?.avatar_url} alt={user?.display_name} />
                                                <AvatarFallback className="text-lg">{userInitials}</AvatarFallback>
                                            </Avatar>
                                            <Button
                                                size="icon"
                                                variant="outline"
                                                className="absolute -bottom-1 -right-1 h-8 w-8 rounded-full"
                                            >
                                                <Camera className="h-4 w-4" />
                                            </Button>
                                        </div>
                                        <div>
                                            <h2 className="text-2xl font-bold">{user?.display_name}</h2>
                                            <p className="text-muted-foreground">{user?.bio || 'No bio provided'}</p>
                                        </div>
                                    </div>

                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t">
                                        <div className="flex items-center space-x-2">
                                            <Mail className="h-4 w-4 text-muted-foreground" />
                                            <span className="text-sm">{user?.email}</span>
                                        </div>
                                        <div className="flex items-center space-x-2">
                                            <Calendar className="h-4 w-4 text-muted-foreground" />
                                            <span className="text-sm">
                                                Joined {new Date(user?.created_at || '').toLocaleDateString()}
                                            </span>
                                        </div>
                                        <div className="flex items-center space-x-2">
                                            <User className="h-4 w-4 text-muted-foreground" />
                                            <span className="text-sm capitalize">{user?.role}</span>
                                        </div>
                                        <div className="flex items-center space-x-2">
                                            <MapPin className="h-4 w-4 text-muted-foreground" />
                                            <span className="text-sm">{user?.timezone || 'Not set'}</span>
                                        </div>
                                    </div>
                                </div>
                            )}
                        </CardContent>
                    </Card>

                    {/* Learning Stats */}
                    <Card>
                        <CardHeader>
                            <CardTitle>Learning Statistics</CardTitle>
                            <CardDescription>
                                Your learning progress and achievements
                            </CardDescription>
                        </CardHeader>
                        <CardContent>
                            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                                <div className="text-center">
                                    <div className="text-2xl font-bold text-blue-600">{stats.totalCourses}</div>
                                    <div className="text-sm text-muted-foreground">Courses Enrolled</div>
                                </div>
                                <div className="text-center">
                                    <div className="text-2xl font-bold text-green-600">{stats.completedCourses}</div>
                                    <div className="text-sm text-muted-foreground">Courses Completed</div>
                                </div>
                                <div className="text-center">
                                    <div className="text-2xl font-bold text-purple-600">
                                        {Math.round(stats.totalHours)}h
                                    </div>
                                    <div className="text-sm text-muted-foreground">Hours Learned</div>
                                </div>
                                <div className="text-center">
                                    <div className="text-2xl font-bold text-yellow-600">{stats.certificates}</div>
                                    <div className="text-sm text-muted-foreground">Certificates</div>
                                </div>
                            </div>

                            {stats.totalCourses > 0 && (
                                <div className="mt-6 pt-6 border-t">
                                    <div className="flex items-center justify-between mb-2">
                                        <span className="text-sm font-medium">Average Progress</span>
                                        <span className="text-sm text-muted-foreground">
                                            {Math.round(stats.averageProgress)}%
                                        </span>
                                    </div>
                                    <div className="w-full bg-muted rounded-full h-2">
                                        <div
                                            className="bg-primary h-2 rounded-full transition-all duration-300"
                                            style={{ width: `${stats.averageProgress}%` }}
                                        />
                                    </div>
                                </div>
                            )}
                        </CardContent>
                    </Card>

                    {/* Achievements */}
                    <Card>
                        <CardHeader>
                            <CardTitle>Achievements</CardTitle>
                            <CardDescription>
                                Badges you've earned on your learning journey
                            </CardDescription>
                        </CardHeader>
                        <CardContent>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                {achievements.map((achievement) => (
                                    <div
                                        key={achievement.title}
                                        className={cn(
                                            "flex items-center space-x-3 p-3 rounded-lg border",
                                            achievement.earned
                                                ? "bg-accent/50 border-primary/20"
                                                : "bg-muted/20 border-muted"
                                        )}
                                    >
                                        <div className={cn(
                                            "p-2 rounded-lg",
                                            achievement.earned
                                                ? "bg-primary/10 text-primary"
                                                : "bg-muted text-muted-foreground"
                                        )}>
                                            <achievement.icon className="h-5 w-5" />
                                        </div>
                                        <div className="flex-1">
                                            <h3 className={cn(
                                                "font-medium",
                                                !achievement.earned && "text-muted-foreground"
                                            )}>
                                                {achievement.title}
                                            </h3>
                                            <p className="text-sm text-muted-foreground">
                                                {achievement.description}
                                            </p>
                                            {achievement.earned && achievement.earnedAt && (
                                                <p className="text-xs text-primary mt-1">
                                                    Earned {new Date(achievement.earnedAt).toLocaleDateString()}
                                                </p>
                                            )}
                                        </div>
                                        {achievement.earned && (
                                            <Badge className="bg-green-500">
                                                <Trophy className="h-3 w-3 mr-1" />
                                                Earned
                                            </Badge>
                                        )}
                                    </div>
                                ))}
                            </div>
                        </CardContent>
                    </Card>
                </div>

                {/* Sidebar */}
                <div className="space-y-6">
                    {/* Recent Activity */}
                    <Card>
                        <CardHeader>
                            <CardTitle className="text-lg">Recent Activity</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="flex items-center space-x-3">
                                <div className="w-2 h-2 bg-green-500 rounded-full" />
                                <div className="text-sm">
                                    <p className="font-medium">Completed React Hooks lesson</p>
                                    <p className="text-muted-foreground">2 hours ago</p>
                                </div>
                            </div>
                            <div className="flex items-center space-x-3">
                                <div className="w-2 h-2 bg-blue-500 rounded-full" />
                                <div className="text-sm">
                                    <p className="font-medium">Started TypeScript course</p>
                                    <p className="text-muted-foreground">Yesterday</p>
                                </div>
                            </div>
                            <div className="flex items-center space-x-3">
                                <div className="w-2 h-2 bg-yellow-500 rounded-full" />
                                <div className="text-sm">
                                    <p className="font-medium">Earned CSS Grid certificate</p>
                                    <p className="text-muted-foreground">3 days ago</p>
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    {/* Learning Streak */}
                    <Card>
                        <CardHeader>
                            <CardTitle className="text-lg">Learning Streak</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="text-center">
                                <div className="text-3xl font-bold text-orange-600 mb-2">
                                    {user?.learning_streak || 7}
                                </div>
                                <p className="text-sm text-muted-foreground">
                                    days in a row
                                </p>
                                <p className="text-xs text-muted-foreground mt-2">
                                    Keep it up! You're doing great.
                                </p>
                            </div>
                        </CardContent>
                    </Card>

                    {/* Quick Actions */}
                    <Card>
                        <CardHeader>
                            <CardTitle className="text-lg">Quick Actions</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-2">
                            <Button variant="outline" className="w-full justify-start" asChild>
                                <a href="/settings">
                                    <User className="mr-2 h-4 w-4" />
                                    Account Settings
                                </a>
                            </Button>
                            <Button variant="outline" className="w-full justify-start" asChild>
                                <a href="/certificates">
                                    <Trophy className="mr-2 h-4 w-4" />
                                    View Certificates
                                </a>
                            </Button>
                            <Button variant="outline" className="w-full justify-start" asChild>
                                <a href="/progress">
                                    <BookOpen className="mr-2 h-4 w-4" />
                                    Learning Progress
                                </a>
                            </Button>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    );
};

export default ProfilePage;
