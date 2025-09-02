import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '@/store/auth';
import { UserRole } from '@/types';

interface ProtectedRouteProps {
    children: React.ReactNode;
    requiredRoles?: UserRole[];
    redirectTo?: string;
}

export function ProtectedRoute({
    children,
    requiredRoles = [],
    redirectTo = '/auth/login'
}: ProtectedRouteProps) {
    const { isAuthenticated, user, isLoading, validateAuth } = useAuth();
    const location = useLocation();

    // Validate authentication on mount
    React.useEffect(() => {
        validateAuth();
    }, [validateAuth]);

    // Show loading state while checking authentication
    if (isLoading) {
        return (
            <div className="flex items-center justify-center min-h-screen">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
            </div>
        );
    }

    // Redirect to login if not authenticated
    if (!isAuthenticated || !user) {
        return <Navigate to={redirectTo} state={{ from: location }} replace />;
    }

    // Check role permissions if required
    if (requiredRoles.length > 0 && !requiredRoles.includes(user.role)) {
        return (
            <div className="flex items-center justify-center min-h-screen">
                <div className="text-center">
                    <h1 className="text-2xl font-bold text-destructive mb-2">Access Denied</h1>
                    <p className="text-muted-foreground">
                        You don't have permission to access this page.
                    </p>
                </div>
            </div>
        );
    }

    return <>{children}</>;
}
