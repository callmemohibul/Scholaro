const express = require('express');
const cors = require('cors');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const { v4: uuidv4 } = require('uuid');
const data = require('./simple-data');

const app = express();
const PORT = 8000;
const JWT_SECRET = 'scholaro-admin-secret-key';

// Middleware
app.use(cors({
    origin: ['http://localhost:3001', 'http://localhost:3000', 'http://127.0.0.1:3001', 'http://127.0.0.1:3000'],
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization', 'X-Requested-With']
}));
app.use(express.json());

// Handle preflight requests
app.options('*', cors());

// Helper functions
const generateToken = (user) => {
    return jwt.sign(
        {
            id: user.id,
            email: user.email,
            role: user.role
        },
        JWT_SECRET,
        { expiresIn: '24h' }
    );
};

const generateRefreshToken = (user) => {
    return jwt.sign(
        {
            id: user.id,
            type: 'refresh'
        },
        JWT_SECRET,
        { expiresIn: '7d' }
    );
};

const authenticateToken = (req, res, next) => {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1];

    if (!token) {
        return res.status(401).json({
            success: false,
            message: 'Access token required'
        });
    }

    jwt.verify(token, JWT_SECRET, (err, user) => {
        if (err) {
            return res.status(403).json({
                success: false,
                message: 'Invalid or expired token'
            });
        }
        req.user = user;
        next();
    });
};

const paginateArray = (array, after, limit = 20) => {
    const startIndex = after ? array.findIndex(item => item.id === after) + 1 : 0;
    const endIndex = startIndex + parseInt(limit);
    const paginatedData = array.slice(startIndex, endIndex);

    return {
        data: paginatedData,
        pagination: {
            hasNext: endIndex < array.length,
            hasPrev: startIndex > 0,
            nextCursor: paginatedData.length > 0 ? paginatedData[paginatedData.length - 1].id : null,
            prevCursor: startIndex > 0 ? array[startIndex - 1].id : null,
            limit: parseInt(limit),
            total: array.length
        }
    };
};

// Mock user credentials
const mockCredentials = {
    'admin@scholaro.com': {
        password: 'admin123',
        user: data.users.find(u => u.email === 'admin@scholaro.com')
    }
};

// Auth Routes
app.post('/api/v1/auth/admin/login', async (req, res) => {
    const { email, password, remember } = req.body;

    // Simulate delay
    await new Promise(resolve => setTimeout(resolve, 1000));

    const credentials = mockCredentials[email.toLowerCase()];

    if (!credentials || password !== credentials.password) {
        return res.status(401).json({
            success: false,
            message: 'Invalid email or password'
        });
    }

    const user = credentials.user;
    const accessToken = generateToken(user);
    const refreshToken = generateRefreshToken(user);

    res.json({
        success: true,
        data: {
            user,
            access_token: accessToken,
            refresh_token: refreshToken,
            expires_in: 86400 // 24 hours
        }
    });
});

app.post('/api/v1/auth/admin/2fa/verify', (req, res) => {
    const { token, code } = req.body;

    // Mock 2FA verification - accept any 6-digit code
    if (code.length === 6 && /^\d+$/.test(code)) {
        const user = data.users.find(u => u.email === 'admin@scholaro.com');
        const accessToken = generateToken(user);
        const refreshToken = generateRefreshToken(user);

        res.json({
            success: true,
            data: {
                user,
                access_token: accessToken,
                refresh_token: refreshToken,
                expires_in: 86400
            }
        });
    } else {
        res.status(400).json({
            success: false,
            message: 'Invalid verification code'
        });
    }
});

app.post('/api/v1/auth/refresh', (req, res) => {
    const { refresh_token } = req.body;

    try {
        const decoded = jwt.verify(refresh_token, JWT_SECRET);
        const user = data.users.find(u => u.id === decoded.id);

        if (!user) {
            return res.status(404).json({
                success: false,
                message: 'User not found'
            });
        }

        const accessToken = generateToken(user);
        const newRefreshToken = generateRefreshToken(user);

        res.json({
            success: true,
            data: {
                user,
                access_token: accessToken,
                refresh_token: newRefreshToken,
                expires_in: 86400
            }
        });
    } catch (error) {
        res.status(403).json({
            success: false,
            message: 'Invalid refresh token'
        });
    }
});

