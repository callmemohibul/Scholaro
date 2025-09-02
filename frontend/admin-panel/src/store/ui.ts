import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface UIState {
    theme: 'light' | 'dark' | 'system';
    sidebarCollapsed: boolean;
    notifications: Notification[];

    // Actions
    setTheme: (theme: 'light' | 'dark' | 'system') => void;
    toggleSidebar: () => void;
    setSidebarCollapsed: (collapsed: boolean) => void;
    addNotification: (notification: Omit<Notification, 'id' | 'timestamp'>) => void;
    removeNotification: (id: string) => void;
    clearNotifications: () => void;
}

interface Notification {
    id: string;
    type: 'success' | 'error' | 'warning' | 'info';
    title: string;
    message?: string;
    timestamp: number;
    autoHide?: boolean;
    duration?: number;
}

export const useUI = create<UIState>()(
    persist(
        (set, get) => ({
            theme: 'system',
            sidebarCollapsed: false,
            notifications: [],

            setTheme: (theme) => {
                set({ theme });

                // Apply theme to document
                const root = document.documentElement;
                if (theme === 'dark') {
                    root.classList.add('dark');
                } else if (theme === 'light') {
                    root.classList.remove('dark');
                } else {
                    // System theme
                    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
                    if (prefersDark) {
                        root.classList.add('dark');
                    } else {
                        root.classList.remove('dark');
                    }
                }
            },

            toggleSidebar: () => {
                set((state) => ({ sidebarCollapsed: !state.sidebarCollapsed }));
            },

            setSidebarCollapsed: (collapsed) => {
                set({ sidebarCollapsed: collapsed });
            },

            addNotification: (notification) => {
                const id = Date.now().toString() + Math.random().toString(36).substr(2, 9);
                const newNotification: Notification = {
                    ...notification,
                    id,
                    timestamp: Date.now(),
                    autoHide: notification.autoHide ?? true,
                    duration: notification.duration ?? 5000,
                };

                set((state) => ({
                    notifications: [...state.notifications, newNotification],
                }));

                // Auto-remove notification
                if (newNotification.autoHide) {
                    setTimeout(() => {
                        set((state) => ({
                            notifications: state.notifications.filter((n) => n.id !== id),
                        }));
                    }, newNotification.duration);
                }
            },

            removeNotification: (id) => {
                set((state) => ({
                    notifications: state.notifications.filter((n) => n.id !== id),
                }));
            },

            clearNotifications: () => {
                set({ notifications: [] });
            },
        }),
        {
            name: 'admin-ui-storage',
            partialize: (state) => ({
                theme: state.theme,
                sidebarCollapsed: state.sidebarCollapsed,
            }),
        }
    )
);

// Initialize theme on store creation
const { theme } = useUI.getState();
useUI.getState().setTheme(theme);
