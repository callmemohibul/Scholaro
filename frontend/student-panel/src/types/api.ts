import { User } from './user';

// Base API response types
export interface ApiResponse<T> {
    data: T;
    message?: string;
    success: boolean;
}

export interface PaginatedResponse<T> {
    data: T[];
    pagination: {
        after?: string | null;
        has_more: boolean;
        limit: number;
        total?: number;
    };
}

export interface ApiError {
    type: string;
    title: string;
    status: number;
    detail: string;
    instance?: string;
}

// Authentication types
export interface LoginRequest {
    email: string;
    password: string;
}

export interface LoginResponse {
    access_token: string;
    refresh_token: string;
    token_type: string;
    expires_in: number;
    user: User;
}

export interface RefreshRequest {
    refresh_token: string;
}

export interface RegisterRequest {
    email: string;
    password: string;
    display_name: string;
    org_id?: string;
}

// Cursor pagination query parameters
export interface CursorPaginationParams {
    after?: string;
    limit?: number;
}

// Search and filter parameters
export interface CourseSearchParams extends CursorPaginationParams {
    search?: string;
    level?: string;
    tags?: string[];
    category?: string;
}

export interface LessonListParams extends CursorPaginationParams {
    module_id?: string;
}

export interface DiscussionPostsParams extends CursorPaginationParams {
    discussion_id: string;
}
