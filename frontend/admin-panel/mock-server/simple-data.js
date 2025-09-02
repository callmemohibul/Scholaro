const { v4: uuidv4 } = require('uuid');

// Simple mock data without faker dependency
const generateUsers = (count = 20) => {
    const roles = ['super_admin', 'admin', 'instructor', 'student', 'guest'];
    const users = [];

    // Add test admin user first
    users.push({
        id: 'admin-test-id',
        email: 'admin@scholaro.com',
        firstName: 'Admin',
        lastName: 'User',
        role: 'super_admin',
        avatar: 'https://ui-avatars.com/api/?name=Admin+User&background=3b82f6&color=ffffff',
        isActive: true,
        lastLogin: new Date().toISOString(),
        createdAt: '2023-01-01T00:00:00Z',
        updatedAt: new Date().toISOString(),
        profile: {
            bio: 'System Administrator',
            phone: '+1-555-0123',
            address: '123 Admin Street, Tech City, TC 12345',
            organization: 'Scholaro',
            department: 'IT',
            title: 'System Administrator'
        }
    });

    // Generate additional test users
    for (let i = 1; i < count; i++) {
        const firstName = `User${i}`;
        const lastName = `Test`;
        const email = `user${i}@test.com`;

        users.push({
            id: uuidv4(),
            email,
            firstName,
            lastName,
            role: roles[i % roles.length],
            avatar: `https://ui-avatars.com/api/?name=${firstName}+${lastName}&background=random`,
            isActive: i % 4 !== 0, // 75% active
            lastLogin: i % 3 === 0 ? new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000).toISOString() : null,
            createdAt: new Date(Date.now() - Math.random() * 365 * 24 * 60 * 60 * 1000).toISOString(),
            updatedAt: new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000).toISOString(),
            profile: {
                bio: `Bio for ${firstName} ${lastName}`,
                phone: `+1-555-${String(i).padStart(4, '0')}`,
                address: `${i} Test Street, City, ST 12345`,
                organization: 'Test Company',
                department: 'Department ' + (i % 5),
                title: 'Job Title ' + (i % 3)
            }
        });
    }

    return users;
};

const generateCourses = (count = 10) => {
    const categories = ['Programming', 'Data Science', 'Design', 'Business', 'Marketing'];
    const difficulties = ['beginner', 'intermediate', 'advanced'];
    const statuses = ['draft', 'published', 'archived'];
    const courses = [];

    for (let i = 0; i < count; i++) {
        courses.push({
            id: uuidv4(),
            title: `Course ${i + 1}: Sample Course Title`,
            description: `This is a sample course description for course ${i + 1}. It covers various topics and provides comprehensive learning.`,
            thumbnail: `https://picsum.photos/400/225?random=${i}`,
            status: statuses[i % statuses.length],
            difficulty: difficulties[i % difficulties.length],
            category: categories[i % categories.length],
            tags: ['sample', 'test', 'course'],
            instructorId: uuidv4(),
            instructor: {
                id: uuidv4(),
                firstName: `Instructor${i}`,
                lastName: 'Test',
                email: `instructor${i}@test.com`,
                avatar: `https://ui-avatars.com/api/?name=Instructor${i}+Test`
            },
            enrollmentCount: Math.floor(Math.random() * 1000),
            maxEnrollments: i % 3 === 0 ? Math.floor(Math.random() * 500) + 100 : null,
            duration: Math.floor(Math.random() * 600) + 30,
            price: i % 2 === 0 ? Math.floor(Math.random() * 300) + 29 : null,
            currency: 'USD',
            isPublished: i % 3 !== 0,
            publishedAt: i % 3 !== 0 ? new Date(Date.now() - Math.random() * 365 * 24 * 60 * 60 * 1000).toISOString() : null,
            createdAt: new Date(Date.now() - Math.random() * 365 * 24 * 60 * 60 * 1000).toISOString(),
            updatedAt: new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000).toISOString(),
            modules: []
        });
    }

    return courses;
};