app.get('/api/v1/auth/me', authenticateToken, (req, res) => {
    const user = data.users.find(u => u.id === req.user.id);
    if (!user) {
        return res.status(404).json({
            success: false,
            message: 'User not found'
        });
    }

    res.json({
        success: true,
        data: user
    });
});

app.post('/api/v1/auth/logout', authenticateToken, (req, res) => {
    res.json({
        success: true,
        message: 'Logged out successfully'
    });
});

// Dashboard Routes
app.get('/api/v1/admin/dashboard/metrics', authenticateToken, (req, res) => {
    res.json({
        success: true,
        data: data.dashboardMetrics
    });
});

// Users Routes
app.get('/api/v1/admin/users', authenticateToken, (req, res) => {
    const { after, limit = 20, search, role, isActive, sortBy = 'createdAt', sortOrder = 'desc' } = req.query;

    let filteredUsers = [...data.users];

    // Apply filters
    if (search) {
        const searchLower = search.toLowerCase();
        filteredUsers = filteredUsers.filter(user =>
            user.firstName.toLowerCase().includes(searchLower) ||
            user.lastName.toLowerCase().includes(searchLower) ||
            user.email.toLowerCase().includes(searchLower)
        );
    }

    if (role && role !== 'all') {
        filteredUsers = filteredUsers.filter(user => user.role === role);
    }

    if (isActive !== undefined) {
        filteredUsers = filteredUsers.filter(user => user.isActive === (isActive === 'true'));
    }

    // Apply sorting
    filteredUsers.sort((a, b) => {
        let aVal = a[sortBy];
        let bVal = b[sortBy];

        if (sortBy === 'createdAt' || sortBy === 'updatedAt') {
            aVal = new Date(aVal);
            bVal = new Date(bVal);
        }

        if (sortOrder === 'desc') {
            return bVal > aVal ? 1 : -1;
        } else {
            return aVal > bVal ? 1 : -1;
        }
    });

    const result = paginateArray(filteredUsers, after, limit);
    res.json({ success: true, ...result });
});

app.get('/api/v1/admin/users/:id', authenticateToken, (req, res) => {
    const user = data.users.find(u => u.id === req.params.id);
    if (!user) {
        return res.status(404).json({
            success: false,
            message: 'User not found'
        });
    }

    res.json({
        success: true,
        data: user
    });
});

app.post('/api/v1/admin/users', authenticateToken, (req, res) => {
    const newUser = {
        id: uuidv4(),
        ...req.body,
        isActive: true,
        lastLogin: null,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        profile: {}
    };

    data.users.unshift(newUser);

    res.status(201).json({
        success: true,
        data: newUser
    });
});

app.patch('/api/v1/admin/users/:id', authenticateToken, (req, res) => {
    const userIndex = data.users.findIndex(u => u.id === req.params.id);
    if (userIndex === -1) {
        return res.status(404).json({
            success: false,
            message: 'User not found'
        });
    }

    data.users[userIndex] = {
        ...data.users[userIndex],
        ...req.body,
        updatedAt: new Date().toISOString()
    };

    res.json({
        success: true,
        data: data.users[userIndex]
    });
});

app.delete('/api/v1/admin/users/:id', authenticateToken, (req, res) => {
    const userIndex = data.users.findIndex(u => u.id === req.params.id);
    if (userIndex === -1) {
        return res.status(404).json({
            success: false,
            message: 'User not found'
        });
    }

    data.users.splice(userIndex, 1);

    res.json({
        success: true,
        message: 'User deleted successfully'
    });
});

