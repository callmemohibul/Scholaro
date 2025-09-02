// Mock data for Scholaro Student Panel

const users = [
    {
        id: '1',
        email: 'student@example.com',
        password_hash: '$2a$10$XmVMCL9Ls1beDMg21hk1F.C7LptGyXECZFNEvobd/mnSdM7ttwOum', // password123
        display_name: 'Alex Johnson',
        first_name: 'Alex',
        last_name: 'Johnson',
        avatar_url: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face',
        bio: 'Passionate learner interested in web development and data science.',
        created_at: '2023-01-15T10:00:00Z',
        updated_at: '2024-01-15T10:00:00Z',
        email_verified: true,
        role: 'student',
        timezone: 'America/New_York',
        language: 'en',
        learning_streak: 7,
        total_learning_hours: 24.5,
        certificates_earned: 3
    },
    {
        id: '2',
        email: 'sarah.miller@example.com',
        password_hash: '$2a$10$XmVMCL9Ls1beDMg21hk1F.C7LptGyXECZFNEvobd/mnSdM7ttwOum', // password123
        display_name: 'Sarah Miller',
        first_name: 'Sarah',
        last_name: 'Miller',
        avatar_url: 'https://images.unsplash.com/photo-1494790108755-2616b612542b?w=150&h=150&fit=crop&crop=face',
        bio: 'UX designer learning to code.',
        created_at: '2023-02-20T14:30:00Z',
        updated_at: '2024-01-10T09:15:00Z',
        email_verified: true,
        role: 'student',
        timezone: 'Europe/London',
        language: 'en'
    }
];

