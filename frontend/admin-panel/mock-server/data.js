const { faker } = require('@faker-js/faker');
const { v4: uuidv4 } = require('uuid');

// Generate mock data
const generateUsers = (count = 100) => {
    const roles = ['super_admin', 'admin', 'instructor', 'student', 'guest'];
    const users = [];

    for (let i = 0; i < count; i++) {
        const firstName = faker.person.firstName();
        const lastName = faker.person.lastName();
        const email = faker.internet.email({ firstName, lastName }).toLowerCase();

        users.push({
            id: uuidv4(),
            email,
            firstName,
            lastName,
            role: faker.helpers.arrayElement(roles),
            avatar: faker.image.avatar(),
            isActive: faker.datatype.boolean({ probability: 0.8 }), // 80% active
            lastLogin: faker.datatype.boolean({ probability: 0.7 }) ? faker.date.recent({ days: 30 }).toISOString() : null,
            createdAt: faker.date.past({ years: 2 }).toISOString(),
            updatedAt: faker.date.recent({ days: 30 }).toISOString(),
            profile: {
                bio: faker.lorem.sentences(2),
                phone: faker.phone.number(),
                address: faker.location.streetAddress(true),
                organization: faker.company.name(),
                department: faker.commerce.department(),
                title: faker.person.jobTitle()
            }
        });
    }

    // Add a test admin user
    users.unshift({
        id: 'admin-test-id',
        email: 'admin@scholaro.com',
        firstName: 'Admin',
        lastName: 'User',
        role: 'super_admin',
        avatar: 'https://ui-avatars.com/api/?name=Admin+User&background=3b82f6&color=ffffff',
        isActive: true,
        lastLogin: new Date().toISOString(),
        createdAt: faker.date.past(1).toISOString(),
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

    return users;
};

const generateCourses = (count = 50) => {
    const categories = ['Programming', 'Data Science', 'Design', 'Business', 'Marketing', 'Photography'];
    const difficulties = ['beginner', 'intermediate', 'advanced'];
    const statuses = ['draft', 'published', 'archived'];
    const courses = [];

    for (let i = 0; i < count; i++) {
        const title = faker.lorem.words(3);
        const category = faker.random.arrayElement(categories);

        courses.push({
            id: uuidv4(),
            title: title.charAt(0).toUpperCase() + title.slice(1),
            description: faker.lorem.paragraphs(2),
            thumbnail: `https://picsum.photos/400/225?random=${i}`,
            status: faker.random.arrayElement(statuses),
            difficulty: faker.random.arrayElement(difficulties),
            category,
            tags: faker.random.arrayElements(['react', 'javascript', 'python', 'web', 'mobile', 'ai', 'data'], faker.datatype.number({ min: 1, max: 4 })),
            instructorId: uuidv4(),
            instructor: {
                id: uuidv4(),
                firstName: faker.name.firstName(),
                lastName: faker.name.lastName(),
                email: faker.internet.email(),
                avatar: faker.internet.avatar()
            },
            enrollmentCount: faker.datatype.number({ min: 0, max: 1000 }),
            maxEnrollments: faker.datatype.boolean(0.3) ? faker.datatype.number({ min: 100, max: 500 }) : null,
            duration: faker.datatype.number({ min: 30, max: 600 }), // minutes
            price: faker.datatype.boolean(0.7) ? faker.datatype.number({ min: 29, max: 299 }) : null,
            currency: 'USD',
            isPublished: faker.datatype.boolean(0.7),
            publishedAt: faker.datatype.boolean(0.7) ? faker.date.past(1).toISOString() : null,
            createdAt: faker.date.past(2).toISOString(),
            updatedAt: faker.date.recent(30).toISOString(),
            modules: []
        });
    }

    return courses;
};

const generateAssessments = (count = 30) => {
    const types = ['quiz', 'exam', 'assignment'];
    const assessments = [];

    for (let i = 0; i < count; i++) {
        assessments.push({
            id: uuidv4(),
            title: faker.lorem.words(3),
            description: faker.lorem.sentence(),
            type: faker.random.arrayElement(types),
            courseId: uuidv4(),
            questions: faker.datatype.number({ min: 5, max: 50 }),
            timeLimit: faker.datatype.number({ min: 30, max: 180 }),
            attempts: faker.datatype.number({ min: 1, max: 3 }),
            passingScore: faker.datatype.number({ min: 60, max: 90 }),
            isPublished: faker.datatype.boolean(0.8),
            createdAt: faker.date.past(1).toISOString(),
            updatedAt: faker.date.recent(10).toISOString()
        });
    }

    return assessments;
};

const generateEnrollments = (count = 200) => {
    const statuses = ['active', 'completed', 'dropped', 'suspended'];
    const enrollments = [];

    for (let i = 0; i < count; i++) {
        const status = faker.random.arrayElement(statuses);
        const progress = status === 'completed' ? 100 : faker.datatype.number({ min: 0, max: 99 });

        enrollments.push({
            id: uuidv4(),
            userId: uuidv4(),
            courseId: uuidv4(),
            status,
            progress,
            completedLessons: faker.random.arrayElements(
                Array.from({ length: 20 }, () => uuidv4()),
                Math.floor(progress / 10)
            ),
            lastAccessedAt: faker.date.recent(7).toISOString(),
            enrolledAt: faker.date.past(1).toISOString(),
            completedAt: status === 'completed' ? faker.date.recent(30).toISOString() : null
        });
    }

    return enrollments;
};

const generateAuditLogs = (count = 500) => {
    const actions = ['user_created', 'user_updated', 'user_deleted', 'course_published', 'course_archived', 'login_success', 'login_failed', 'password_changed'];
    const resources = ['user', 'course', 'assessment', 'enrollment', 'system'];
    const logs = [];

    for (let i = 0; i < count; i++) {
        logs.push({
            id: uuidv4(),
            userId: uuidv4(),
            user: {
                firstName: faker.name.firstName(),
                lastName: faker.name.lastName(),
                email: faker.internet.email()
            },
            action: faker.random.arrayElement(actions),
            resource: faker.random.arrayElement(resources),
            resourceId: uuidv4(),
            details: {
                userAgent: faker.internet.userAgent(),
                changes: faker.lorem.words(5)
            },
            ipAddress: faker.internet.ip(),
            userAgent: faker.internet.userAgent(),
            timestamp: faker.date.past(1).toISOString()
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
            users: faker.datatype.number({ min: 10000, max: 20000 }),
            active: faker.datatype.number({ min: 5000, max: 12000 }),
            enrollments: faker.datatype.number({ min: 800, max: 1500 }),
            revenue: faker.datatype.number({ min: 50000, max: 100000 })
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
            enrollments: faker.datatype.number({ min: 800, max: 1500 })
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

const generateSystemHealth = () => ({
    status: faker.random.arrayElement(['healthy', 'warning', 'critical']),
    uptime: faker.datatype.number({ min: 86400, max: 2592000 }), // 1 day to 30 days in seconds
    memoryUsage: faker.datatype.number({ min: 30, max: 90 }),
    cpuUsage: faker.datatype.number({ min: 10, max: 95 }),
    diskUsage: faker.datatype.number({ min: 20, max: 85 }),
    dbConnections: faker.datatype.number({ min: 10, max: 100 }),
    responseTime: faker.datatype.number({ min: 50, max: 500 }),
    lastCheck: new Date().toISOString()
});

// Generate all data
const data = {
    users: generateUsers(100),
    courses: generateCourses(50),
    assessments: generateAssessments(30),
    enrollments: generateEnrollments(200),
    auditLogs: generateAuditLogs(500),
    dashboardMetrics: generateDashboardMetrics(),
    systemHealth: generateSystemHealth(),

    // Static data
    categories: ['Programming', 'Data Science', 'Design', 'Business', 'Marketing', 'Photography'],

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
    }
};

module.exports = data;
