import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import { User, LoginRequest, RegisterRequest } from '@/types';
import { authApi, apiClient } from '@/lib/api';

interface AuthState {
    user: User | null;
    accessToken: string | null;
    refreshToken: string | null;
    isAuthenticated: boolean;
    isLoading: boolean;
    error: string | null;
}

interface AuthActions {
    login: (credentials: LoginRequest) => Promise<void>;
    register: (userData: RegisterRequest) => Promise<void>;
    logout: () => Promise<void>;
    refreshAuth: () => Promise<void>;
    clearError: () => void;
    setUser: (user: User) => void;
    setTokens: (accessToken: string, refreshToken: string) => void;
    checkAuth: () => Promise<void>;
}

type AuthStore = AuthState & AuthActions;

const initialState: AuthState = {
    user: null,
    accessToken: null,
    refreshToken: null,
    isAuthenticated: false,
    isLoading: false,
    error: null,
};

export const useAuthStore = create<AuthStore>()(
    persist(
        (set, get) => ({
            ...initialState,

            login: async (credentials: LoginRequest) => {
                set({ isLoading: true, error: null });
                try {
                    const response = await authApi.login(credentials);
                    const { access_token, refresh_token, user } = response;

                    // Set tokens in API client
                    apiClient.setTokens(access_token, refresh_token);

                    set({
                        user,
                        accessToken: access_token,
                        refreshToken: refresh_token,
                        isAuthenticated: true,
                        isLoading: false,
                        error: null,
                    });
                } catch (error: any) {
                    set({
                        isLoading: false,
                        error: error.detail || 'Login failed',
                    });
                    throw error;
                }
            },

            register: async (userData: RegisterRequest) => {
                set({ isLoading: true, error: null });
                try {
                    const response = await authApi.register(userData);
                    const { access_token, refresh_token, user } = response;

                    // Set tokens in API client
                    apiClient.setTokens(access_token, refresh_token);

                    set({
                        user,
                        accessToken: access_token,
                        refreshToken: refresh_token,
                        isAuthenticated: true,
                        isLoading: false,
                        error: null,
                    });
                } catch (error: any) {
                    set({
                        isLoading: false,
                        error: error.detail || 'Registration failed',
                    });
                    throw error;
                }
            },

            logout: async () => {
                set({ isLoading: true });
                try {
                    await authApi.logout();
                } catch (error) {
                    // Ignore logout errors - clear local state anyway
                    console.warn('Logout error:', error);
                } finally {
                    // Clear tokens from API client
                    apiClient.clearTokens();

                    set({
                        ...initialState,
                        isLoading: false,
                    });
                }
            },

            refreshAuth: async () => {
                const { refreshToken } = get();
                if (!refreshToken) {
                    throw new Error('No refresh token available');
                }

                try {
                    const response = await authApi.refresh();
                    const { access_token, refresh_token, user } = response;

                    // Set new tokens in API client
                    apiClient.setTokens(access_token, refresh_token);

                    set({
                        user,
                        accessToken: access_token,
                        refreshToken: refresh_token,
                        isAuthenticated: true,
                        error: null,
                    });
                } catch (error: any) {
                    // Refresh failed - clear auth state
                    apiClient.clearTokens();
                    set({
                        ...initialState,
                        error: 'Session expired. Please login again.',
                    });
                    throw error;
                }
            },

            checkAuth: async () => {
                const { accessToken, refreshToken } = get();

                if (!accessToken || !refreshToken) {
                    set({ isAuthenticated: false });
                    return;
                }

                set({ isLoading: true });
                try {
                    // Set tokens in API client
                    apiClient.setTokens(accessToken, refreshToken);

                    // Try to get current user to verify token is valid
                    const user = await authApi.getCurrentUser();
                    set({
                        user,
                        isAuthenticated: true,
                        isLoading: false,
                        error: null,
                    });
                } catch (error: any) {
                    // Token is invalid, try to refresh
                    try {
                        await get().refreshAuth();
                    } catch (refreshError) {
                        // Refresh also failed - clear auth state
                        set({
                            ...initialState,
                            isLoading: false,
                        });
                    }
                }
            },

            setUser: (user: User) => {
                set({ user });
            },

            setTokens: (accessToken: string, refreshToken: string) => {
                apiClient.setTokens(accessToken, refreshToken);
                set({
                    accessToken,
                    refreshToken,
                    isAuthenticated: true,
                });
            },

            clearError: () => {
                set({ error: null });
            },
        }),
        {
            name: 'auth-storage',
            storage: createJSONStorage(() => localStorage),
            partialize: (state) => ({
                user: state.user,
                accessToken: state.accessToken,
                refreshToken: state.refreshToken,
                isAuthenticated: state.isAuthenticated,
            }),
        }
    )
);

// Set up API client callbacks
apiClient.setTokenRefreshCallback(({ access_token, refresh_token }) => {
    useAuthStore.getState().setTokens(access_token, refresh_token);
});

apiClient.setUnauthorizedCallback(() => {
    useAuthStore.getState().logout();
});