app.post('/api/v1/admin/users/bulk', authenticateToken, (req, res) => {
    const { userIds, action, role } = req.body;

    userIds.forEach(userId => {
        const userIndex = data.users.findIndex(u => u.id === userId);
        if (userIndex !== -1) {
            switch (action) {
                case 'activate':
                    data.users[userIndex].isActive = true;
                    break;
                case 'deactivate':
                    data.users[userIndex].isActive = false;
                    break;
                case 'updateRole':
                    if (role) data.users[userIndex].role = role;
                    break;
                case 'delete':
                    data.users.splice(userIndex, 1);
                    break;
            }
            if (data.users[userIndex]) {
                data.users[userIndex].updatedAt = new Date().toISOString();
            }
        }
    });

    res.json({
        success: true,
        message: 'Bulk operation completed successfully'
    });
});

app.get('/api/v1/admin/users/export', authenticateToken, (req, res) => {
    // Simulate CSV export
    res.setHeader('Content-Type', 'text/csv');
    res.setHeader('Content-Disposition', 'attachment; filename=users.csv');

    const csvHeader = 'ID,Email,First Name,Last Name,Role,Status,Created At\n';
    const csvData = data.users.map(user =>
        `${user.id},${user.email},${user.firstName},${user.lastName},${user.role},${user.isActive ? 'Active' : 'Inactive'},${user.createdAt}`
    ).join('\n');

    res.send(csvHeader + csvData);
});

app.get('/api/v1/admin/users/analytics', authenticateToken, (req, res) => {
    const analytics = {
        totalUsers: data.users.length,
        activeUsers: data.users.filter(u => u.isActive).length,
        newUsersThisMonth: data.dashboardMetrics.newUsersThisMonth,
        usersByRole: data.dashboardMetrics.usersByRole,
        userGrowth: data.dashboardMetrics.userGrowth,
        topActiveUsers: data.users
            .filter(u => u.lastLogin)
            .sort((a, b) => new Date(b.lastLogin) - new Date(a.lastLogin))
            .slice(0, 10)
            .map(user => ({ user, activity: Math.floor(Math.random() * 100) }))
    };

    res.json({
        success: true,
        data: analytics
    });
});

// Courses Routes
app.get('/api/v1/admin/courses', authenticateToken, (req, res) => {
    const { after, limit = 20, search, status, difficulty, category, sortBy = 'createdAt', sortOrder = 'desc' } = req.query;

    let filteredCourses = [...data.courses];

    // Apply filters
    if (search) {
        const searchLower = search.toLowerCase();
        filteredCourses = filteredCourses.filter(course =>
            course.title.toLowerCase().includes(searchLower) ||
            course.description.toLowerCase().includes(searchLower)
        );
    }

    if (status && status !== 'all') {
        filteredCourses = filteredCourses.filter(course => course.status === status);
    }

    if (difficulty && difficulty !== 'all') {
        filteredCourses = filteredCourses.filter(course => course.difficulty === difficulty);
    }

    if (category && category !== 'all') {
        filteredCourses = filteredCourses.filter(course => course.category === category);
    }

    // Apply sorting
    filteredCourses.sort((a, b) => {
        let aVal = a[sortBy];
        let bVal = b[sortBy];

        if (sortBy === 'createdAt' || sortBy === 'updatedAt') {
            aVal = new Date(aVal);
            bVal = new Date(bVal);
        }

        if (sortOrder === 'desc') {
            return bVal > aVal ? 1 : -1;
        } else {
            return aVal > bVal ? 1 : -1;
        }
    });

    const result = paginateArray(filteredCourses, after, limit);
    res.json({ success: true, ...result });
});

app.get('/api/v1/admin/courses/categories', authenticateToken, (req, res) => {
    res.json({
        success: true,
        data: data.categories
    });
});

app.get('/api/v1/admin/courses/analytics', authenticateToken, (req, res) => {
    const analytics = {
        totalCourses: data.courses.length,
        publishedCourses: data.courses.filter(c => c.status === 'published').length,
        draftCourses: data.courses.filter(c => c.status === 'draft').length,
        totalEnrollments: data.dashboardMetrics.totalEnrollments,
        avgCompletionRate: data.dashboardMetrics.avgCourseCompletion,
        topCourses: data.dashboardMetrics.topCourses,
        coursesByCategory: data.dashboardMetrics.coursesByCategory,
        enrollmentTrend: data.dashboardMetrics.enrollmentTrend
    };

    res.json({
        success: true,
        data: analytics
    });
});

