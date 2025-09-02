export interface Discussion {
    id: string;
    scope_type: 'course' | 'lesson' | 'global';
    scope_id: string; // Course ID, Lesson ID, etc.
    title: string;
    description?: string;
    created_at: string;
    updated_at: string;
    stats: DiscussionStats;
}

export interface DiscussionStats {
    total_posts: number;
    total_participants: number;
    last_post_at?: string;
}

export interface Post {
    id: string;
    discussion_id: string;
    user_id: string;
    user: {
        id: string;
        display_name: string;
        avatar_url?: string;
        role?: string;
    };
    body_md: string;
    parent_post_id?: string;
    created_at: string;
    updated_at: string;
    edited: boolean;
    reactions: PostReaction[];
    replies_count: number;
    replies?: Post[]; // Nested replies
}

export interface PostReaction {
    id: string;
    post_id: string;
    user_id: string;
    reaction_type: 'like' | 'helpful' | 'disagree' | 'heart' | 'laugh';
    created_at: string;
}

export interface PostThread {
    post: Post;
    replies: Post[];
    total_replies: number;
    has_more_replies: boolean;
}

// Request types
export interface CreatePostRequest {
    discussion_id: string;
    body_md: string;
    parent_post_id?: string;
}

export interface UpdatePostRequest {
    body_md: string;
}

export interface CreateReactionRequest {
    post_id: string;
    reaction_type: 'like' | 'helpful' | 'disagree' | 'heart' | 'laugh';
}

export interface CreateDiscussionRequest {
    scope_type: 'course' | 'lesson';
    scope_id: string;
    title: string;
    description?: string;
}
