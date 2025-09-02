import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Eye, EyeOff, BookOpen, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useAuthStore, useUIStore } from '@/store';
import { cn } from '@/lib/utils';

const loginSchema = z.object({
    email: z.string().email('Please enter a valid email address'),
    password: z.string().min(1, 'Password is required'),
});

type LoginFormData = z.infer<typeof loginSchema>;

const Login: React.FC = () => {
    const [showPassword, setShowPassword] = useState(false);
    const { login, isLoading, error, clearError } = useAuthStore();
    const { addToast } = useUIStore();
    const navigate = useNavigate();
    const location = useLocation();

    const from = (location.state as any)?.from || '/dashboard';

    const {
        register,
        handleSubmit,
        formState: { errors },
        setError,
    } = useForm<LoginFormData>({
        resolver: zodResolver(loginSchema),
    });

    React.useEffect(() => {
        clearError();
    }, [clearError]);

    const onSubmit = async (data: LoginFormData) => {
        try {
            await login(data);
            addToast({
                title: 'Welcome back!',
                description: 'You have successfully logged in.',
                type: 'success',
            });
            navigate(from, { replace: true });
        } catch (error: any) {
            if (error.status === 401) {
                setError('email', { message: 'Invalid email or password' });
                setError('password', { message: 'Invalid email or password' });
            } else {
                addToast({
                    title: 'Login failed',
                    description: error.detail || 'An unexpected error occurred',
                    type: 'error',
                });
            }
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-background px-4">
            <Card className="w-full max-w-md">
                <CardHeader className="text-center">
                    <div className="flex items-center justify-center mb-4">
                        <BookOpen className="h-8 w-8 text-primary" />
                        <span className="ml-2 text-2xl font-bold text-primary">Scholaro</span>
                    </div>
                    <CardTitle className="text-2xl">Welcome back</CardTitle>
                    <CardDescription>
                        Sign in to your account to continue learning
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                        {/* Email */}
                        <div>
                            <label htmlFor="email" className="block text-sm font-medium mb-1">
                                Email address
                            </label>
                            <Input
                                id="email"
                                type="email"
                                autoComplete="email"
                                placeholder="you@example.com"
                                {...register('email')}
                                className={cn(errors.email && 'border-destructive')}
                                aria-invalid={!!errors.email}
                                aria-describedby={errors.email ? 'email-error' : undefined}
                            />
                            {errors.email && (
                                <p id="email-error" className="text-sm text-destructive mt-1">
                                    {errors.email.message}
                                </p>
                            )}
                        </div>

                        {/* Password */}
                        <div>
                            <label htmlFor="password" className="block text-sm font-medium mb-1">
                                Password
                            </label>
                            <div className="relative">
                                <Input
                                    id="password"
                                    type={showPassword ? 'text' : 'password'}
                                    autoComplete="current-password"
                                    placeholder="Enter your password"
                                    {...register('password')}
                                    className={cn(errors.password && 'border-destructive', 'pr-10')}
                                    aria-invalid={!!errors.password}
                                    aria-describedby={errors.password ? 'password-error' : undefined}
                                />
                                <Button
                                    type="button"
                                    variant="ghost"
                                    size="sm"
                                    className="absolute right-0 top-0 h-full px-3 py-2 hover:bg-transparent"
                                    onClick={() => setShowPassword(!showPassword)}
                                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                                >
                                    {showPassword ? (
                                        <EyeOff className="h-4 w-4" />
                                    ) : (
                                        <Eye className="h-4 w-4" />
                                    )}
                                </Button>
                            </div>
                            {errors.password && (
                                <p id="password-error" className="text-sm text-destructive mt-1">
                                    {errors.password.message}
                                </p>
                            )}
                        </div>

                        {/* Submit button */}
                        <Button type="submit" className="w-full" disabled={isLoading}>
                            {isLoading ? (
                                <>
                                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                    Signing in...
                                </>
                            ) : (
                                'Sign in'
                            )}
                        </Button>

                        {/* Error message */}
                        {error && (
                            <div className="text-sm text-destructive text-center p-2 bg-destructive/10 rounded">
                                {error}
                            </div>
                        )}
                    </form>

                    {/* Links */}
                    <div className="mt-6 text-center text-sm">
                        <Link
                            to="/forgot-password"
                            className="text-primary hover:text-primary/80 transition-colors"
                        >
                            Forgot your password?
                        </Link>
                    </div>

                    <div className="mt-4 text-center text-sm text-muted-foreground">
                        Don't have an account?{' '}
                        <Link
                            to="/register"
                            className="text-primary hover:text-primary/80 transition-colors"
                        >
                            Sign up
                        </Link>
                    </div>

                    {/* Demo credentials (for development) */}
                    {import.meta.env.DEV && (
                        <div className="mt-6 p-3 bg-muted rounded-lg">
                            <p className="text-xs font-medium text-muted-foreground mb-1">
                                Demo credentials:
                            </p>
                            <p className="text-xs text-muted-foreground">
                                Email: student@example.com
                                <br />
                                Password: password123
                            </p>
                        </div>
                    )}
                </CardContent>
            </Card>
        </div>
    );
};

export default Login;
