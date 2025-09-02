export interface User {
    id: string;
    email: string;
    firstName: string;
    lastName: string;
    role: UserRole;
    avatar?: string;
    isActive: boolean;
    lastLogin?: string;
    createdAt: string;
    updatedAt: string;
    profile?: UserProfile;
}

export interface UserProfile {
    bio?: string;
    phone?: string;
    address?: string;
    organization?: string;
    department?: string;
    title?: string;
}

export enum UserRole {
    SUPER_ADMIN = 'super_admin',
    ADMIN = 'admin',
    INSTRUCTOR = 'instructor',
    STUDENT = 'student',
    GUEST = 'guest'
}

export interface Course {
    id: string;
    title: string;
    description: string;
    thumbnail?: string;
    status: CourseStatus;
    difficulty: CourseDifficulty;
    category: string;
    tags: string[];
    instructorId: string;
    instructor: User;
    enrollmentCount: number;
    maxEnrollments?: number;
    duration: number; // in minutes
    price?: number;
    currency?: string;
    isPublished: boolean;
    publishedAt?: string;
    createdAt: string;
    updatedAt: string;
    modules: CourseModule[];
}

export enum CourseStatus {
    DRAFT = 'draft',
    PUBLISHED = 'published',
    ARCHIVED = 'archived'
}

export enum CourseDifficulty {
    BEGINNER = 'beginner',
    INTERMEDIATE = 'intermediate',
    ADVANCED = 'advanced'
}

export interface CourseModule {
    id: string;
    courseId: string;
    title: string;
    description?: string;
    order: number;
    duration: number;
    isRequired: boolean;
    lessons: Lesson[];
    createdAt: string;
    updatedAt: string;
}

export interface Lesson {
    id: string;
    moduleId: string;
    title: string;
    description?: string;
    content: LessonContent;
    order: number;
    duration: number;
    isRequired: boolean;
    createdAt: string;
    updatedAt: string;
}

export interface LessonContent {
    type: ContentType;
    data: any;
    resources?: Resource[];
}

export enum ContentType {
    VIDEO = 'video',
    TEXT = 'text',
    QUIZ = 'quiz',
    ASSIGNMENT = 'assignment',
    DISCUSSION = 'discussion'
}

export interface Resource {
    id: string;
    name: string;
    type: ResourceType;
    url: string;
    size?: number;
    mimeType?: string;
}

export enum ResourceType {
    PDF = 'pdf',
    VIDEO = 'video',
    AUDIO = 'audio',
    IMAGE = 'image',
    DOCUMENT = 'document',
    LINK = 'link'
}

export interface Assessment {
    id: string;
    title: string;
    description?: string;
    type: AssessmentType;
    courseId?: string;
    moduleId?: string;
    lessonId?: string;
    questions: Question[];
    timeLimit?: number;
    attempts: number;
    passingScore: number;
    isPublished: boolean;
    createdAt: string;
    updatedAt: string;
}

export enum AssessmentType {
    QUIZ = 'quiz',
    EXAM = 'exam',
    ASSIGNMENT = 'assignment'
}

export interface Question {
    id: string;
    assessmentId: string;
    type: QuestionType;
    question: string;
    options?: QuestionOption[];
    correctAnswer: string | string[];
    points: number;
    explanation?: string;
    order: number;
}

export enum QuestionType {
    MULTIPLE_CHOICE = 'multiple_choice',
    TRUE_FALSE = 'true_false',
    SHORT_ANSWER = 'short_answer',
    ESSAY = 'essay'
}

export interface QuestionOption {
    id: string;
    text: string;
    isCorrect: boolean;
}

export interface Enrollment {
    id: string;
    userId: string;
    courseId: string;
    user: User;
    course: Course;
    status: EnrollmentStatus;
    progress: number;
    completedLessons: string[];
    lastAccessedAt?: string;
    enrolledAt: string;
    completedAt?: string;
}

export enum EnrollmentStatus {
    ACTIVE = 'active',
    COMPLETED = 'completed',
    DROPPED = 'dropped',
    SUSPENDED = 'suspended'
}

export interface Organization {
    id: string;
    name: string;
    domain: string;
    logo?: string;
    settings: OrganizationSettings;
    createdAt: string;
    updatedAt: string;
}

export interface OrganizationSettings {
    allowSelfRegistration: boolean;
    defaultUserRole: UserRole;
    requireEmailVerification: boolean;
    enableTwoFactor: boolean;
    sessionTimeout: number;
    features: FeatureFlags;
}

export interface FeatureFlags {
    analytics: boolean;
    assessments: boolean;
    discussions: boolean;
    certificates: boolean;
    integrations: boolean;
}

export interface AuditLog {
    id: string;
    userId: string;
    user: User;
    action: string;
    resource: string;
    resourceId: string;
    details?: Record<string, any>;
    ipAddress: string;
    userAgent: string;
    timestamp: string;
}

export interface ApiResponse<T> {
    data: T;
    message?: string;
    success: boolean;
}

export interface PaginatedResponse<T> {
    data: T[];
    pagination: {
        page: number;
        limit: number;
        total: number;
        totalPages: number;
        hasNext: boolean;
        hasPrev: boolean;
    };
}

export interface CursorPaginatedResponse<T> {
    data: T[];
    pagination: {
        hasNext: boolean;
        hasPrev: boolean;
        nextCursor?: string;
        prevCursor?: string;
        limit: number;
        total?: number;
    };
}

export interface DashboardMetrics {
    totalUsers: number;
    activeUsers: number;
    totalCourses: number;
    publishedCourses: number;
    totalEnrollments: number;
    completedCourses: number;
    revenue: number;
    avgCourseCompletion: number;
}

export interface ChartData {
    name: string;
    value: number;
    date?: string;
}

export interface SystemHealth {
    status: 'healthy' | 'warning' | 'critical';
    uptime: number;
    memoryUsage: number;
    cpuUsage: number;
    diskUsage: number;
    dbConnections: number;
    responseTime: number;
    lastCheck: string;
}

export interface NotificationSettings {
    email: boolean;
    push: boolean;
    sms: boolean;
    categories: {
        courseUpdates: boolean;
        systemAlerts: boolean;
        userActivity: boolean;
        marketing: boolean;
    };
}
