import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { QueryClientProvider } from '@tanstack/react-query';
import { ReactQueryDevtools } from '@tanstack/react-query-devtools';
import { queryClient } from '@/lib/query';
import { useAuthStore, useUIStore } from '@/store';

// Layouts
import StudentLayout from '@/components/layout/StudentLayout';
import ProtectedRoute from '@/components/ProtectedRoute';

// Pages
import Dashboard from '@/pages/Dashboard';
import CourseCatalog from '@/pages/CourseCatalog';
import CourseDetailPage from '@/pages/courses/CourseDetailPage';
import MyLearningPage from '@/pages/MyLearningPage';
import ProfilePage from '@/pages/ProfilePage';
import Login from '@/pages/auth/Login';
import Register from '@/pages/auth/Register';

// Apply theme on app start
function ThemeProvider({ children }: { children: React.ReactNode }) {
    const { theme } = useUIStore();

    React.useEffect(() => {
        const root = document.documentElement;

        if (theme === 'system') {
            const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
            root.classList.toggle('dark', prefersDark);
        } else {
            root.classList.toggle('dark', theme === 'dark');
        }
    }, [theme]);

    return <>{children}</>;
}

// Auth check on app start
function AuthInitializer({ children }: { children: React.ReactNode }) {
    const { checkAuth } = useAuthStore();

    React.useEffect(() => {
        checkAuth();
    }, [checkAuth]);

    return <>{children}</>;
}

function App() {
    return (
        <QueryClientProvider client={queryClient}>
            <ThemeProvider>
                <AuthInitializer>
                    <Router>
                        <Routes>
                            {/* Public routes */}
                            <Route path="/login" element={<Login />} />
                            <Route path="/register" element={<Register />} />

                            {/* Protected routes */}
                            <Route
                                path="/*"
                                element={
                                    <ProtectedRoute>
                                        <StudentLayout>
                                            <Routes>
                                                {/* Dashboard */}
                                                <Route path="/dashboard" element={<Dashboard />} />

                                                {/* Course routes */}
                                                <Route path="/courses" element={<CourseCatalog />} />
                                                <Route path="/courses/:courseId" element={<CourseDetailPage />} />

                                                {/* Learning routes */}
                                                <Route path="/my-learning" element={<MyLearningPage />} />
                                                <Route path="/profile" element={<ProfilePage />} />

                                                {/* Temporary placeholders for other routes */}
                                                <Route path="/progress" element={<div>Progress - Coming Soon</div>} />
                                                <Route path="/discussions" element={<div>Discussions - Coming Soon</div>} />
                                                <Route path="/settings" element={<div>Settings - Coming Soon</div>} />

                                                {/* Course learning routes */}
                                                <Route path="/courses/:courseId/learn" element={<div>Course Learning - Coming Soon</div>} />
                                                <Route path="/courses/:courseId/lessons/:lessonId" element={<div>Lesson View - Coming Soon</div>} />
                                                <Route path="/quizzes/:quizId" element={<div>Quiz - Coming Soon</div>} />
                                                <Route path="/assignments/:assignmentId" element={<div>Assignment - Coming Soon</div>} />

                                                {/* Default redirect */}
                                                <Route path="/" element={<Navigate to="/dashboard" replace />} />

                                                {/* 404 fallback */}
                                                <Route path="*" element={<div>Page not found</div>} />
                                            </Routes>
                                        </StudentLayout>
                                    </ProtectedRoute>
                                }
                            />
                        </Routes>
                    </Router>
                </AuthInitializer>
            </ThemeProvider>

            {/* Development tools */}
            {import.meta.env.DEV && (
                <ReactQueryDevtools initialIsOpen={false} />
            )}
        </QueryClientProvider>
    );
}

export default App;