const courses = [
    {
        id: '1',
        title: 'Complete React Development Course',
        slug: 'complete-react-development',
        description: 'Master React from basics to advanced concepts including hooks, context, and modern patterns.',
        short_description: 'Master React development with modern patterns and best practices.',
        thumbnail_url: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=400&h=250&fit=crop',
        video_preview_url: 'https://example.com/preview1.mp4',
        level: 'intermediate',
        duration_hours: 25.5,
        price: 79.99,
        rating: 4.8,
        rating_count: 1247,
        enrollment_count: 5834,
        instructor_id: 'inst_1',
        instructor_name: 'John Smith',
        instructor_avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face',
        created_at: '2023-06-01T09:00:00Z',
        updated_at: '2024-01-10T15:30:00Z',
        published_at: '2023-06-15T09:00:00Z',
        language: 'en',
        requirements: ['Basic JavaScript knowledge', 'HTML & CSS fundamentals'],
        learning_objectives: [
            'Build modern React applications',
            'Master React hooks and state management',
            'Implement routing with React Router',
            'Connect to APIs and handle data'
        ],
        tags: ['React', 'JavaScript', 'Frontend', 'Web Development'],
        category: 'Web Development',
        status: 'published',
        lesson_count: 68,
        quiz_count: 12,
        assignment_count: 8,
        certificate_eligible: true,
        has_community_access: true
    },
    {
        id: '2',
        title: 'TypeScript Fundamentals',
        slug: 'typescript-fundamentals',
        description: 'Learn TypeScript from scratch and understand how to write type-safe JavaScript applications.',
        short_description: 'Write type-safe JavaScript with TypeScript fundamentals.',
        thumbnail_url: 'https://images.unsplash.com/photo-1516116216624-53e697fedbea?w=400&h=250&fit=crop',
        video_preview_url: 'https://example.com/preview2.mp4',
        level: 'beginner',
        duration_hours: 18.0,
        price: 59.99,
        rating: 4.7,
        rating_count: 892,
        enrollment_count: 3421,
        instructor_id: 'inst_2',
        instructor_name: 'Emily Chen',
        instructor_avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face',
        created_at: '2023-07-15T10:00:00Z',
        updated_at: '2024-01-05T12:00:00Z',
        published_at: '2023-08-01T10:00:00Z',
        language: 'en',
        requirements: ['Basic JavaScript knowledge'],
        learning_objectives: [
            'Understand TypeScript type system',
            'Configure TypeScript projects',
            'Work with interfaces and types',
            'Migrate JavaScript to TypeScript'
        ],
        tags: ['TypeScript', 'JavaScript', 'Programming'],
        category: 'Programming Languages',
        status: 'published',
        lesson_count: 45,
        quiz_count: 8,
        assignment_count: 5,
        certificate_eligible: true,
        has_community_access: true
    },
    {
        id: '3',
        title: 'Python for Data Science',
        slug: 'python-data-science',
        description: 'Learn Python programming specifically for data analysis, visualization, and machine learning.',
        short_description: 'Master Python for data analysis and machine learning.',
        thumbnail_url: 'https://images.unsplash.com/photo-1526379095098-d400fd0bf935?w=400&h=250&fit=crop',
        video_preview_url: 'https://example.com/preview3.mp4',
        level: 'intermediate',
        duration_hours: 32.0,
        price: 99.99,
        rating: 4.9,
        rating_count: 2103,
        enrollment_count: 8765,
        instructor_id: 'inst_3',
        instructor_name: 'Dr. Michael Rodriguez',
        instructor_avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face',
        created_at: '2023-05-20T11:00:00Z',
        updated_at: '2024-01-12T14:20:00Z',
        published_at: '2023-06-05T11:00:00Z',
        language: 'en',
        requirements: ['Basic programming knowledge', 'High school mathematics'],
        learning_objectives: [
            'Master Python fundamentals',
            'Work with NumPy and Pandas',
            'Create data visualizations',
            'Build machine learning models'
        ],
        tags: ['Python', 'Data Science', 'Machine Learning', 'Analytics'],
        category: 'Data Science',
        status: 'published',
        lesson_count: 89,
        quiz_count: 15,
        assignment_count: 12,
        certificate_eligible: true,
        has_community_access: true
    },
    {
        id: '4',
        title: 'Node.js Backend Development',
        slug: 'nodejs-backend-development',
        description: 'Build scalable backend applications with Node.js, Express, and MongoDB.',
        short_description: 'Create robust backend APIs with Node.js and Express.',
        thumbnail_url: 'https://images.unsplash.com/photo-1627398242454-45a1465c2479?w=400&h=250&fit=crop',
        video_preview_url: 'https://example.com/preview4.mp4',
        level: 'intermediate',
        duration_hours: 28.5,
        price: 89.99,
        rating: 4.6,
        rating_count: 756,
        enrollment_count: 2987,
        instructor_id: 'inst_1',
        instructor_name: 'John Smith',
        instructor_avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face',
        created_at: '2023-08-10T13:00:00Z',
        updated_at: '2024-01-08T16:45:00Z',
        published_at: '2023-09-01T13:00:00Z',
        language: 'en',
        requirements: ['JavaScript fundamentals', 'Basic database knowledge'],
        learning_objectives: [
            'Build REST APIs with Express',
            'Work with MongoDB and Mongoose',
            'Implement authentication',
            'Deploy applications to cloud'
        ],
        tags: ['Node.js', 'Express', 'MongoDB', 'Backend', 'API'],
        category: 'Backend Development',
        status: 'published',
        lesson_count: 72,
        quiz_count: 10,
        assignment_count: 9,
        certificate_eligible: true,
        has_community_access: true
    },
    {
        id: '5',
        title: 'CSS Grid and Flexbox Mastery',
        slug: 'css-grid-flexbox-mastery',
        description: 'Master modern CSS layout techniques with Grid and Flexbox for responsive web design.',
        short_description: 'Create responsive layouts with CSS Grid and Flexbox.',
        thumbnail_url: 'https://images.unsplash.com/photo-1507721999472-8ed4421c4af2?w=400&h=250&fit=crop',
        video_preview_url: 'https://example.com/preview5.mp4',
        level: 'beginner',
        duration_hours: 12.0,
        price: 39.99,
        rating: 4.5,
        rating_count: 634,
        enrollment_count: 4521,
        instructor_id: 'inst_4',
        instructor_name: 'Lisa Thompson',
        instructor_avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612542b?w=100&h=100&fit=crop&crop=face',
        created_at: '2023-09-05T14:00:00Z',
        updated_at: '2024-01-03T11:30:00Z',
        published_at: '2023-09-20T14:00:00Z',
        language: 'en',
        requirements: ['Basic HTML knowledge', 'CSS fundamentals'],
        learning_objectives: [
            'Master CSS Grid layout',
            'Create flexible layouts with Flexbox',
            'Build responsive designs',
            'Optimize for mobile devices'
        ],
        tags: ['CSS', 'Grid', 'Flexbox', 'Responsive Design'],
        category: 'Web Design',
        status: 'published',
        lesson_count: 32,
        quiz_count: 6,
        assignment_count: 4,
        certificate_eligible: true,
        has_community_access: false
    },
    {
        id: '6',
        title: 'Vue.js Complete Guide',
        slug: 'vuejs-complete-guide',
        description: 'Learn Vue.js from basics to advanced topics including Vuex, Vue Router, and composition API.',
        short_description: 'Master Vue.js framework for modern web applications.',
        thumbnail_url: 'https://images.unsplash.com/photo-1581291518633-83b4ebd1d83e?w=400&h=250&fit=crop',
        video_preview_url: 'https://example.com/preview6.mp4',
        level: 'intermediate',
        duration_hours: 22.0,
        price: 74.99,
        rating: 4.7,
        rating_count: 923,
        enrollment_count: 3654,
        instructor_id: 'inst_5',
        instructor_name: 'David Park',
        instructor_avatar: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=100&h=100&fit=crop&crop=face',
        created_at: '2023-10-12T15:30:00Z',
        updated_at: '2024-01-15T13:15:00Z',
        published_at: '2023-11-01T15:30:00Z',
        language: 'en',
        requirements: ['JavaScript fundamentals', 'HTML & CSS basics'],
        learning_objectives: [
            'Build Vue.js applications',
            'Manage state with Vuex',
            'Implement routing',
            'Use composition API'
        ],
        tags: ['Vue.js', 'JavaScript', 'Frontend', 'SPA'],
        category: 'Web Development',
        status: 'published',
        lesson_count: 58,
        quiz_count: 9,
        assignment_count: 7,
        certificate_eligible: true,
        has_community_access: true
    }
];

