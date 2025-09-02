import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { User } from '@/types';
import { authApi } from '@/lib/api';
import { setTokens, clearTokens, getToken } from '@/lib/api/client';

interface AuthState {
    user: User | null;
    isAuthenticated: boolean;
    isLoading: boolean;
    error: string | null;

    // Actions
    login: (email: string, password: string, remember?: boolean) => Promise<void>;
    verifyTwoFactor: (token: string, code: string) => Promise<void>;
    logout: () => Promise<void>;
    getCurrentUser: () => Promise<void>;
    clearError: () => void;
    setUser: (user: User) => void;
    validateAuth: () => boolean;
}

export const useAuth = create<AuthState>()(
    persist(
        (set, get) => ({
            user: null,
            isAuthenticated: false,
            isLoading: false,
            error: null,

            login: async (email: string, password: string, remember = false) => {
                set({ isLoading: true, error: null });
                console.log('Login attempt for:', email);

                try {
                    const response = await authApi.login({ email, password, remember });
                    console.log('Login response received:', !!response.access_token);

                    // Check if 2FA is required
                    if (response.access_token && response.user) {
                        console.log('Setting tokens and user data');
                        setTokens(response.access_token, response.refresh_token);
                        set({
                            user: response.user,
                            isAuthenticated: true,
                            isLoading: false
                        });
                        console.log('Login successful, user authenticated');
                    } else {
                        // 2FA required, don't set tokens yet
                        console.log('2FA required');
                        set({
                            isLoading: false,
                            error: '2FA verification required'
                        });
                    }
                } catch (error) {
                    console.error('Login error:', error);
                    set({
                        error: error instanceof Error ? error.message : 'Login failed',
                        isLoading: false
                    });
                    throw error;
                }
            },

            verifyTwoFactor: async (token: string, code: string) => {
                set({ isLoading: true, error: null });

                try {
                    const response = await authApi.verifyTwoFactor({ token, code });
                    setTokens(response.access_token, response.refresh_token);
                    set({
                        user: response.user,
                        isAuthenticated: true,
                        isLoading: false
                    });
                } catch (error) {
                    set({
                        error: error instanceof Error ? error.message : '2FA verification failed',
                        isLoading: false
                    });
                    throw error;
                }
            },

            logout: async () => {
                set({ isLoading: true });

                try {
                    await authApi.logout();
                } catch (error) {
                    console.error('Logout API error:', error);
                } finally {
                    clearTokens();
                    set({
                        user: null,
                        isAuthenticated: false,
                        isLoading: false,
                        error: null
                    });
                }
            },

            getCurrentUser: async () => {
                set({ isLoading: true, error: null });

                try {
                    const user = await authApi.getCurrentUser();
                    set({
                        user,
                        isAuthenticated: true,
                        isLoading: false
                    });
                } catch (error) {
                    clearTokens();
                    set({
                        user: null,
                        isAuthenticated: false,
                        isLoading: false,
                        error: error instanceof Error ? error.message : 'Failed to get user'
                    });
                    throw error;
                }
            },

            clearError: () => {
                set({ error: null });
            },

            setUser: (user: User) => {
                set({ user, isAuthenticated: true });
            },

            validateAuth: () => {
                const token = getToken();
                console.log('Validating auth, token exists:', !!token);
                if (!token) {
                    console.log('No token found, clearing auth state');
                    set({
                        user: null,
                        isAuthenticated: false,
                        isLoading: false
                    });
                    return false;
                }
                console.log('Token found, auth is valid');
                return true;
            },
        }),
        {
            name: 'admin-auth-storage',
            partialize: (state) => ({
                user: state.user,
                isAuthenticated: state.isAuthenticated
            }),
            onRehydrateStorage: () => (state) => {
                // Check if we have valid tokens when rehydrating
                if (state && state.isAuthenticated && !getToken()) {
                    // No valid token, clear auth state
                    state.user = null;
                    state.isAuthenticated = false;
                }
            },
        }
    )
);