// Generate assessments (quizzes, exams, assignments)
const generateAssessments = (count = 25) => {
    const types = ['quiz', 'exam', 'assignment'];
    const statuses = ['draft', 'published', 'archived'];
    const assessments = [];

    for (let i = 0; i < count; i++) {
        const type = types[i % types.length];
        const questionCount = type === 'assignment' ? 1 : Math.floor(Math.random() * 20) + 5;

        assessments.push({
            id: uuidv4(),
            title: `${type.charAt(0).toUpperCase() + type.slice(1)} ${i + 1}: Sample Assessment`,
            description: `This is a sample ${type} description for assessment ${i + 1}.`,
            type: type,
            courseId: uuidv4(),
            moduleId: uuidv4(),
            lessonId: uuidv4(),
            questions: generateQuestions(questionCount, type),
            timeLimit: type === 'assignment' ? null : Math.floor(Math.random() * 120) + 30,
            attempts: type === 'assignment' ? 1 : Math.floor(Math.random() * 3) + 1,
            passingScore: Math.floor(Math.random() * 20) + 70,
            isPublished: i % 3 !== 0,
            createdAt: new Date(Date.now() - Math.random() * 365 * 24 * 60 * 60 * 1000).toISOString(),
            updatedAt: new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000).toISOString()
        });
    }

    return assessments;
};

// Generate questions for assessments
const generateQuestions = (count, assessmentType) => {
    const questionTypes = ['multiple_choice', 'single_choice', 'true_false', 'short_answer', 'essay'];
    const questions = [];

    for (let i = 0; i < count; i++) {
        const type = assessmentType === 'assignment' ? 'essay' : questionTypes[i % questionTypes.length];
        const question = {
            id: uuidv4(),
            assessmentId: uuidv4(),
            type: type,
            question: `Sample question ${i + 1} for ${assessmentType}?`,
            points: Math.floor(Math.random() * 10) + 1,
            explanation: `Explanation for question ${i + 1}`,
            order: i + 1
        };

        if (type === 'multiple_choice' || type === 'single_choice') {
            question.options = generateQuestionOptions(4, type === 'multiple_choice');
            question.correctAnswer = type === 'multiple_choice'
                ? question.options.filter(opt => opt.isCorrect).map(opt => opt.id)
                : question.options.find(opt => opt.isCorrect)?.id;
        } else if (type === 'true_false') {
            question.options = [
                { id: uuidv4(), text: 'True', isCorrect: Math.random() > 0.5 },
                { id: uuidv4(), text: 'False', isCorrect: Math.random() <= 0.5 }
            ];
            question.correctAnswer = question.options.find(opt => opt.isCorrect)?.id;
        } else {
            question.correctAnswer = `Sample answer for question ${i + 1}`;
        }

        questions.push(question);
    }

    return questions;
};

// Generate question options
const generateQuestionOptions = (count, allowMultiple) => {
    const options = [];
    const correctCount = allowMultiple ? Math.floor(Math.random() * 2) + 1 : 1;
    let correctSelected = 0;

    for (let i = 0; i < count; i++) {
        const isCorrect = correctSelected < correctCount && (Math.random() > 0.5 || correctSelected === 0);
        if (isCorrect) correctSelected++;

        options.push({
            id: uuidv4(),
            text: `Option ${i + 1} for this question`,
            isCorrect: isCorrect
        });
    }

    return options;
};

// Generate enrollments
const generateEnrollments = (count = 200) => {
    const statuses = ['active', 'completed', 'dropped', 'pending'];
    const enrollments = [];

    for (let i = 0; i < count; i++) {
        enrollments.push({
            id: uuidv4(),
            userId: uuidv4(),
            courseId: uuidv4(),
            user: {
                id: uuidv4(),
                firstName: `Student${i}`,
                lastName: 'Test',
                email: `student${i}@test.com`,
                avatar: `https://ui-avatars.com/api/?name=Student${i}+Test`
            },
            course: {
                id: uuidv4(),
                title: `Course ${i % 20 + 1}`,
                thumbnail: `https://picsum.photos/400/225?random=${i}`
            },
            status: statuses[i % statuses.length],
            progress: Math.floor(Math.random() * 100),
            completedLessons: Array.from({ length: Math.floor(Math.random() * 10) }, () => uuidv4()),
            lastAccessedAt: new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000).toISOString(),
            enrolledAt: new Date(Date.now() - Math.random() * 365 * 24 * 60 * 60 * 1000).toISOString(),
            completedAt: i % 3 === 0 ? new Date(Date.now() - Math.random() * 200 * 24 * 60 * 60 * 1000).toISOString() : null
        });
    }

    return enrollments;
};

