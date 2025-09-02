export interface Quiz {
    id: string;
    lesson_id?: string;
    course_id?: string;
    title: string;
    description?: string;
    settings: QuizSettings;
    questions: Question[];
    created_at: string;
    updated_at: string;
}

export interface QuizSettings {
    time_limit_minutes?: number;
    attempts_allowed: number;
    shuffle_questions: boolean;
    shuffle_answers: boolean;
    show_results_immediately: boolean;
    passing_score_percent: number;
}

export interface Question {
    id: string;
    quiz_id: string;
    type: 'multiple_choice' | 'single_choice' | 'short_answer' | 'essay' | 'true_false';
    prompt: string;
    explanation?: string;
    points: number;
    position: number;
    options?: QuestionOption[];
    answer?: QuestionAnswer;
}

export interface QuestionOption {
    id: string;
    text: string;
    is_correct: boolean;
}

export interface QuestionAnswer {
    correct_options?: string[]; // For multiple/single choice
    correct_text?: string; // For short answer
    keywords?: string[]; // For essay/short answer
}

export interface Assignment {
    id: string;
    lesson_id?: string;
    course_id?: string;
    title: string;
    description_md: string;
    due_at?: string;
    max_points: number;
    instructions?: string;
    allowed_file_types?: string[];
    max_file_size_mb?: number;
    created_at: string;
    updated_at: string;
}

export interface Submission {
    id: string;
    assignment_id?: string;
    quiz_id?: string;
    user_id: string;
    answers_json?: QuizAnswers;
    file_attachments?: SubmissionFile[];
    grade_points?: number;
    feedback_md?: string;
    submitted_at: string;
    graded_at?: string;
    status: 'draft' | 'submitted' | 'graded' | 'returned';
}

export interface SubmissionFile {
    id: string;
    filename: string;
    storage_key: string;
    mime_type: string;
    size_bytes: number;
    url?: string; // Signed URL for download
}

export interface QuizAnswers {
    [questionId: string]: QuizAnswer;
}

export interface QuizAnswer {
    question_id: string;
    selected_options?: string[]; // For multiple/single choice
    text_answer?: string; // For short answer/essay
}

export interface Grade {
    id: string;
    user_id: string;
    course_id: string;
    item_type: 'quiz' | 'assignment';
    item_id: string;
    points: number;
    max_points: number;
    percentage: number;
    grader_id?: string;
    graded_at: string;
    feedback?: string;
}

export interface QuizAttempt {
    id: string;
    quiz_id: string;
    user_id: string;
    attempt_number: number;
    started_at: string;
    submitted_at?: string;
    time_remaining_sec?: number;
    status: 'in_progress' | 'submitted' | 'timed_out';
    answers: QuizAnswers;
    score?: QuizScore;
}

export interface QuizScore {
    total_points: number;
    earned_points: number;
    percentage: number;
    passed: boolean;
    question_results: QuestionResult[];
}

export interface QuestionResult {
    question_id: string;
    points_earned: number;
    points_possible: number;
    is_correct: boolean;
    feedback?: string;
}

// Request types
export interface QuizSubmissionRequest {
    quiz_id: string;
    attempt_id: string;
    answers: QuizAnswers;
}

export interface AssignmentSubmissionRequest {
    assignment_id: string;
    file_keys?: string[]; // Storage keys for uploaded files
    text_content?: string;
}
