import React from 'react';
import { useNavigate, useLocation, Link } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Eye, EyeOff } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useAuth } from '@/store/auth';
import { useUI } from '@/store/ui';

const loginSchema = z.object({
    email: z.string().email('Please enter a valid email address'),
    password: z.string().min(1, 'Password is required'),
    remember: z.boolean().default(false),
});

type LoginForm = z.infer<typeof loginSchema>;

export function Login() {
    const navigate = useNavigate();
    const location = useLocation();
    const { login, isLoading, error, clearError } = useAuth();
    const { addNotification } = useUI();
    const [showPassword, setShowPassword] = React.useState(false);
    const [twoFactorRequired, setTwoFactorRequired] = React.useState(false);
    const [loginToken, setLoginToken] = React.useState<string>('');

    const from = (location.state as any)?.from?.pathname || '/';

    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm<LoginForm>({
        resolver: zodResolver(loginSchema),
        defaultValues: {
            remember: false,
        },
    });

    const onSubmit = async (data: LoginForm) => {
        try {
            clearError();
            await login(data.email, data.password, data.remember);

            addNotification({
                type: 'success',
                title: 'Login successful',
                message: 'Welcome to Scholaro Admin Panel',
            });

            navigate(from, { replace: true });
        } catch (error) {
            if (error instanceof Error && error.message.includes('2FA')) {
                setTwoFactorRequired(true);
                setLoginToken('temp-token'); // In real app, this would come from the API
            } else {
                addNotification({
                    type: 'error',
                    title: 'Login failed',
                    message: error instanceof Error ? error.message : 'Please check your credentials',
                });
            }
        }
    };

    if (twoFactorRequired) {
        return <TwoFactorVerification token={loginToken} onSuccess={() => navigate(from, { replace: true })} />;
    }

    return (
        <div className="min-h-screen bg-background flex items-center justify-center p-4">
            <div className="w-full max-w-md space-y-8">
                {/* Logo and header */}
                <div className="text-center">
                    <div className="flex items-center justify-center mb-6">
                        <img src={import.meta.env.BASE_URL + 'scholaro.svg'} alt="Scholaro" className="h-12 w-12 rounded-lg mr-3" />
                        <h1 className="text-2xl font-bold">Scholaro Admin</h1>
                    </div>
                    <p className="text-muted-foreground">
                        Sign in to access the admin panel
                    </p>
                </div>

                {/* Login form */}
                <Card>
                    <CardHeader>
                        <CardTitle>Welcome back</CardTitle>
                        <CardDescription>
                            Enter your credentials to access your account
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                            <div className="space-y-2">
                                <Label htmlFor="email">Email</Label>
                                <Input
                                    id="email"
                                    type="email"
                                    placeholder="admin@scholaro.com"
                                    {...register('email')}
                                    className={errors.email ? 'border-destructive' : ''}
                                />
                                {errors.email && (
                                    <p className="text-sm text-destructive">{errors.email.message}</p>
                                )}
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="password">Password</Label>
                                <div className="relative">
                                    <Input
                                        id="password"
                                        type={showPassword ? 'text' : 'password'}
                                        placeholder="Enter your password"
                                        {...register('password')}
                                        className={errors.password ? 'border-destructive pr-10' : 'pr-10'}
                                    />
                                    <Button
                                        type="button"
                                        variant="ghost"
                                        size="icon"
                                        className="absolute right-0 top-0 h-full px-3 py-2 hover:bg-transparent"
                                        onClick={() => setShowPassword(!showPassword)}
                                    >
                                        {showPassword ? (
                                            <EyeOff className="h-4 w-4" />
                                        ) : (
                                            <Eye className="h-4 w-4" />
                                        )}
                                    </Button>
                                </div>
                                {errors.password && (
                                    <p className="text-sm text-destructive">{errors.password.message}</p>
                                )}
                            </div>

                            <div className="flex items-center space-x-2">
                                <input
                                    type="checkbox"
                                    id="remember"
                                    {...register('remember')}
                                    className="rounded border-input"
                                />
                                <Label htmlFor="remember" className="text-sm font-normal">
                                    Remember me for 30 days
                                </Label>
                            </div>

                            {error && (
                                <div className="text-sm text-destructive bg-destructive/10 p-3 rounded-md">
                                    {error}
                                </div>
                            )}

                            <Button type="submit" className="w-full" disabled={isLoading}>
                                {isLoading ? (
                                    <>
                                        <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-primary-foreground mr-2"></div>
                                        Signing in...
                                    </>
                                ) : (
                                    'Sign in'
                                )}
                            </Button>
                        </form>
                    </CardContent>
                </Card>

                {/* Footer */}
                <div className="text-center text-sm text-muted-foreground">
                    <p>
                        Need help?{' '}
                        <Link to="/auth/help" className="text-primary hover:underline">
                            Contact support
                        </Link>
                    </p>
                </div>
            </div>
        </div>
    );
}

// Two-Factor Authentication Component
interface TwoFactorVerificationProps {
    token: string;
    onSuccess: () => void;
}

function TwoFactorVerification({ token, onSuccess }: TwoFactorVerificationProps) {
    const { verifyTwoFactor, isLoading } = useAuth();
    const { addNotification } = useUI();
    const [code, setCode] = React.useState('');
    const [error, setError] = React.useState('');

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        if (code.length !== 6) {
            setError('Please enter a 6-digit code');
            return;
        }

        try {
            setError('');
            await verifyTwoFactor(token, code);

            addNotification({
                type: 'success',
                title: 'Login successful',
                message: 'Two-factor authentication verified',
            });

            onSuccess();
        } catch (error) {
            setError(error instanceof Error ? error.message : 'Verification failed');
        }
    };

    return (
        <div className="min-h-screen bg-background flex items-center justify-center p-4">
            <div className="w-full max-w-md space-y-8">
                <div className="text-center">
                    <div className="flex items-center justify-center mb-6">
                        <img src={import.meta.env.BASE_URL + 'scholaro.svg'} alt="Scholaro" className="h-12 w-12 rounded-lg mr-3" />
                        <h1 className="text-2xl font-bold">Scholaro Admin</h1>
                    </div>
                </div>

                <Card>
                    <CardHeader>
                        <CardTitle>Two-Factor Authentication</CardTitle>
                        <CardDescription>
                            Enter the 6-digit code from your authenticator app
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div className="space-y-2">
                                <Label htmlFor="code">Authentication Code</Label>
                                <Input
                                    id="code"
                                    type="text"
                                    placeholder="000000"
                                    value={code}
                                    onChange={(e) => setCode(e.target.value.replace(/\D/g, '').slice(0, 6))}
                                    className={`text-center text-lg tracking-widest ${error ? 'border-destructive' : ''}`}
                                    maxLength={6}
                                />
                                {error && (
                                    <p className="text-sm text-destructive">{error}</p>
                                )}
                            </div>

                            <Button type="submit" className="w-full" disabled={isLoading || code.length !== 6}>
                                {isLoading ? (
                                    <>
                                        <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-primary-foreground mr-2"></div>
                                        Verifying...
                                    </>
                                ) : (
                                    'Verify Code'
                                )}
                            </Button>
                        </form>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
