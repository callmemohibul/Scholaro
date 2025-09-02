const express = require('express');
const cors = require('cors');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const { v4: uuidv4 } = require('uuid');

const {
    users,
    courses,
    enrollments,
    lessons,
    quizzes,
    assignments,
    discussions,
    certificates,
    learningGoals
} = require('./data');

const app = express();
const PORT = process.env.PORT || 3002;
const JWT_SECRET = 'your-secret-key-change-in-production';

// Middleware
app.use(cors());
app.use(express.json());

// Helper functions
const authenticateToken = (req, res, next) => {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1];

    if (!token) {
        return res.status(401).json({ error: 'Access token required' });
    }

    jwt.verify(token, JWT_SECRET, (err, user) => {
        if (err) {
            return res.status(403).json({ error: 'Invalid or expired token' });
        }
        req.user = user;
        next();
    });
};

const generateToken = (user) => {
    return jwt.sign(
        {
            id: user.id,
            email: user.email,
            role: user.role
        },
        JWT_SECRET,
        { expiresIn: '7d' }
    );
};

const paginate = (array, page = 1, limit = 10) => {
    const offset = (page - 1) * limit;
    const totalItems = array.length;
    const totalPages = Math.ceil(totalItems / limit);
    const data = array.slice(offset, offset + limit);

    return {
        data,
        pagination: {
            current_page: page,
            per_page: limit,
            total_items: totalItems,
            total_pages: totalPages,
            has_next_page: page < totalPages,
            has_prev_page: page > 1
        }
    };
};

// Authentication Routes
app.post('/api/auth/login', async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({ error: 'Email and password are required' });
        }

        const user = users.find(u => u.email === email);
        if (!user) {
            return res.status(401).json({ error: 'Invalid credentials' });
        }

        const isValidPassword = await bcrypt.compare(password, user.password_hash);
        if (!isValidPassword) {
            return res.status(401).json({ error: 'Invalid credentials' });
        }

        const token = generateToken(user);
        const { password_hash, ...userWithoutPassword } = user;

        res.json({
            user: userWithoutPassword,
            access_token: token,
            refresh_token: token, // In a real app, this would be a separate token
            expires_in: '7d'
        });
    } catch (error) {
        console.error('Login error:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
});

