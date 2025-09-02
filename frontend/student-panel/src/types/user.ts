export interface User {
    id: string;
    email: string;
    display_name: string;
    first_name?: string;
    last_name?: string;
    bio?: string;
    timezone?: string;
    role?: string; // For backward compatibility
    learning_streak?: number;
    avatar_url?: string;
    status: 'active' | 'inactive' | 'suspended';
    created_at: string;
    org_id?: string;
    roles: Role[];
}

export interface Role {
    id: string;
    key: string;
    name: string;
    permissions: Permission[];
}

export interface Permission {
    id: string;
    key: string;
    description: string;
}

export interface UserProfile {
    id: string;
    email: string;
    display_name: string;
    avatar_url?: string;
    bio?: string;
    timezone?: string;
    language?: string;
    notification_preferences: NotificationPreferences;
}

export interface NotificationPreferences {
    email_course_updates: boolean;
    email_assignments: boolean;
    email_discussions: boolean;
    push_course_updates: boolean;
    push_assignments: boolean;
    push_discussions: boolean;
}

export interface UpdateProfileRequest {
    display_name?: string;
    bio?: string;
    timezone?: string;
    language?: string;
    notification_preferences?: Partial<NotificationPreferences>;
}