const enrollments = [
    {
        id: 'enr_1',
        user_id: '1',
        course_id: '1',
        enrolled_at: '2023-12-01T10:00:00Z',
        status: 'active',
        progress_percent: 75,
        last_accessed_at: '2024-01-15T14:30:00Z',
        completion_date: null,
        certificate_url: null,
        current_lesson_id: 'lesson_45',
        watch_time_minutes: 890,
        quiz_scores: [
            { quiz_id: 'quiz_1', score: 85, completed_at: '2023-12-05T16:20:00Z' },
            { quiz_id: 'quiz_2', score: 92, completed_at: '2023-12-08T11:45:00Z' },
            { quiz_id: 'quiz_3', score: 78, completed_at: '2023-12-12T13:30:00Z' }
        ]
    },
    {
        id: 'enr_2',
        user_id: '1',
        course_id: '2',
        enrolled_at: '2023-11-15T09:30:00Z',
        status: 'active',
        progress_percent: 45,
        last_accessed_at: '2024-01-14T16:15:00Z',
        completion_date: null,
        certificate_url: null,
        current_lesson_id: 'lesson_23',
        watch_time_minutes: 520,
        quiz_scores: [
            { quiz_id: 'quiz_1', score: 88, completed_at: '2023-11-20T14:10:00Z' },
            { quiz_id: 'quiz_2', score: 91, completed_at: '2023-11-25T10:25:00Z' }
        ]
    },
    {
        id: 'enr_3',
        user_id: '1',
        course_id: '5',
        enrolled_at: '2023-10-10T08:00:00Z',
        status: 'completed',
        progress_percent: 100,
        last_accessed_at: '2023-11-05T12:00:00Z',
        completion_date: '2023-11-05T12:00:00Z',
        certificate_url: 'https://example.com/certificates/cert_001.pdf',
        current_lesson_id: null,
        watch_time_minutes: 720,
        quiz_scores: [
            { quiz_id: 'quiz_1', score: 95, completed_at: '2023-10-15T13:20:00Z' },
            { quiz_id: 'quiz_2', score: 87, completed_at: '2023-10-22T11:45:00Z' },
            { quiz_id: 'quiz_3', score: 93, completed_at: '2023-10-28T15:30:00Z' }
        ]
    }
];

const lessons = [
    {
        id: 'lesson_1',
        course_id: '1',
        title: 'Introduction to React',
        slug: 'introduction-to-react',
        description: 'Get started with React basics and understand the component-based architecture.',
        content_type: 'video',
        video_url: 'https://example.com/videos/lesson1.mp4',
        video_duration: 1200, // seconds
        order_index: 1,
        is_free: true,
        created_at: '2023-06-01T09:00:00Z',
        updated_at: '2023-06-01T09:00:00Z'
    },
    {
        id: 'lesson_2',
        course_id: '1',
        title: 'JSX and Components',
        slug: 'jsx-and-components',
        description: 'Learn JSX syntax and how to create your first React components.',
        content_type: 'video',
        video_url: 'https://example.com/videos/lesson2.mp4',
        video_duration: 1500,
        order_index: 2,
        is_free: false,
        created_at: '2023-06-01T09:00:00Z',
        updated_at: '2023-06-01T09:00:00Z'
    },
    {
        id: 'lesson_45',
        course_id: '1',
        title: 'React Hooks Deep Dive',
        slug: 'react-hooks-deep-dive',
        description: 'Master useState, useEffect, and custom hooks.',
        content_type: 'video',
        video_url: 'https://example.com/videos/lesson45.mp4',
        video_duration: 1800,
        order_index: 45,
        is_free: false,
        created_at: '2023-06-01T09:00:00Z',
        updated_at: '2023-06-01T09:00:00Z'
    }
];