// Generate revenue and billing data
const generateRevenueData = () => {
    const now = new Date();
    const months = [];
    const subscriptions = [];
    const transactions = [];

    // Generate monthly revenue data
    for (let i = 11; i >= 0; i--) {
        const date = new Date(now.getFullYear(), now.getMonth() - i, 1);
        const revenue = Math.floor(Math.random() * 100000) + 50000;
        months.push({
            date: date.toISOString().slice(0, 7),
            revenue: revenue,
            subscriptions: Math.floor(Math.random() * 200) + 100,
            refunds: Math.floor(Math.random() * 5000) + 1000,
            netRevenue: revenue - Math.floor(Math.random() * 5000) + 1000
        });
    }

    // Generate subscription data
    const plans = ['basic', 'pro', 'enterprise'];
    for (let i = 0; i < 150; i++) {
        const plan = plans[i % plans.length];
        const price = plan === 'basic' ? 29 : plan === 'pro' ? 99 : 299;

        subscriptions.push({
            id: uuidv4(),
            userId: uuidv4(),
            plan: plan,
            price: price,
            currency: 'USD',
            status: i % 10 === 0 ? 'cancelled' : 'active',
            startDate: new Date(Date.now() - Math.random() * 365 * 24 * 60 * 60 * 1000).toISOString(),
            endDate: i % 10 === 0 ? new Date(Date.now() - Math.random() * 100 * 24 * 60 * 60 * 1000).toISOString() : null,
            autoRenew: i % 10 !== 0
        });
    }

    // Generate transaction data
    for (let i = 0; i < 500; i++) {
        transactions.push({
            id: uuidv4(),
            userId: uuidv4(),
            type: i % 20 === 0 ? 'refund' : 'payment',
            amount: Math.floor(Math.random() * 500) + 29,
            currency: 'USD',
            status: i % 50 === 0 ? 'failed' : 'completed',
            description: i % 20 === 0 ? 'Course purchase refund' : 'Course purchase',
            createdAt: new Date(Date.now() - Math.random() * 365 * 24 * 60 * 60 * 1000).toISOString()
        });
    }

    return {
        monthlyRevenue: months,
        subscriptions: subscriptions,
        transactions: transactions,
        currentMRR: 125000,
        totalRevenue: 1850000,
        activeSubscriptions: 135,
        churnRate: 2.3
    };
};

// Generate feature flags
const generateFeatureFlags = () => {
    return [
        {
            id: uuidv4(),
            name: 'advanced_analytics',
            description: 'Enable advanced analytics dashboard',
            isEnabled: true,
            environment: 'production',
            createdAt: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString(),
            updatedAt: new Date().toISOString()
        },
        {
            id: uuidv4(),
            name: 'ai_grading',
            description: 'Enable AI-powered automatic grading',
            isEnabled: false,
            environment: 'production',
            createdAt: new Date(Date.now() - 60 * 24 * 60 * 60 * 1000).toISOString(),
            updatedAt: new Date().toISOString()
        },
        {
            id: uuidv4(),
            name: 'mobile_app',
            description: 'Enable mobile app features',
            isEnabled: true,
            environment: 'production',
            createdAt: new Date(Date.now() - 90 * 24 * 60 * 60 * 1000).toISOString(),
            updatedAt: new Date().toISOString()
        },
        {
            id: uuidv4(),
            name: 'certificate_templates',
            description: 'Custom certificate templates',
            isEnabled: false,
            environment: 'staging',
            createdAt: new Date(Date.now() - 120 * 24 * 60 * 60 * 1000).toISOString(),
            updatedAt: new Date().toISOString()
        },
        {
            id: uuidv4(),
            name: 'bulk_operations',
            description: 'Bulk user and course operations',
            isEnabled: true,
            environment: 'production',
            createdAt: new Date(Date.now() - 150 * 24 * 60 * 60 * 1000).toISOString(),
            updatedAt: new Date().toISOString()
        }
    ];
};