app.post('/api/auth/register', async (req, res) => {
    try {
        const { email, password, first_name, last_name } = req.body;

        if (!email || !password || !first_name || !last_name) {
            return res.status(400).json({ error: 'All fields are required' });
        }

        if (users.find(u => u.email === email)) {
            return res.status(409).json({ error: 'User already exists' });
        }

        const password_hash = await bcrypt.hash(password, 10);
        const newUser = {
            id: uuidv4(),
            email,
            password_hash,
            first_name,
            last_name,
            display_name: `${first_name} ${last_name}`,
            avatar_url: null,
            bio: '',
            created_at: new Date().toISOString(),
            updated_at: new Date().toISOString(),
            email_verified: true,
            role: 'student',
            timezone: 'UTC',
            language: 'en'
        };

        users.push(newUser);

        const token = generateToken(newUser);
        const { password_hash: _, ...userWithoutPassword } = newUser;

        res.status(201).json({
            user: userWithoutPassword,
            access_token: token,
            refresh_token: token, // In a real app, this would be a separate token
            expires_in: '7d'
        });
    } catch (error) {
        console.error('Registration error:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
});

app.post('/api/auth/refresh', authenticateToken, (req, res) => {
    const user = users.find(u => u.id === req.user.id);
    if (!user) {
        return res.status(404).json({ error: 'User not found' });
    }

    const token = generateToken(user);
    const { password_hash, ...userWithoutPassword } = user;

    res.json({
        user: userWithoutPassword,
        access_token: token,
        refresh_token: token, // In a real app, this would be a separate token
        expires_in: '7d'
    });
});

app.post('/api/auth/logout', authenticateToken, (req, res) => {
    // In a real app, you might want to blacklist the token
    // For this mock server, we'll just return success
    res.json({ message: 'Logged out successfully' });
});

app.get('/api/auth/me', authenticateToken, (req, res) => {
    const user = users.find(u => u.id === req.user.id);
    if (!user) {
        return res.status(404).json({ error: 'User not found' });
    }

    const { password_hash, ...userWithoutPassword } = user;
    res.json(userWithoutPassword);
});

// Course Routes
app.get('/api/courses', (req, res) => {
    try {
        const {
            search,
            level,
            tags,
            category,
            page = 1,
            limit = 12,
            sort = 'created_at',
            order = 'desc'
        } = req.query;

        let filteredCourses = [...courses];

        // Apply search filter
        if (search) {
            const searchLower = search.toLowerCase();
            filteredCourses = filteredCourses.filter(course =>
                course.title.toLowerCase().includes(searchLower) ||
                course.description.toLowerCase().includes(searchLower) ||
                course.instructor_name.toLowerCase().includes(searchLower) ||
                course.tags.some(tag => tag.toLowerCase().includes(searchLower))
            );
        }

        // Apply level filter
        if (level) {
            filteredCourses = filteredCourses.filter(course => course.level === level);
        }

        // Apply tags filter
        if (tags) {
            const tagsArray = Array.isArray(tags) ? tags : [tags];
            filteredCourses = filteredCourses.filter(course =>
                tagsArray.some(tag => course.tags.includes(tag))
            );
        }

        // Apply category filter
        if (category) {
            filteredCourses = filteredCourses.filter(course => course.category === category);
        }

        // Apply sorting
        filteredCourses.sort((a, b) => {
            let aValue = a[sort];
            let bValue = b[sort];

            if (sort === 'created_at' || sort === 'updated_at') {
                aValue = new Date(aValue);
                bValue = new Date(bValue);
            }

            if (order === 'desc') {
                return bValue > aValue ? 1 : -1;
            } else {
                return aValue > bValue ? 1 : -1;
            }
        });

        const result = paginate(filteredCourses, parseInt(page), parseInt(limit));
        res.json(result);
    } catch (error) {
        console.error('Error fetching courses:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
});

app.get('/api/courses/recommended', authenticateToken, (req, res) => {
    try {
        const { limit = 6 } = req.query;

        // Simple recommendation: return courses the user hasn't enrolled in
        const userEnrollments = enrollments.filter(e => e.user_id === req.user.id);
        const enrolledCourseIds = userEnrollments.map(e => e.course_id);

        const recommendedCourses = courses
            .filter(course => !enrolledCourseIds.includes(course.id))
            .sort((a, b) => b.rating - a.rating)
            .slice(0, parseInt(limit));

        res.json(recommendedCourses);
    } catch (error) {
        console.error('Error fetching recommended courses:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
});

app.get('/api/courses/:id', (req, res) => {
    try {
        const course = courses.find(c => c.id === req.params.id);
        if (!course) {
            return res.status(404).json({ error: 'Course not found' });
        }

        // Add course lessons
        const courseLessons = lessons.filter(l => l.course_id === course.id);
        const courseQuizzes = quizzes.filter(q => q.course_id === course.id);
        const courseAssignments = assignments.filter(a => a.course_id === course.id);

        res.json({
            ...course,
            lessons: courseLessons,
            quizzes: courseQuizzes,
            assignments: courseAssignments
        });
    } catch (error) {
        console.error('Error fetching course:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
});

// Enrollment Routes
app.get('/api/enrollments/me', authenticateToken, (req, res) => {
    try {
        const userEnrollments = enrollments.filter(e => e.user_id === req.user.id);

        const enrichedEnrollments = userEnrollments.map(enrollment => {
            const course = courses.find(c => c.id === enrollment.course_id);
            return {
                ...enrollment,
                course
            };
        });

        res.json(enrichedEnrollments);
    } catch (error) {
        console.error('Error fetching enrollments:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
});

app.post('/api/enrollments', authenticateToken, (req, res) => {
    try {
        const { course_id } = req.body;

        if (!course_id) {
            return res.status(400).json({ error: 'Course ID is required' });
        }

        const course = courses.find(c => c.id === course_id);
        if (!course) {
            return res.status(404).json({ error: 'Course not found' });
        }

        const existingEnrollment = enrollments.find(
            e => e.user_id === req.user.id && e.course_id === course_id
        );

        if (existingEnrollment) {
            return res.status(409).json({ error: 'Already enrolled in this course' });
        }

        const newEnrollment = {
            id: uuidv4(),
            user_id: req.user.id,
            course_id,
            enrolled_at: new Date().toISOString(),
            status: 'active',
            progress_percent: 0,
            last_accessed_at: new Date().toISOString(),
            completion_date: null,
            certificate_url: null,
            current_lesson_id: null,
            watch_time_minutes: 0,
            quiz_scores: []
        };

        enrollments.push(newEnrollment);

        res.status(201).json({
            ...newEnrollment,
            course
        });
    } catch (error) {
        console.error('Error creating enrollment:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
});

// Lesson Routes
app.get('/api/courses/:courseId/lessons', authenticateToken, (req, res) => {
    try {
        const { courseId } = req.params;

        // Check if user is enrolled
        const enrollment = enrollments.find(
            e => e.user_id === req.user.id && e.course_id === courseId
        );

        if (!enrollment) {
            return res.status(403).json({ error: 'Not enrolled in this course' });
        }

        const courseLessons = lessons
            .filter(l => l.course_id === courseId)
            .sort((a, b) => a.order_index - b.order_index);

        res.json(courseLessons);
    } catch (error) {
        console.error('Error fetching lessons:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
});

app.get('/api/lessons/:id', authenticateToken, (req, res) => {
    try {
        const lesson = lessons.find(l => l.id === req.params.id);
        if (!lesson) {
            return res.status(404).json({ error: 'Lesson not found' });
        }

        // Check if user is enrolled in the course
        const enrollment = enrollments.find(
            e => e.user_id === req.user.id && e.course_id === lesson.course_id
        );

        if (!enrollment && !lesson.is_free) {
            return res.status(403).json({ error: 'Not enrolled in this course' });
        }

        res.json(lesson);
    } catch (error) {
        console.error('Error fetching lesson:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
});

// Quiz Routes
app.get('/api/quizzes/:id', authenticateToken, (req, res) => {
    try {
        const quiz = quizzes.find(q => q.id === req.params.id);
        if (!quiz) {
            return res.status(404).json({ error: 'Quiz not found' });
        }

        // Check if user is enrolled in the course
        const enrollment = enrollments.find(
            e => e.user_id === req.user.id && e.course_id === quiz.course_id
        );

        if (!enrollment) {
            return res.status(403).json({ error: 'Not enrolled in this course' });
        }

        res.json(quiz);
    } catch (error) {
        console.error('Error fetching quiz:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
});

app.post('/api/quizzes/:id/submit', authenticateToken, (req, res) => {
    try {
        const { answers } = req.body;
        const quiz = quizzes.find(q => q.id === req.params.id);

        if (!quiz) {
            return res.status(404).json({ error: 'Quiz not found' });
        }

        // Calculate score
        let correctAnswers = 0;
        const results = quiz.questions.map((question, index) => {
            const userAnswer = answers[index];
            const isCorrect = userAnswer === question.correct_answer;
            if (isCorrect) correctAnswers++;

            return {
                question_id: question.id,
                user_answer: userAnswer,
                correct_answer: question.correct_answer,
                is_correct: isCorrect,
                explanation: question.explanation
            };
        });

        const score = Math.round((correctAnswers / quiz.questions.length) * 100);
        const passed = score >= quiz.passing_score;

        // Update enrollment with quiz score
        const enrollment = enrollments.find(
            e => e.user_id === req.user.id && e.course_id === quiz.course_id
        );

        if (enrollment) {
            const existingScoreIndex = enrollment.quiz_scores.findIndex(
                s => s.quiz_id === quiz.id
            );

            const quizScore = {
                quiz_id: quiz.id,
                score,
                completed_at: new Date().toISOString()
            };

            if (existingScoreIndex >= 0) {
                enrollment.quiz_scores[existingScoreIndex] = quizScore;
            } else {
                enrollment.quiz_scores.push(quizScore);
            }
        }

        res.json({
            score,
            passed,
            results,
            passing_score: quiz.passing_score
        });
    } catch (error) {
        console.error('Error submitting quiz:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
});

// Discussion Routes
app.get('/api/courses/:courseId/discussions', authenticateToken, (req, res) => {
    try {
        const { courseId } = req.params;
        const { page = 1, limit = 10 } = req.query;

        const courseDiscussions = discussions
            .filter(d => d.course_id === courseId)
            .sort((a, b) => {
                // Pinned posts first, then by creation date
                if (a.is_pinned && !b.is_pinned) return -1;
                if (!a.is_pinned && b.is_pinned) return 1;
                return new Date(b.created_at) - new Date(a.created_at);
            });

        const result = paginate(courseDiscussions, parseInt(page), parseInt(limit));

        // Enrich with user data
        result.data = result.data.map(discussion => {
            const user = users.find(u => u.id === discussion.user_id);
            return {
                ...discussion,
                user: {
                    id: user.id,
                    display_name: user.display_name,
                    avatar_url: user.avatar_url
                }
            };
        });

        res.json(result);
    } catch (error) {
        console.error('Error fetching discussions:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
});

// Learning Goals Routes
app.get('/api/learning-goals/me', authenticateToken, (req, res) => {
    try {
        const userGoals = learningGoals.filter(g => g.user_id === req.user.id);
        res.json(userGoals);
    } catch (error) {
        console.error('Error fetching learning goals:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
});

// Certificates Routes
app.get('/api/certificates/me', authenticateToken, (req, res) => {
    try {
        const userCertificates = certificates.filter(c => c.user_id === req.user.id);

        const enrichedCertificates = userCertificates.map(cert => {
            const course = courses.find(c => c.id === cert.course_id);
            return {
                ...cert,
                course
            };
        });

        res.json(enrichedCertificates);
    } catch (error) {
        console.error('Error fetching certificates:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
});

// Health Check
app.get('/api/health', (req, res) => {
    res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// Error handling middleware
app.use((err, req, res, next) => {
    console.error('Unhandled error:', err);
    res.status(500).json({ error: 'Internal server error' });
});

// 404 handler
app.use('*', (req, res) => {
    res.status(404).json({ error: 'Endpoint not found' });
});

// Start server
app.listen(PORT, () => {
    console.log(`🚀 Mock server running on http://localhost:${PORT}`);
    console.log('📡 Available endpoints:');
    console.log('  POST /api/auth/login');
    console.log('  POST /api/auth/register');
    console.log('  POST /api/auth/refresh');
    console.log('  POST /api/auth/logout');
    console.log('  GET  /api/auth/me');
    console.log('  GET  /api/courses');
    console.log('  GET  /api/courses/recommended');
    console.log('  GET  /api/enrollments/me');
    console.log('  POST /api/enrollments');
    console.log('  GET  /api/learning-goals/me');
    console.log('  GET  /api/certificates/me');
    console.log('  GET  /api/health');
    console.log('');
    console.log('🔐 Test credentials:');
    console.log('  Email: student@example.com');
    console.log('  Password: password123');
    console.log('');
    console.log('💡 Press Ctrl+C to stop the server');
});

module.exports = app;
