// Re-export all types for easy importing
export * from './api';
export * from './user';
export * from './course';
export * from './assessment';
export * from './discussion';

// Common utility types
export interface SelectOption {
    value: string;
    label: string;
    disabled?: boolean;
}

export interface NavigationItem {
    label: string;
    href: string;
    icon?: React.ComponentType<{ className?: string }>;
    active?: boolean;
    badge?: string | number;
}

export interface BreadcrumbItem {
    label: string;
    href?: string;
}

export interface Toast {
    id: string;
    title: string;
    description?: string;
    type: 'success' | 'error' | 'warning' | 'info';
    duration?: number;
}

export interface MediaPlayerState {
    isPlaying: boolean;
    currentTime: number;
    duration: number;
    volume: number;
    playbackRate: number;
    quality?: string;
    isFullscreen: boolean;
    isLoading: boolean;
}

export interface Theme {
    mode: 'light' | 'dark' | 'system';
}

export interface UIState {
    sidebarOpen: boolean;
    theme: Theme;
    toasts: Toast[];
}
