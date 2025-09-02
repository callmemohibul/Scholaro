export interface Course {
    id: string;
    title: string;
    slug: string;
    summary: string;
    description?: string;
    level: 'beginner' | 'intermediate' | 'advanced';
    language: string;
    visibility: 'private' | 'org' | 'public';
    thumbnail_url?: string;
    published_at?: string;
    created_at: string;
    updated_at: string;
    owner_id: string;
    owner: {
        id: string;
        display_name: string;
        avatar_url?: string;
    };
    tags: string[];
    modules: CourseModule[];
    enrollment?: Enrollment;
    stats: CourseStats;
}

export interface CourseModule {
    id: string;
    course_id: string;
    title: string;
    description?: string;
    position: number;
    lessons: Lesson[];
}

export interface Lesson {
    id: string;
    module_id: string;
    title: string;
    content_md?: string;
    duration_sec?: number;
    position: number;
    is_preview: boolean;
    lesson_type: 'video' | 'text' | 'quiz' | 'assignment';
    assets: LessonAsset[];
    progress?: LessonProgress;
}

export interface LessonAsset {
    id: string;
    lesson_id: string;
    kind: 'video' | 'audio' | 'document' | 'image' | 'other';
    storage_key: string;
    mime_type: string;
    size_bytes: number;
    duration_sec?: number;
    url?: string; // Signed URL for access
}

export interface Enrollment {
    id: string;
    course_id: string;
    user_id: string;
    status: 'active' | 'pending' | 'completed' | 'dropped';
    enrolled_at: string;
    expires_at?: string;
    progress_percent: number;
    last_accessed_at: string;
    completion_date?: string | null;
    certificate_url?: string | null;
    current_lesson_id?: string;
    watch_time_minutes?: number;
    quiz_scores?: EnrollmentQuizScore[];
    // Include course data when enrolled
    course?: CourseDetails;
}

export interface EnrollmentQuizScore {
    quiz_id: string;
    score: number;
    completed_at: string;
}

// Extended course interface with additional details from API
export interface CourseDetails extends Omit<Course, 'modules' | 'enrollment' | 'stats'> {
    short_description?: string;
    video_preview_url?: string;
    duration_hours: number;
    price: number;
    rating?: number;
    rating_count?: number;
    enrollment_count: number;
    instructor_id: string;
    instructor_name: string;
    instructor_avatar?: string;
    published_at?: string;
    requirements?: string[];
    learning_objectives?: string[];
    category: string;
    status: string;
    lesson_count: number;
    quiz_count?: number;
    assignment_count?: number;
    certificate_eligible?: boolean;
    has_community_access?: boolean;
}

export interface CourseStats {
    total_students: number;
    total_lessons: number;
    total_duration_minutes: number;
    average_rating?: number;
    total_ratings: number;
}

export interface LessonProgress {
    id: string;
    user_id: string;
    lesson_id: string;
    percent: number;
    completed: boolean;
    last_viewed_at: string;
    bookmarks: LessonBookmark[];
    notes: LessonNote[];
}

export interface LessonBookmark {
    id: string;
    lesson_id: string;
    user_id: string;
    timestamp_sec: number;
    title?: string;
    created_at: string;
}

export interface LessonNote {
    id: string;
    lesson_id: string;
    user_id: string;
    timestamp_sec?: number;
    content: string;
    created_at: string;
    updated_at: string;
}

export interface CourseProgress {
    course_id: string;
    user_id: string;
    progress_percent: number;
    completed_lessons: number;
    total_lessons: number;
    last_accessed_at: string;
    estimated_completion_date?: string;
    certificate_issued: boolean;
}

// Request types
export interface CreateCourseRequest {
    title: string;
    summary: string;
    description?: string;
    level: 'beginner' | 'intermediate' | 'advanced';
    language: string;
    visibility: 'private' | 'org' | 'public';
    tags: string[];
}

export interface EnrollmentRequest {
    course_id: string;
}

export interface ProgressUpdateRequest {
    lesson_id: string;
    percent: number;
    timestamp_sec?: number;
}
