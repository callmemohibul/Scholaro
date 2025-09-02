import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import { Toast, MediaPlayerState } from '@/types';

interface UIState {
    sidebarOpen: boolean;
    theme: 'light' | 'dark' | 'system';
    toasts: Toast[];
    isLoading: boolean;
    mediaPlayer: MediaPlayerState;
}

interface UIActions {
    toggleSidebar: () => void;
    setSidebarOpen: (open: boolean) => void;
    setTheme: (theme: 'light' | 'dark' | 'system') => void;
    addToast: (toast: Omit<Toast, 'id'>) => void;
    removeToast: (id: string) => void;
    clearToasts: () => void;
    setLoading: (loading: boolean) => void;
    updateMediaPlayer: (updates: Partial<MediaPlayerState>) => void;
    resetMediaPlayer: () => void;
}

type UIStore = UIState & UIActions;

const initialMediaPlayerState: MediaPlayerState = {
    isPlaying: false,
    currentTime: 0,
    duration: 0,
    volume: 1,
    playbackRate: 1,
    quality: 'auto',
    isFullscreen: false,
    isLoading: false,
};

const initialState: UIState = {
    sidebarOpen: true,
    theme: 'system',
    toasts: [],
    isLoading: false,
    mediaPlayer: initialMediaPlayerState,
};

export const useUIStore = create<UIStore>()(
    persist(
        (set, get) => ({
            ...initialState,

            toggleSidebar: () => {
                set((state) => ({ sidebarOpen: !state.sidebarOpen }));
            },

            setSidebarOpen: (open: boolean) => {
                set({ sidebarOpen: open });
            },

            setTheme: (theme: 'light' | 'dark' | 'system') => {
                set({ theme });

                // Apply theme to document
                const root = document.documentElement;
                if (theme === 'system') {
                    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
                    root.classList.toggle('dark', prefersDark);
                } else {
                    root.classList.toggle('dark', theme === 'dark');
                }
            },

            addToast: (toast: Omit<Toast, 'id'>) => {
                const id = Math.random().toString(36).substr(2, 9);
                const newToast: Toast = { ...toast, id };

                set((state) => ({
                    toasts: [...state.toasts, newToast],
                }));

                // Auto-remove toast after duration
                const duration = toast.duration || 5000;
                if (duration > 0) {
                    setTimeout(() => {
                        get().removeToast(id);
                    }, duration);
                }
            },

            removeToast: (id: string) => {
                set((state) => ({
                    toasts: state.toasts.filter((toast) => toast.id !== id),
                }));
            },

            clearToasts: () => {
                set({ toasts: [] });
            },

            setLoading: (loading: boolean) => {
                set({ isLoading: loading });
            },

            updateMediaPlayer: (updates: Partial<MediaPlayerState>) => {
                set((state) => ({
                    mediaPlayer: { ...state.mediaPlayer, ...updates },
                }));
            },

            resetMediaPlayer: () => {
                set({ mediaPlayer: initialMediaPlayerState });
            },
        }),
        {
            name: 'ui-storage',
            storage: createJSONStorage(() => localStorage),
            partialize: (state) => ({
                sidebarOpen: state.sidebarOpen,
                theme: state.theme,
            }),
        }
    )
);

// Set up system theme change listener
if (typeof window !== 'undefined') {
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
    mediaQuery.addEventListener('change', (e) => {
        const { theme } = useUIStore.getState();
        if (theme === 'system') {
            document.documentElement.classList.toggle('dark', e.matches);
        }
    });
}