// Generate integrations
const generateIntegrations = () => {
    return [
        {
            id: uuidv4(),
            name: 'Stripe',
            type: 'payment',
            status: 'active',
            config: {
                apiKey: 'sk_test_...',
                webhookSecret: 'whsec_...',
                mode: 'test'
            },
            lastSync: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
            createdAt: new Date(Date.now() - 180 * 24 * 60 * 60 * 1000).toISOString(),
            updatedAt: new Date().toISOString()
        },
        {
            id: uuidv4(),
            name: 'Google Analytics',
            type: 'analytics',
            status: 'active',
            config: {
                trackingId: 'GA-123456789',
                propertyId: '123456789'
            },
            lastSync: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString(),
            createdAt: new Date(Date.now() - 200 * 24 * 60 * 60 * 1000).toISOString(),
            updatedAt: new Date().toISOString()
        },
        {
            id: uuidv4(),
            name: 'Mailchimp',
            type: 'email',
            status: 'inactive',
            config: {
                apiKey: 'mc_api_key_...',
                listId: 'list_123'
            },
            lastSync: null,
            createdAt: new Date(Date.now() - 250 * 24 * 60 * 60 * 1000).toISOString(),
            updatedAt: new Date().toISOString()
        },
        {
            id: uuidv4(),
            name: 'Slack',
            type: 'notification',
            status: 'active',
            config: {
                webhookUrl: 'https://hooks.slack.com/...',
                channel: '#notifications'
            },
            lastSync: new Date(Date.now() - 1 * 60 * 60 * 1000).toISOString(),
            createdAt: new Date(Date.now() - 300 * 24 * 60 * 60 * 1000).toISOString(),
            updatedAt: new Date().toISOString()
        },
        {
            id: uuidv4(),
            name: 'Zapier',
            type: 'automation',
            status: 'active',
            config: {
                apiKey: 'zapier_api_key_...',
                webhookUrl: 'https://hooks.zapier.com/...'
            },
            lastSync: new Date(Date.now() - 6 * 60 * 60 * 1000).toISOString(),
            createdAt: new Date(Date.now() - 350 * 24 * 60 * 60 * 1000).toISOString(),
            updatedAt: new Date().toISOString()
        }
    ];
};

// Generate media library content
const generateMediaLibrary = (count = 100) => {
    const types = ['image', 'video', 'document', 'audio'];
    const statuses = ['processing', 'ready', 'failed'];
    const media = [];

    for (let i = 0; i < count; i++) {
        const type = types[i % types.length];
        const status = statuses[i % statuses.length];

        media.push({
            id: uuidv4(),
            filename: `sample_${type}_${i + 1}`,
            originalName: `Sample ${type} ${i + 1}`,
            type: type,
            mimeType: type === 'image' ? 'image/jpeg' :
                type === 'video' ? 'video/mp4' :
                    type === 'document' ? 'application/pdf' : 'audio/mp3',
            size: Math.floor(Math.random() * 10000000) + 100000,
            url: `https://picsum.photos/800/600?random=${i}`,
            thumbnail: type === 'image' ? `https://picsum.photos/200/150?random=${i}` : null,
            duration: type === 'video' || type === 'audio' ? Math.floor(Math.random() * 600) + 30 : null,
            dimensions: type === 'image' || type === 'video' ? {
                width: Math.floor(Math.random() * 1920) + 800,
                height: Math.floor(Math.random() * 1080) + 600
            } : null,
            status: status,
            uploadedBy: uuidv4(),
            uploadedAt: new Date(Date.now() - Math.random() * 365 * 24 * 60 * 60 * 1000).toISOString(),
            tags: ['sample', 'test', type],
            metadata: {
                description: `Sample ${type} file for testing purposes`,
                altText: type === 'image' ? `Sample image ${i + 1}` : null,
                category: 'test'
            }
        });
    }

    return media;
};