// Assessments Routes
app.get('/api/v1/admin/assessments', authenticateToken, (req, res) => {
    const { after, limit = 20, search, type, status, sortBy = 'createdAt', sortOrder = 'desc' } = req.query;

    let filteredAssessments = [...data.assessments];

    // Apply filters
    if (search) {
        const searchLower = search.toLowerCase();
        filteredAssessments = filteredAssessments.filter(assessment =>
            assessment.title.toLowerCase().includes(searchLower) ||
            assessment.description.toLowerCase().includes(searchLower)
        );
    }

    if (type && type !== 'all') {
        filteredAssessments = filteredAssessments.filter(assessment => assessment.type === type);
    }

    if (status && status !== 'all') {
        filteredAssessments = filteredAssessments.filter(assessment => assessment.status === status);
    }

    // Apply sorting
    filteredAssessments.sort((a, b) => {
        let aVal = a[sortBy];
        let bVal = b[sortBy];

        if (sortBy === 'createdAt' || sortBy === 'updatedAt') {
            aVal = new Date(aVal);
            bVal = new Date(bVal);
        }

        if (sortOrder === 'desc') {
            return bVal > aVal ? 1 : -1;
        } else {
            return aVal > bVal ? 1 : -1;
        }
    });

    const result = paginateArray(filteredAssessments, after, limit);
    res.json({ success: true, ...result });
});

app.get('/api/v1/admin/assessments/:id', authenticateToken, (req, res) => {
    const assessment = data.assessments.find(a => a.id === req.params.id);
    if (!assessment) {
        return res.status(404).json({
            success: false,
            message: 'Assessment not found'
        });
    }

    res.json({
        success: true,
        data: assessment
    });
});

// Enrollments Routes
app.get('/api/v1/admin/enrollments', authenticateToken, (req, res) => {
    const { after, limit = 20, search, status, sortBy = 'enrolledAt', sortOrder = 'desc' } = req.query;

    let filteredEnrollments = [...data.enrollments];

    // Apply filters
    if (search) {
        const searchLower = search.toLowerCase();
        filteredEnrollments = filteredEnrollments.filter(enrollment =>
            enrollment.user.firstName.toLowerCase().includes(searchLower) ||
            enrollment.user.lastName.toLowerCase().includes(searchLower) ||
            enrollment.course.title.toLowerCase().includes(searchLower)
        );
    }

    if (status && status !== 'all') {
        filteredEnrollments = filteredEnrollments.filter(enrollment => enrollment.status === status);
    }

    // Apply sorting
    filteredEnrollments.sort((a, b) => {
        let aVal = a[sortBy];
        let bVal = b[sortBy];

        if (sortBy === 'enrolledAt' || sortBy === 'lastAccessedAt' || sortBy === 'completedAt') {
            aVal = new Date(aVal);
            bVal = new Date(bVal);
        }

        if (sortOrder === 'desc') {
            return bVal > aVal ? 1 : -1;
        } else {
            return aVal > bVal ? 1 : -1;
        }
    });

    const result = paginateArray(filteredEnrollments, after, limit);
    res.json({ success: true, ...result });
});

// Revenue and Billing Routes
app.get('/api/v1/admin/revenue/overview', authenticateToken, (req, res) => {
    res.json({
        success: true,
        data: {
            currentMRR: data.revenueData.currentMRR,
            totalRevenue: data.revenueData.totalRevenue,
            activeSubscriptions: data.revenueData.activeSubscriptions,
            churnRate: data.revenueData.churnRate,
            monthlyRevenue: data.revenueData.monthlyRevenue.slice(-6) // Last 6 months
        }
    });
});

