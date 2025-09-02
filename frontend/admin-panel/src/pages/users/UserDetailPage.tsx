import React from 'react';
import { useParams } from 'react-router-dom';

export function UserDetailPage() {
    const { id } = useParams();

    return (
        <div className="space-y-6">
            <h1 className="text-3xl font-bold tracking-tight">User Details</h1>
            <p>User ID: {id}</p>
            <p className="text-muted-foreground">User detail page coming soon...</p>
        </div>
    );
}
