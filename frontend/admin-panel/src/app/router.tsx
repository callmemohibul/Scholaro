import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { AdminLayout } from '@/components/layout/AdminLayout';
import { ProtectedRoute } from '@/components/ProtectedRoute';
import { UserRole } from '@/types';

// Auth pages
import { Login } from '@/pages/auth/Login';

// Dashboard
import { Dashboard } from '@/pages/Dashboard';

// User management
import { UsersPage } from '@/pages/users/UsersPage';
import { UserDetailPage } from '@/pages/users/UserDetailPage';
import { UserRolesPage } from '@/pages/users/UserRolesPage';
import { UserAnalyticsPage } from '@/pages/users/UserAnalyticsPage';

// Course management
import { CoursesPage } from '@/pages/courses/CoursesPage';
import { CourseDetailPage } from '@/pages/courses/CourseDetailPage';
import { CourseAnalyticsPage } from '@/pages/courses/CourseAnalyticsPage';
import { CourseCategoriesPage } from '@/pages/courses/CourseCategoriesPage';

// Content management
import { MediaLibraryPage } from '@/pages/content/MediaLibraryPage';
import { ContentModerationPage } from '@/pages/content/ContentModerationPage';

// Assessment management
import { AssessmentsPage } from '@/pages/assessments/AssessmentsPage';
import { QuestionBankPage } from '@/pages/assessments/QuestionBankPage';
import { GradingPage } from '@/pages/assessments/GradingPage';

// Enrollment
import { EnrollmentPage } from '@/pages/enrollment/EnrollmentPage';

// Analytics
import { AnalyticsOverviewPage } from '@/pages/analytics/AnalyticsOverviewPage';
import { AnalyticsUsersPage } from '@/pages/analytics/AnalyticsUsersPage';
import { AnalyticsCoursesPage } from '@/pages/analytics/AnalyticsCoursesPage';
import { AnalyticsRevenuePage } from '@/pages/analytics/AnalyticsRevenuePage';

// Organization
import { OrganizationSettingsPage } from '@/pages/organization/OrganizationSettingsPage';
import { IntegrationsPage } from '@/pages/organization/IntegrationsPage';
import { BillingPage } from '@/pages/organization/BillingPage';

// System
import { SystemHealthPage } from '@/pages/system/SystemHealthPage';
import { AuditLogsPage } from '@/pages/system/AuditLogsPage';
import { FeatureFlagsPage } from '@/pages/system/FeatureFlagsPage';

export function AppRouter() {
    return (
        <Routes>
            {/* Auth routes - not protected */}
            <Route path="/auth/login" element={<Login />} />

            {/* Protected admin routes */}
            <Route
                path="/*"
                element={
                    <ProtectedRoute requiredRoles={[UserRole.ADMIN, UserRole.SUPER_ADMIN]}>
                        <AdminLayout />
                    </ProtectedRoute>
                }
            >
                {/* Dashboard */}
                <Route index element={<Dashboard />} />

                {/* Users */}
                <Route path="users" element={<UsersPage />} />
                <Route path="users/:id" element={<UserDetailPage />} />
                <Route path="users/roles" element={<UserRolesPage />} />
                <Route path="users/analytics" element={<UserAnalyticsPage />} />

                {/* Courses */}
                <Route path="courses" element={<CoursesPage />} />
                <Route path="courses/:id" element={<CourseDetailPage />} />
                <Route path="courses/analytics" element={<CourseAnalyticsPage />} />
                <Route path="courses/categories" element={<CourseCategoriesPage />} />

                {/* Content */}
                <Route path="content/media" element={<MediaLibraryPage />} />
                <Route path="content/moderation" element={<ContentModerationPage />} />

                {/* Assessments */}
                <Route path="assessments" element={<AssessmentsPage />} />
                <Route path="assessments/questions" element={<QuestionBankPage />} />
                <Route path="assessments/grading" element={<GradingPage />} />

                {/* Enrollment */}
                <Route path="enrollment" element={<EnrollmentPage />} />

                {/* Analytics */}
                <Route path="analytics" element={<AnalyticsOverviewPage />} />
                <Route path="analytics/users" element={<AnalyticsUsersPage />} />
                <Route path="analytics/courses" element={<AnalyticsCoursesPage />} />
                <Route path="analytics/revenue" element={<AnalyticsRevenuePage />} />

                {/* Organization */}
                <Route path="organization/settings" element={<OrganizationSettingsPage />} />
                <Route path="organization/integrations" element={<IntegrationsPage />} />
                <Route path="organization/billing" element={<BillingPage />} />

                {/* System */}
                <Route
                    path="system/health"
                    element={
                        <ProtectedRoute requiredRoles={[UserRole.SUPER_ADMIN]}>
                            <SystemHealthPage />
                        </ProtectedRoute>
                    }
                />
                <Route
                    path="system/audit"
                    element={
                        <ProtectedRoute requiredRoles={[UserRole.SUPER_ADMIN]}>
                            <AuditLogsPage />
                        </ProtectedRoute>
                    }
                />
                <Route
                    path="system/features"
                    element={
                        <ProtectedRoute requiredRoles={[UserRole.SUPER_ADMIN]}>
                            <FeatureFlagsPage />
                        </ProtectedRoute>
                    }
                />
            </Route>

            {/* Fallback route */}
            <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
    );
}