app.get('/api/v1/admin/analytics/revenue', authenticateToken, (req, res) => {
    res.json({
        success: true,
        data: {
            overview: {
                currentMRR: data.revenueData.currentMRR,
                totalRevenue: data.revenueData.totalRevenue,
                activeSubscriptions: data.revenueData.activeSubscriptions,
                churnRate: data.revenueData.churnRate
            },
            monthlyRevenue: data.revenueData.monthlyRevenue,
            subscriptions: data.revenueData.subscriptions.slice(0, 50), // Top 50 for charts
            transactions: data.revenueData.transactions.slice(0, 100) // Top 100 for charts
        }
    });
});

app.get('/api/v1/admin/analytics/users', authenticateToken, (req, res) => {
    res.json({
        success: true,
        data: {
            overview: {
                totalUsers: data.users.length,
                activeUsers: data.users.filter(u => u.isActive).length,
                newUsersThisMonth: data.dashboardMetrics.newUsersThisMonth,
                usersByRole: data.dashboardMetrics.usersByRole
            },
            userGrowth: data.dashboardMetrics.userGrowth,
            topActiveUsers: data.users
                .filter(u => u.lastLogin)
                .sort((a, b) => new Date(b.lastLogin) - new Date(a.lastLogin))
                .slice(0, 20)
                .map(user => ({
                    user,
                    activity: Math.floor(Math.random() * 100),
                    lastActivity: user.lastLogin
                }))
        }
    });
});

app.get('/api/v1/admin/analytics/courses', authenticateToken, (req, res) => {
    res.json({
        success: true,
        data: {
            overview: {
                totalCourses: data.courses.length,
                publishedCourses: data.courses.filter(c => c.status === 'published').length,
                draftCourses: data.courses.filter(c => c.status === 'draft').length,
                totalEnrollments: data.dashboardMetrics.totalEnrollments,
                avgCompletionRate: data.dashboardMetrics.avgCourseCompletion
            },
            topCourses: data.dashboardMetrics.topCourses,
            coursesByCategory: data.dashboardMetrics.coursesByCategory,
            enrollmentTrend: data.dashboardMetrics.enrollmentTrend,
            courseEnrollments: data.enrollments.slice(0, 100) // Top 100 for charts
        }
    });
});

app.get('/api/v1/admin/revenue/subscriptions', authenticateToken, (req, res) => {
    const { after, limit = 20, status, plan } = req.query;

    let filteredSubscriptions = [...data.revenueData.subscriptions];

    if (status && status !== 'all') {
        filteredSubscriptions = filteredSubscriptions.filter(sub => sub.status === status);
    }

    if (plan && plan !== 'all') {
        filteredSubscriptions = filteredSubscriptions.filter(sub => sub.plan === plan);
    }

    const result = paginateArray(filteredSubscriptions, after, limit);
    res.json({ success: true, ...result });
});

app.get('/api/v1/admin/revenue/transactions', authenticateToken, (req, res) => {
    const { after, limit = 20, type, status } = req.query;

    let filteredTransactions = [...data.revenueData.transactions];

    if (type && type !== 'all') {
        filteredTransactions = filteredTransactions.filter(tx => tx.type === type);
    }

    if (status && status !== 'all') {
        filteredTransactions = filteredTransactions.filter(tx => tx.status === status);
    }

    const result = paginateArray(filteredTransactions, after, limit);
    res.json({ success: true, ...result });
});

// Feature Flags Routes
app.get('/api/v1/admin/system/features', authenticateToken, (req, res) => {
    res.json({
        success: true,
        data: data.featureFlags
    });
});

app.patch('/api/v1/admin/system/features/:id', authenticateToken, (req, res) => {
    const { isEnabled } = req.body;
    const featureIndex = data.featureFlags.findIndex(f => f.id === req.params.id);

    if (featureIndex === -1) {
        return res.status(404).json({
            success: false,
            message: 'Feature flag not found'
        });
    }

    data.featureFlags[featureIndex].isEnabled = isEnabled;
    data.featureFlags[featureIndex].updatedAt = new Date().toISOString();

    res.json({
        success: true,
        data: data.featureFlags[featureIndex]
    });
});