const generateAuditLogs = (count = 50) => {
    const actions = ['user_created', 'user_updated', 'user_deleted', 'course_published', 'course_archived', 'login_success', 'login_failed', 'password_changed'];
    const resources = ['user', 'course', 'assessment', 'enrollment', 'system'];
    const logs = [];

    for (let i = 0; i < count; i++) {
        logs.push({
            id: uuidv4(),
            userId: uuidv4(),
            user: {
                firstName: `User${i}`,
                lastName: 'Test',
                email: `user${i}@test.com`
            },
            action: actions[i % actions.length],
            resource: resources[i % resources.length],
            resourceId: uuidv4(),
            details: {
                userAgent: 'Mozilla/5.0 Test Browser',
                changes: `Sample changes for action ${i}`
            },
            ipAddress: `192.168.1.${(i % 254) + 1}`,
            userAgent: 'Mozilla/5.0 Test Browser',
            timestamp: new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000).toISOString()
        });
    }

    return logs.sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));
};

const generateDashboardMetrics = () => {
    const now = new Date();
    const months = [];

    for (let i = 4; i >= 0; i--) {
        const date = new Date(now.getFullYear(), now.getMonth() - i, 1);
        months.push({
            date: date.toISOString().slice(0, 7),
            users: Math.floor(Math.random() * 10000) + 10000,
            active: Math.floor(Math.random() * 7000) + 5000,
            enrollments: Math.floor(Math.random() * 700) + 800,
            revenue: Math.floor(Math.random() * 50000) + 50000
        });
    }

    return {
        totalUsers: 15420,
        activeUsers: 8930,
        newUsersThisMonth: 1250,
        totalCourses: 245,
        publishedCourses: 189,
        totalEnrollments: 45780,
        completedCourses: 12450,
        revenue: 892450,
        avgCourseCompletion: 72.5,
        usersByRole: {
            super_admin: 5,
            admin: 25,
            instructor: 180,
            student: 14800,
            guest: 410
        },
        userGrowth: months,
        enrollmentTrend: months.map(m => ({
            date: m.date,
            enrollments: Math.floor(Math.random() * 700) + 800
        })),
        revenueByMonth: months.map(m => ({
            month: new Date(m.date).toLocaleDateString('en', { month: 'short' }),
            revenue: m.revenue
        })),
        topCourses: [
            { name: 'React Fundamentals', enrollments: 1250, completion: 85 },
            { name: 'Node.js Backend', enrollments: 980, completion: 78 },
            { name: 'Python for Data Science', enrollments: 850, completion: 72 },
            { name: 'Machine Learning Basics', enrollments: 720, completion: 68 },
            { name: 'DevOps Essentials', enrollments: 650, completion: 75 }
        ],
        coursesByCategory: [
            { name: 'Programming', value: 45, color: '#3b82f6' },
            { name: 'Data Science', value: 25, color: '#10b981' },
            { name: 'Design', value: 15, color: '#f59e0b' },
            { name: 'Business', value: 10, color: '#ef4444' },
            { name: 'Other', value: 5, color: '#8b5cf6' }
        ]
    };
};

// Generate all data
const data = {
    users: generateUsers(100),
    courses: generateCourses(50),
    assessments: generateAssessments(25),
    enrollments: generateEnrollments(200),
    auditLogs: generateAuditLogs(500),
    dashboardMetrics: generateDashboardMetrics(),
    revenueData: generateRevenueData(),
    featureFlags: generateFeatureFlags(),
    integrations: generateIntegrations(),
    mediaLibrary: generateMediaLibrary(100),

    // Static data
    categories: ['Programming', 'Data Science', 'Design', 'Business', 'Marketing'],

    // Organization settings
    organization: {
        id: 'org-1',
        name: 'Scholaro Learning Platform',
        domain: 'scholaro.com',
        logo: 'https://ui-avatars.com/api/?name=Scholaro&background=3b82f6&color=ffffff',
        settings: {
            allowSelfRegistration: true,
            defaultUserRole: 'student',
            requireEmailVerification: true,
            enableTwoFactor: false,
            sessionTimeout: 3600,
            features: {
                analytics: true,
                assessments: true,
                discussions: true,
                certificates: true,
                integrations: false
            }
        },
        createdAt: '2023-01-01T00:00:00Z',
        updatedAt: new Date().toISOString()
    },

    systemHealth: {
        status: 'healthy',
        uptime: 2592000, // 30 days
        memoryUsage: 45,
        cpuUsage: 25,
        diskUsage: 60,
        dbConnections: 25,
        responseTime: 120,
        lastCheck: new Date().toISOString()
    }
};

module.exports = data;
