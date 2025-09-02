# Scholaro API Reference

This document provides a reference for the Scholaro API endpoints. For interactive API documentation, visit `/docs` or `/redoc` when the API server is running.

## API Overview

The Scholaro API follows RESTful principles and uses JSON for request and response bodies. All API endpoints are prefixed with `/api/v1`.

- **Base URL**: `https://api.scholaro.example.com` (production) or `http://localhost:8000` (development)
- **Authentication**: JWT tokens via `Authorization: Bearer <token>` header
- **Rate Limiting**: 100 requests per minute per IP address
- **Pagination**: Cursor-based pagination with `after` and `limit` query parameters

## Authentication

### Login

```
POST /api/v1/auth/login
```

Request:
```json
{
  "email": "user@example.com",
  "password": "password123"
}
```

Response:
```json
{
  "access_token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "refresh_token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "token_type": "bearer",
  "expires_in": 900
}
```

### Refresh Token

```
POST /api/v1/auth/refresh
```

Request:
```json
{
  "refresh_token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

Response:
```json
{
  "access_token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "refresh_token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "token_type": "bearer",
  "expires_in": 900
}
```

### Logout

```
POST /api/v1/auth/logout
```

Request:
```json
{
  "refresh_token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

Response:
```json
{
  "message": "Successfully logged out"
}
```

## Users

### Get Current User

```
GET /api/v1/users/me
```

Response:
```json
{
  "id": "123e4567-e89b-12d3-a456-426614174000",
  "email": "user@example.com",
  "display_name": "John Doe",
  "avatar_url": "https://example.com/avatar.jpg",
  "roles": ["student"],
  "org_id": "123e4567-e89b-12d3-a456-426614174001"
}
```

### Update User Profile

```
PATCH /api/v1/users/me
```

Request:
```json
{
  "display_name": "John Smith",
  "avatar_url": "https://example.com/new-avatar.jpg"
}
```

Response:
```json
{
  "id": "123e4567-e89b-12d3-a456-426614174000",
  "email": "user@example.com",
  "display_name": "John Smith",
  "avatar_url": "https://example.com/new-avatar.jpg",
  "roles": ["student"],
  "org_id": "123e4567-e89b-12d3-a456-426614174001"
}
```

### List Users (Admin)

```
GET /api/v1/users?limit=10&after=user_id
```

Response:
```json
{
  "items": [
    {
      "id": "123e4567-e89b-12d3-a456-426614174000",
      "email": "user1@example.com",
      "display_name": "User One",
      "roles": ["student"],
      "created_at": "2023-01-01T12:00:00Z"
    },
    {
      "id": "123e4567-e89b-12d3-a456-426614174002",
      "email": "user2@example.com",
      "display_name": "User Two",
      "roles": ["instructor"],
      "created_at": "2023-01-02T12:00:00Z"
    }
  ],
  "total": 100,
  "next_cursor": "123e4567-e89b-12d3-a456-426614174002"
}
```

## Courses

### List Courses

```
GET /api/v1/courses?limit=10&after=course_id
```

Response:
```json
{
  "items": [
    {
      "id": "123e4567-e89b-12d3-a456-426614174010",
      "title": "Introduction to Python",
      "summary": "Learn Python programming from scratch",
      "thumbnail_url": "https://example.com/python.jpg",
      "owner": {
        "id": "123e4567-e89b-12d3-a456-426614174000",
        "display_name": "John Doe"
      },
      "published_at": "2023-01-01T12:00:00Z"
    },
    {
      "id": "123e4567-e89b-12d3-a456-426614174011",
      "title": "Advanced JavaScript",
      "summary": "Master JavaScript and modern frameworks",
      "thumbnail_url": "https://example.com/js.jpg",
      "owner": {
        "id": "123e4567-e89b-12d3-a456-426614174002",
        "display_name": "Jane Smith"
      },
      "published_at": "2023-01-02T12:00:00Z"
    }
  ],
  "total": 50,
  "next_cursor": "123e4567-e89b-12d3-a456-426614174011"
}
```

### Get Course Details

```
GET /api/v1/courses/{course_id}
```

Response:
```json
{
  "id": "123e4567-e89b-12d3-a456-426614174010",
  "title": "Introduction to Python",
  "summary": "Learn Python programming from scratch",
  "description": "This course covers Python basics, data structures, and more...",
  "thumbnail_url": "https://example.com/python.jpg",
  "owner": {
    "id": "123e4567-e89b-12d3-a456-426614174000",
    "display_name": "John Doe"
  },
  "modules": [
    {
      "id": "123e4567-e89b-12d3-a456-426614174020",
      "title": "Getting Started",
      "position": 1,
      "lessons": [
        {
          "id": "123e4567-e89b-12d3-a456-426614174030",
          "title": "Installation and Setup",
          "duration_sec": 600,
          "position": 1,
          "is_preview": true
        },
        {
          "id": "123e4567-e89b-12d3-a456-426614174031",
          "title": "Basic Syntax",
          "duration_sec": 900,
          "position": 2,
          "is_preview": false
        }
      ]
    }
  ],
  "published_at": "2023-01-01T12:00:00Z",
  "level": "beginner",
  "language": "en",
  "tags": ["python", "programming", "beginner"]
}
```

### Create Course (Instructor/Admin)

```
POST /api/v1/courses
```

Request:
```json
{
  "title": "Data Science Fundamentals",
  "summary": "Introduction to data science concepts",
  "description": "This course covers statistics, data visualization, and machine learning basics...",
  "level": "intermediate",
  "language": "en",
  "tags": ["data-science", "statistics", "python"]
}
```

Response:
```json
{
  "id": "123e4567-e89b-12d3-a456-426614174012",
  "title": "Data Science Fundamentals",
  "summary": "Introduction to data science concepts",
  "description": "This course covers statistics, data visualization, and machine learning basics...",
  "owner": {
    "id": "123e4567-e89b-12d3-a456-426614174000",
    "display_name": "John Doe"
  },
  "created_at": "2023-03-01T12:00:00Z",
  "published_at": null,
  "level": "intermediate",
  "language": "en",
  "tags": ["data-science", "statistics", "python"]
}
```

### Update Course (Owner/Admin)

```
PATCH /api/v1/courses/{course_id}
```

Request:
```json
{
  "title": "Data Science Foundations",
  "summary": "Updated summary for the course"
}
```

Response:
```json
{
  "id": "123e4567-e89b-12d3-a456-426614174012",
  "title": "Data Science Foundations",
  "summary": "Updated summary for the course",
  "description": "This course covers statistics, data visualization, and machine learning basics...",
  "owner": {
    "id": "123e4567-e89b-12d3-a456-426614174000",
    "display_name": "John Doe"
  },
  "created_at": "2023-03-01T12:00:00Z",
  "updated_at": "2023-03-02T14:30:00Z",
  "published_at": null,
  "level": "intermediate",
  "language": "en",
  "tags": ["data-science", "statistics", "python"]
}
```

### Publish Course (Owner/Admin)

```
POST /api/v1/courses/{course_id}/publish
```

Response:
```json
{
  "id": "123e4567-e89b-12d3-a456-426614174012",
  "title": "Data Science Foundations",
  "published_at": "2023-03-02T15:00:00Z",
  "status": "published"
}
```

## Enrollments

### Enroll in Course

```
POST /api/v1/enrollments
```

Request:
```json
{
  "course_id": "123e4567-e89b-12d3-a456-426614174010"
}
```

Response:
```json
{
  "id": "123e4567-e89b-12d3-a456-426614174040",
  "user_id": "123e4567-e89b-12d3-a456-426614174000",
  "course_id": "123e4567-e89b-12d3-a456-426614174010",
  "status": "active",
  "enrolled_at": "2023-03-03T10:00:00Z"
}
```

### List User Enrollments

```
GET /api/v1/enrollments?user_id={user_id}
```

Response:
```json
{
  "items": [
    {
      "id": "123e4567-e89b-12d3-a456-426614174040",
      "course": {
        "id": "123e4567-e89b-12d3-a456-426614174010",
        "title": "Introduction to Python",
        "thumbnail_url": "https://example.com/python.jpg"
      },
      "status": "active",
      "enrolled_at": "2023-03-03T10:00:00Z",
      "progress": {
        "percent": 25,
        "last_viewed_at": "2023-03-04T14:30:00Z"
      }
    }
  ],
  "total": 1
}
```

## Lessons

### Get Lesson Details

```
GET /api/v1/lessons/{lesson_id}
```

Response:
```json
{
  "id": "123e4567-e89b-12d3-a456-426614174030",
  "title": "Installation and Setup",
  "content_md": "# Installation\n\nFollow these steps to install Python...",
  "duration_sec": 600,
  "position": 1,
  "module_id": "123e4567-e89b-12d3-a456-426614174020",
  "course_id": "123e4567-e89b-12d3-a456-426614174010",
  "is_preview": true,
  "assets": [
    {
      "id": "123e4567-e89b-12d3-a456-426614174050",
      "kind": "video",
      "url": "https://example.com/videos/python-install.mp4",
      "mime_type": "video/mp4",
      "duration_sec": 540
    },
    {
      "id": "123e4567-e89b-12d3-a456-426614174051",
      "kind": "document",
      "url": "https://example.com/docs/python-cheatsheet.pdf",
      "mime_type": "application/pdf"
    }
  ]
}
```

### Create Lesson (Instructor/Admin)

```
POST /api/v1/modules/{module_id}/lessons
```

Request:
```json
{
  "title": "Variables and Data Types",
  "content_md": "# Variables\n\nIn Python, variables are...",
  "duration_sec": 720,
  "position": 3,
  "is_preview": false
}
```

Response:
```json
{
  "id": "123e4567-e89b-12d3-a456-426614174032",
  "title": "Variables and Data Types",
  "content_md": "# Variables\n\nIn Python, variables are...",
  "duration_sec": 720,
  "position": 3,
  "module_id": "123e4567-e89b-12d3-a456-426614174020",
  "course_id": "123e4567-e89b-12d3-a456-426614174010",
  "is_preview": false,
  "created_at": "2023-03-05T09:00:00Z"
}
```

## Progress Tracking

### Update Progress

```
POST /api/v1/progress
```

Request:
```json
{
  "lesson_id": "123e4567-e89b-12d3-a456-426614174030",
  "percent": 100
}
```

Response:
```json
{
  "user_id": "123e4567-e89b-12d3-a456-426614174000",
  "course_id": "123e4567-e89b-12d3-a456-426614174010",
  "lesson_id": "123e4567-e89b-12d3-a456-426614174030",
  "percent": 100,
  "last_viewed_at": "2023-03-05T10:30:00Z",
  "course_progress": {
    "percent": 50,
    "completed_lessons": 1,
    "total_lessons": 2
  }
}
```

### Get Course Progress

```
GET /api/v1/progress/{course_id}
```

Response:
```json
{
  "course_id": "123e4567-e89b-12d3-a456-426614174010",
  "percent": 50,
  "completed_lessons": 1,
  "total_lessons": 2,
  "lessons": [
    {
      "id": "123e4567-e89b-12d3-a456-426614174030",
      "title": "Installation and Setup",
      "percent": 100,
      "last_viewed_at": "2023-03-05T10:30:00Z"
    },
    {
      "id": "123e4567-e89b-12d3-a456-426614174031",
      "title": "Basic Syntax",
      "percent": 0,
      "last_viewed_at": null
    }
  ]
}
```

## Assessments

### Get Quiz

```
GET /api/v1/quizzes/{quiz_id}
```

Response:
```json
{
  "id": "123e4567-e89b-12d3-a456-426614174060",
  "title": "Python Basics Quiz",
  "lesson_id": "123e4567-e89b-12d3-a456-426614174031",
  "course_id": "123e4567-e89b-12d3-a456-426614174010",
  "questions": [
    {
      "id": "123e4567-e89b-12d3-a456-426614174070",
      "type": "multiple_choice",
      "prompt": "What is the correct way to create a variable in Python?",
      "options": [
        "var x = 5;",
        "x = 5",
        "int x = 5;",
        "x := 5"
      ],
      "points": 10
    }
  ],
  "settings": {
    "time_limit_sec": 600,
    "passing_score": 70,
    "max_attempts": 3
  }
}
```

### Submit Quiz

```
POST /api/v1/quizzes/{quiz_id}/submit
```

Request:
```json
{
  "answers": [
    {
      "question_id": "123e4567-e89b-12d3-a456-426614174070",
      "selected_option": 1
    }
  ]
}
```

Response:
```json
{
  "submission_id": "123e4567-e89b-12d3-a456-426614174080",
  "quiz_id": "123e4567-e89b-12d3-a456-426614174060",
  "user_id": "123e4567-e89b-12d3-a456-426614174000",
  "score": 100,
  "passed": true,
  "submitted_at": "2023-03-06T11:00:00Z",
  "results": [
    {
      "question_id": "123e4567-e89b-12d3-a456-426614174070",
      "selected_option": 1,
      "correct": true,
      "points_earned": 10
    }
  ]
}
```

## Error Handling

All API errors follow the RFC7807 Problem Details standard:

```json
{
  "type": "https://api.scholaro.example.com/errors/validation-error",
  "title": "Validation Error",
  "status": 400,
  "detail": "The request contains invalid parameters",
  "instance": "/api/v1/courses",
  "errors": {
    "title": ["Title is required"]
  }
}
```

Common error status codes:

- `400 Bad Request`: Invalid input parameters
- `401 Unauthorized`: Missing or invalid authentication
- `403 Forbidden`: Insufficient permissions
- `404 Not Found`: Resource not found
- `409 Conflict`: Resource conflict (e.g., duplicate entry)
- `422 Unprocessable Entity`: Semantic validation errors
- `429 Too Many Requests`: Rate limit exceeded
- `500 Internal Server Error`: Server-side error

## Webhooks

Scholaro can send webhook notifications for various events. Configure webhooks in the admin panel.

Example webhook payload:

```json
{
  "event": "enrollment.created",
  "timestamp": "2023-03-03T10:00:00Z",
  "data": {
    "enrollment_id": "123e4567-e89b-12d3-a456-426614174040",
    "user_id": "123e4567-e89b-12d3-a456-426614174000",
    "course_id": "123e4567-e89b-12d3-a456-426614174010"
  }
}
```

Each webhook request includes an `X-Scholaro-Signature` header with an HMAC-SHA256 signature for verification.

## API Versioning

The API is versioned using URL path prefixes (e.g., `/api/v1`). When breaking changes are introduced, a new version will be created while maintaining backward compatibility for a reasonable period.