const quizzes = [
    {
        id: 'quiz_1',
        course_id: '1',
        lesson_id: 'lesson_1',
        title: 'React Basics Quiz',
        description: 'Test your understanding of React fundamentals.',
        time_limit_minutes: 15,
        passing_score: 70,
        order_index: 1,
        questions: [
            {
                id: 'q1',
                type: 'multiple_choice',
                question: 'What is React?',
                options: [
                    'A JavaScript library for building user interfaces',
                    'A database management system',
                    'A CSS framework',
                    'A web server'
                ],
                correct_answer: 0,
                explanation: 'React is a JavaScript library developed by Facebook for building user interfaces, particularly web applications.'
            },
            {
                id: 'q2',
                type: 'multiple_choice',
                question: 'What is JSX?',
                options: [
                    'A programming language',
                    'A syntax extension for JavaScript',
                    'A database query language',
                    'A CSS preprocessor'
                ],
                correct_answer: 1,
                explanation: 'JSX is a syntax extension for JavaScript that allows you to write HTML-like code in your JavaScript files.'
            }
        ],
        created_at: '2023-06-01T09:00:00Z',
        updated_at: '2023-06-01T09:00:00Z'
    }
];

const assignments = [
    {
        id: 'assign_1',
        course_id: '1',
        title: 'Build a Todo App',
        description: 'Create a fully functional todo application using React hooks and local storage.',
        instructions: `
## Assignment: Todo App

Create a todo application with the following features:

1. **Add new todos** - Users can add new todo items
2. **Mark as complete** - Users can mark todos as completed
3. **Delete todos** - Users can remove todo items
4. **Filter todos** - Show all, active, or completed todos
5. **Persist data** - Use localStorage to save todos

### Requirements:
- Use functional components with hooks
- Implement proper state management
- Add basic styling (CSS or styled-components)
- Make it responsive for mobile devices

### Submission:
Upload your code as a ZIP file or provide a GitHub repository link.
    `,
        due_date: '2024-02-01T23:59:59Z',
        max_score: 100,
        submission_format: 'file_upload',
        created_at: '2023-06-01T09:00:00Z',
        updated_at: '2023-06-01T09:00:00Z'
    }
];

const discussions = [
    {
        id: 'disc_1',
        course_id: '1',
        user_id: '1',
        title: 'Best practices for React state management',
        content: 'What are some best practices when it comes to managing state in React applications? I\'m working on a medium-sized project and wondering about the best approach.',
        created_at: '2024-01-10T14:30:00Z',
        updated_at: '2024-01-10T14:30:00Z',
        reply_count: 3,
        like_count: 5,
        is_pinned: false,
        tags: ['state-management', 'react', 'best-practices']
    },
    {
        id: 'disc_2',
        course_id: '1',
        user_id: '2',
        title: 'Help with useEffect dependencies',
        content: 'I\'m having trouble understanding when to include variables in the useEffect dependency array. Can someone explain this with examples?',
        created_at: '2024-01-12T09:15:00Z',
        updated_at: '2024-01-12T09:15:00Z',
        reply_count: 7,
        like_count: 12,
        is_pinned: true,
        tags: ['useeffect', 'hooks', 'help']
    }
];

const certificates = [
    {
        id: 'cert_1',
        user_id: '1',
        course_id: '5',
        certificate_url: 'https://example.com/certificates/cert_001.pdf',
        issued_at: '2023-11-05T12:00:00Z',
        verification_code: 'CERT-001-ABC123'
    }
];

const learningGoals = [
    {
        id: 'goal_1',
        user_id: '1',
        title: 'Complete React course',
        description: 'Finish the Complete React Development Course and build a portfolio project',
        target_date: '2024-02-15T00:00:00Z',
        progress_percent: 75,
        course_ids: ['1'],
        created_at: '2023-12-01T10:00:00Z',
        updated_at: '2024-01-15T14:30:00Z'
    },
    {
        id: 'goal_2',
        user_id: '1',
        title: 'Learn TypeScript',
        description: 'Master TypeScript fundamentals and apply them to React projects',
        target_date: '2024-03-01T00:00:00Z',
        progress_percent: 45,
        course_ids: ['2'],
        created_at: '2023-11-15T09:30:00Z',
        updated_at: '2024-01-14T16:15:00Z'
    },
    {
        id: 'goal_3',
        user_id: '1',
        title: 'Build portfolio project',
        description: 'Create a full-stack web application for my portfolio',
        target_date: '2024-04-01T00:00:00Z',
        progress_percent: 20,
        course_ids: ['1', '2', '4'],
        created_at: '2024-01-01T08:00:00Z',
        updated_at: '2024-01-10T12:00:00Z'
    }
];

module.exports = {
    users,
    courses,
    enrollments,
    lessons,
    quizzes,
    assignments,
    discussions,
    certificates,
    learningGoals
};