// Integrations Routes
app.get('/api/v1/admin/organization/integrations', authenticateToken, (req, res) => {
    res.json({
        success: true,
        data: data.integrations
    });
});

app.patch('/api/v1/admin/organization/integrations/:id', authenticateToken, (req, res) => {
    const { status, config } = req.body;
    const integrationIndex = data.integrations.findIndex(i => i.id === req.params.id);

    if (integrationIndex === -1) {
        return res.status(404).json({
            success: false,
            message: 'Integration not found'
        });
    }

    if (status) data.integrations[integrationIndex].status = status;
    if (config) data.integrations[integrationIndex].config = { ...data.integrations[integrationIndex].config, ...config };

    data.integrations[integrationIndex].updatedAt = new Date().toISOString();

    res.json({
        success: true,
        data: data.integrations[integrationIndex]
    });
});

// Media Library Routes
app.get('/api/v1/admin/media', authenticateToken, (req, res) => {
    const { after, limit = 20, search, type, status, sortBy = 'uploadedAt', sortOrder = 'desc' } = req.query;

    let filteredMedia = [...data.mediaLibrary];

    // Apply filters
    if (search) {
        const searchLower = search.toLowerCase();
        filteredMedia = filteredMedia.filter(media =>
            media.filename.toLowerCase().includes(searchLower) ||
            media.originalName.toLowerCase().includes(searchLower)
        );
    }

    if (type && type !== 'all') {
        filteredMedia = filteredMedia.filter(media => media.type === type);
    }

    if (status && status !== 'all') {
        filteredMedia = filteredMedia.filter(media => media.status === status);
    }

    // Apply sorting
    filteredMedia.sort((a, b) => {
        let aVal = a[sortBy];
        let bVal = b[sortBy];

        if (sortBy === 'uploadedAt') {
            aVal = new Date(aVal);
            bVal = new Date(bVal);
        }

        if (sortOrder === 'desc') {
            return bVal > aVal ? 1 : -1;
        } else {
            return aVal > bVal ? 1 : -1;
        }
    });

    const result = paginateArray(filteredMedia, after, limit);
    res.json({ success: true, ...result });
});

app.get('/api/v1/admin/media/:id', authenticateToken, (req, res) => {
    const media = data.mediaLibrary.find(m => m.id === req.params.id);
    if (!media) {
        return res.status(404).json({
            success: false,
            message: 'Media not found'
        });
    }

    res.json({
        success: true,
        data: media
    });
});

// System Routes
app.get('/api/v1/admin/system/health', authenticateToken, (req, res) => {
    res.json({
        success: true,
        data: data.systemHealth
    });
});

app.get('/api/v1/admin/system/audit', authenticateToken, (req, res) => {
    const { after, limit = 50 } = req.query;
    const result = paginateArray(data.auditLogs, after, limit);
    res.json({ success: true, ...result });
});

// Organization Routes
app.get('/api/v1/admin/organization/settings', authenticateToken, (req, res) => {
    res.json({
        success: true,
        data: data.organization
    });
});

// Error handling
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({
        success: false,
        message: 'Internal server error'
    });
});

// 404 handler
app.use((req, res) => {
    res.status(404).json({
        success: false,
        message: 'Endpoint not found'
    });
});

app.listen(PORT, () => {
    console.log(`🚀 Scholaro Mock API Server running on http://localhost:${PORT}`);
    console.log(`📊 API Base URL: http://localhost:${PORT}/api/v1`);
    console.log(`🔐 Test Login: admin@scholaro.com / admin123`);
    console.log(`📈 Generated ${data.users.length} users, ${data.courses.length} courses, ${data.assessments.length} assessments, ${data.enrollments.length} enrollments, ${data.auditLogs.length} audit logs`);
    console.log(`💰 Revenue data: $${data.revenueData.currentMRR.toLocaleString()}/month MRR, $${data.revenueData.totalRevenue.toLocaleString()} total`);
    console.log(`🔧 ${data.featureFlags.length} feature flags, ${data.integrations.length} integrations, ${data.mediaLibrary.length} media files`);
});
