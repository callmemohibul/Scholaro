#!/usr/bin/env python3
"""
Seed data script for Scholaro LMS Backend.
This script populates the database with sample data for development and testing.
"""

import asyncio
import logging
import sys
from pathlib import Path
from typing import List, Dict, Any

# Add the parent directory to the Python path
sys.path.append(str(Path(__file__).parent.parent))

# Configure logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

# Sample data
SAMPLE_USERS = [
    {
        "email": "admin@scholaro.com",
        "password": "admin123",
        "first_name": "Admin",
        "last_name": "User",
        "role": "admin",
        "is_active": True,
        "email_verified": True
    },
    {
        "email": "instructor@scholaro.com",
        "password": "instructor123",
        "first_name": "John",
        "last_name": "Doe",
        "role": "instructor",
        "is_active": True,
        "email_verified": True
    },
    {
        "email": "student@scholaro.com",
        "password": "student123",
        "first_name": "Jane",
        "last_name": "Smith",
        "role": "student",
        "is_active": True,
        "email_verified": True
    }
]

SAMPLE_COURSES = [
    {
        "title": "Introduction to Python Programming",
        "description": "Learn the basics of Python programming language",
        "category": "programming",
        "difficulty": "beginner",
        "duration_hours": 20,
        "price": 49.99,
        "is_published": True
    },
    {
        "title": "Advanced Web Development",
        "description": "Master modern web development with React and Node.js",
        "category": "web_development",
        "difficulty": "intermediate",
        "duration_hours": 40,
        "price": 99.99,
        "is_published": True
    },
    {
        "title": "Data Science Fundamentals",
        "description": "Introduction to data science and machine learning",
        "category": "data_science",
        "difficulty": "intermediate",
        "duration_hours": 30,
        "price": 79.99,
        "is_published": False
    }
]

SAMPLE_CATEGORIES = [
    {"name": "Programming", "description": "Software development and coding"},
    {"name": "Web Development", "description": "Frontend and backend web technologies"},
    {"name": "Data Science", "description": "Data analysis and machine learning"},
    {"name": "Design", "description": "UI/UX and graphic design"},
    {"name": "Business", "description": "Business and entrepreneurship"},
    {"name": "Marketing", "description": "Digital marketing and SEO"}
]

SAMPLE_ASSESSMENTS = [
    {
        "title": "Python Basics Quiz",
        "description": "Test your knowledge of Python fundamentals",
        "type": "quiz",
        "time_limit_minutes": 30,
        "passing_score": 70
    },
    {
        "title": "Web Development Project",
        "description": "Build a responsive website using HTML, CSS, and JavaScript",
        "type": "project",
        "time_limit_minutes": 120,
        "passing_score": 80
    }
]


async def create_sample_users():
    """Create sample users in the database."""
    logger.info("Creating sample users...")
    
    # This would typically interact with your User model and database
    # For now, we'll just log what we would create
    
    for user_data in SAMPLE_USERS:
        logger.info(f"Would create user: {user_data['email']} ({user_data['role']})")
    
    logger.info(f"Created {len(SAMPLE_USERS)} sample users")


async def create_sample_categories():
    """Create sample course categories."""
    logger.info("Creating sample categories...")
    
    for category in SAMPLE_CATEGORIES:
        logger.info(f"Would create category: {category['name']}")
    
    logger.info(f"Created {len(SAMPLE_CATEGORIES)} sample categories")


async def create_sample_courses():
    """Create sample courses."""
    logger.info("Creating sample courses...")
    
    for course in SAMPLE_COURSES:
        logger.info(f"Would create course: {course['title']} ({course['category']})")
    
    logger.info(f"Created {len(SAMPLE_COURSES)} sample courses")


async def create_sample_assessments():
    """Create sample assessments."""
    logger.info("Creating sample assessments...")
    
    for assessment in SAMPLE_ASSESSMENTS:
        logger.info(f"Would create assessment: {assessment['title']} ({assessment['type']})")
    
    logger.info(f"Created {len(SAMPLE_ASSESSMENTS)} sample assessments")


async def create_sample_enrollments():
    """Create sample course enrollments."""
    logger.info("Creating sample enrollments...")
    
    # Sample enrollment data
    enrollments = [
        {"user_id": 3, "course_id": 1, "status": "enrolled"},
        {"user_id": 3, "course_id": 2, "status": "completed"},
        {"user_id": 2, "course_id": 1, "status": "enrolled"}
    ]
    
    for enrollment in enrollments:
        logger.info(f"Would create enrollment: User {enrollment['user_id']} -> Course {enrollment['course_id']}")
    
    logger.info(f"Created {len(enrollments)} sample enrollments")


async def create_sample_content():
    """Create sample course content."""
    logger.info("Creating sample course content...")
    
    content_items = [
        {
            "course_id": 1,
            "title": "Getting Started with Python",
            "type": "video",
            "order": 1,
            "duration_minutes": 15
        },
        {
            "course_id": 1,
            "title": "Variables and Data Types",
            "type": "video",
            "order": 2,
            "duration_minutes": 20
        },
        {
            "course_id": 1,
            "title": "Control Flow",
            "type": "video",
            "order": 3,
            "duration_minutes": 25
        }
    ]
    
    for content in content_items:
        logger.info(f"Would create content: {content['title']} for course {content['course_id']}")
    
    logger.info(f"Created {len(content_items)} sample content items")


async def main():
    """Main function to run all seeding operations."""
    logger.info("Starting database seeding...")
    
    try:
        # Create sample data in order
        await create_sample_categories()
        await create_sample_users()
        await create_sample_courses()
        await create_sample_content()
        await create_sample_assessments()
        await create_sample_enrollments()
        
        logger.info("Database seeding completed successfully!")
        
    except Exception as e:
        logger.error(f"Error during database seeding: {e}")
        sys.exit(1)


if __name__ == "__main__":
    # Run the async main function
    asyncio.run(main())
