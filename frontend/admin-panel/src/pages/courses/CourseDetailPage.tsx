import React from 'react';
import { useParams } from 'react-router-dom';

export function CourseDetailPage() {
    const { id } = useParams();

    return (
        <div className="space-y-6">
            <h1 className="text-3xl font-bold tracking-tight">Course Details</h1>
            <p>Course ID: {id}</p>
            <p className="text-muted-foreground">Course detail page coming soon...</p>
        </div>
    );
}
