# Scholaro Frontend Documentation

This document provides an overview of the Scholaro frontend architecture, components, and development guidelines.

## Architecture Overview

Scholaro's frontend is split into two separate React applications:

1. **Admin Panel**: For instructors and administrators to manage courses, users, and platform settings
2. **Student Panel**: For students to browse, enroll in, and consume course content

Both applications are built with:

- **React** with **TypeScript**
- **TailwindCSS** for styling
- **shadcn/ui** components (based on Radix UI)
- **React Router** for navigation
- **React Query** for data fetching
- **Zustand** for state management
- **React Hook Form** with **Zod** for form validation
- **Vite** as the build tool

## Application Structure

### Admin Panel

```
frontend/admin-panel/
  ├── src/
  │   ├── app/
  │   │   ├── providers.tsx     # Global providers (Auth, Query, etc.)
  │   │   └── router.tsx        # Route definitions
  │   ├── components/
  │   │   ├── layout/           # Layout components
  │   │   ├── shared/           # Shared components
  │   │   └── ui/               # UI primitives from shadcn/ui
  │   ├── lib/
  │   │   ├── api/              # API client and endpoints
  │   │   ├── hooks/            # Custom hooks
  │   │   └── utils.ts          # Utility functions
  │   ├── pages/                # Page components
  │   ├── store/                # Zustand stores
  │   ├── styles/               # Global styles
  │   └── types/                # TypeScript definitions
  ├── public/                   # Static assets
  ├── index.html                # HTML entry point
  ├── package.json              # Dependencies
  ├── tsconfig.json             # TypeScript configuration
  └── vite.config.ts            # Vite configuration
```

### Student Panel

```
frontend/student-panel/
  ├── src/
  │   ├── components/
  │   │   ├── layout/           # Layout components
  │   │   ├── shared/           # Shared components
  │   │   └── ui/               # UI primitives from shadcn/ui
  │   ├── hooks/                # Custom hooks
  │   ├── lib/
  │   │   ├── api/              # API client and endpoints
  │   │   └── utils.ts          # Utility functions
  │   ├── pages/                # Page components
  │   ├── store/                # Zustand stores
  │   ├── styles/               # Global styles
  │   └── types/                # TypeScript definitions
  ├── public/                   # Static assets
  ├── index.html                # HTML entry point
  ├── package.json              # Dependencies
  ├── tsconfig.json             # TypeScript configuration
  └── vite.config.ts            # Vite configuration
```

## Key Components

### Admin Panel

#### Layout Components

- **AdminLayout**: Main layout with header, sidebar, and content area
- **Header**: Top navigation bar with user menu, notifications, etc.
- **Sidebar**: Navigation menu with collapsible sections

#### Shared Components

- **DataTable**: Reusable table with sorting, filtering, and pagination
- **MetricCard**: Card for displaying analytics metrics
- **BulkActions**: Controls for performing actions on multiple items

#### Feature Components

- **CourseBuilder**: Multi-step form for creating courses
- **ContentEditor**: Rich text editor for lesson content
- **UserTable**: Advanced user management table
- **AnalyticsDashboard**: Charts and metrics display

### Student Panel

#### Layout Components

- **StudentLayout**: Main layout with header, sidebar, and content area
- **Header**: Top navigation with search, user menu, etc.
- **Sidebar**: Course navigation and progress tracking

#### Shared Components

- **CourseCard**: Card displaying course information
- **ProgressBar**: Visual progress indicator
- **MediaPlayer**: Video/audio player with progress tracking

#### Feature Components

- **CourseViewer**: Course content display with navigation
- **QuizEngine**: Interactive quiz taking interface
- **DiscussionThread**: Threaded discussion component
- **NotesTaking**: In-lesson note-taking functionality

## State Management

### Zustand Stores

#### Auth Store

```typescript
// store/auth.ts
import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface User {
  id: string;
  email: string;
  displayName: string;
  roles: string[];
}

interface AuthState {
  user: User | null;
  accessToken: string | null;
  refreshToken: string | null;
  isAuthenticated: boolean;
  login: (tokens: { accessToken: string; refreshToken: string }) => Promise<void>;
  logout: () => void;
  updateUser: (user: Partial<User>) => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      accessToken: null,
      refreshToken: null,
      isAuthenticated: false,
      
      login: async (tokens) => {
        // Implementation...
      },
      
      logout: () => {
        // Implementation...
      },
      
      updateUser: (userData) => {
        // Implementation...
      }
    }),
    {
      name: 'auth-storage',
      partialize: (state) => ({ 
        accessToken: state.accessToken,
        refreshToken: state.refreshToken,
        user: state.user
      })
    }
  )
);
```

#### UI Store

```typescript
// store/ui.ts
import { create } from 'zustand';

interface UIState {
  sidebarOpen: boolean;
  theme: 'light' | 'dark' | 'system';
  toggleSidebar: () => void;
  setSidebarOpen: (open: boolean) => void;
  setTheme: (theme: 'light' | 'dark' | 'system') => void;
}

export const useUIStore = create<UIState>((set) => ({
  sidebarOpen: true,
  theme: 'system',
  
  toggleSidebar: () => set((state) => ({ sidebarOpen: !state.sidebarOpen })),
  setSidebarOpen: (open) => set({ sidebarOpen: open }),
  setTheme: (theme) => set({ theme })
}));
```

## API Integration

### API Client

```typescript
// lib/api/client.ts
import axios from 'axios';
import { useAuthStore } from '@/store/auth';

const baseURL = import.meta.env.VITE_API_URL || 'http://localhost:8000';

export const apiClient = axios.create({
  baseURL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor for adding auth token
apiClient.interceptors.request.use(
  (config) => {
    const token = useAuthStore.getState().accessToken;
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Response interceptor for token refresh
apiClient.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;
    
    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;
      
      try {
        // Refresh token logic
        const refreshToken = useAuthStore.getState().refreshToken;
        const response = await axios.post(`${baseURL}/api/v1/auth/refresh`, {
          refresh_token: refreshToken
        });
        
        const { access_token, refresh_token } = response.data;
        useAuthStore.getState().login({ 
          accessToken: access_token, 
          refreshToken: refresh_token 
        });
        
        return apiClient(originalRequest);
      } catch (refreshError) {
        useAuthStore.getState().logout();
        return Promise.reject(refreshError);
      }
    }
    
    return Promise.reject(error);
  }
);
```

### API Hooks with React Query

```typescript
// lib/hooks/useCourses.ts
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { apiClient } from '@/lib/api/client';
import type { Course, CourseCreateInput } from '@/types';

export function useCoursesQuery(params = {}) {
  return useQuery({
    queryKey: ['courses', params],
    queryFn: async () => {
      const response = await apiClient.get('/api/v1/courses', { params });
      return response.data;
    }
  });
}

export function useCourseQuery(courseId: string) {
  return useQuery({
    queryKey: ['courses', courseId],
    queryFn: async () => {
      const response = await apiClient.get(`/api/v1/courses/${courseId}`);
      return response.data;
    },
    enabled: !!courseId
  });
}

export function useCreateCourseMutation() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (courseData: CourseCreateInput) => {
      const response = await apiClient.post('/api/v1/courses', courseData);
      return response.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['courses'] });
    }
  });
}
```

## Routing

### Admin Panel Router

```typescript
// app/router.tsx
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import { AdminLayout } from '@/components/layout/AdminLayout';
import { ProtectedRoute } from '@/components/ProtectedRoute';

// Pages
import { Dashboard } from '@/pages/Dashboard';
import { CoursesPage } from '@/pages/courses/CoursesPage';
import { CourseDetailPage } from '@/pages/courses/CourseDetailPage';
import { UsersPage } from '@/pages/users/UsersPage';
import { Login } from '@/pages/auth/Login';

const router = createBrowserRouter([
  {
    path: '/login',
    element: <Login />
  },
  {
    path: '/',
    element: (
      <ProtectedRoute>
        <AdminLayout />
      </ProtectedRoute>
    ),
    children: [
      {
        path: '/',
        element: <Dashboard />
      },
      {
        path: '/courses',
        element: <CoursesPage />
      },
      {
        path: '/courses/:courseId',
        element: <CourseDetailPage />
      },
      {
        path: '/users',
        element: <UsersPage />
      }
      // Additional routes...
    ]
  }
]);

export function Router() {
  return <RouterProvider router={router} />;
}
```

## Forms and Validation

Using React Hook Form with Zod for validation:

```typescript
// components/courses/CourseForm.tsx
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Select } from '@/components/ui/select';

const courseSchema = z.object({
  title: z.string().min(3, 'Title must be at least 3 characters'),
  summary: z.string().min(10, 'Summary must be at least 10 characters'),
  description: z.string().optional(),
  level: z.enum(['beginner', 'intermediate', 'advanced']),
  language: z.string().min(2, 'Language code is required'),
  tags: z.array(z.string()).optional()
});

type CourseFormValues = z.infer<typeof courseSchema>;

interface CourseFormProps {
  initialValues?: Partial<CourseFormValues>;
  onSubmit: (data: CourseFormValues) => void;
  isSubmitting?: boolean;
}

export function CourseForm({ initialValues, onSubmit, isSubmitting }: CourseFormProps) {
  const {
    register,
    handleSubmit,
    formState: { errors }
  } = useForm<CourseFormValues>({
    resolver: zodResolver(courseSchema),
    defaultValues: initialValues || {
      title: '',
      summary: '',
      description: '',
      level: 'beginner',
      language: 'en',
      tags: []
    }
  });

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      <div className="space-y-2">
        <label htmlFor="title" className="text-sm font-medium">
          Course Title
        </label>
        <Input
          id="title"
          {...register('title')}
          placeholder="Introduction to React"
          error={errors.title?.message}
        />
      </div>
      
      <div className="space-y-2">
        <label htmlFor="summary" className="text-sm font-medium">
          Summary
        </label>
        <Textarea
          id="summary"
          {...register('summary')}
          placeholder="A brief overview of the course"
          error={errors.summary?.message}
        />
      </div>
      
      <div className="space-y-2">
        <label htmlFor="level" className="text-sm font-medium">
          Level
        </label>
        <Select
          id="level"
          {...register('level')}
          options={[
            { value: 'beginner', label: 'Beginner' },
            { value: 'intermediate', label: 'Intermediate' },
            { value: 'advanced', label: 'Advanced' }
          ]}
          error={errors.level?.message}
        />
      </div>
      
      <Button type="submit" disabled={isSubmitting}>
        {isSubmitting ? 'Saving...' : 'Save Course'}
      </Button>
    </form>
  );
}
```

## Styling with TailwindCSS

Scholaro uses TailwindCSS for styling, with a custom theme configuration:

```javascript
// tailwind.config.js
const { fontFamily } = require('tailwindcss/defaultTheme');

/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: ['class'],
  content: ['./src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    container: {
      center: true,
      padding: '2rem',
      screens: {
        '2xl': '1400px',
      },
    },
    extend: {
      colors: {
        border: 'hsl(var(--border))',
        input: 'hsl(var(--input))',
        ring: 'hsl(var(--ring))',
        background: 'hsl(var(--background))',
        foreground: 'hsl(var(--foreground))',
        primary: {
          DEFAULT: 'hsl(var(--primary))',
          foreground: 'hsl(var(--primary-foreground))',
        },
        secondary: {
          DEFAULT: 'hsl(var(--secondary))',
          foreground: 'hsl(var(--secondary-foreground))',
        },
        destructive: {
          DEFAULT: 'hsl(var(--destructive))',
          foreground: 'hsl(var(--destructive-foreground))',
        },
        muted: {
          DEFAULT: 'hsl(var(--muted))',
          foreground: 'hsl(var(--muted-foreground))',
        },
        accent: {
          DEFAULT: 'hsl(var(--accent))',
          foreground: 'hsl(var(--accent-foreground))',
        },
        popover: {
          DEFAULT: 'hsl(var(--popover))',
          foreground: 'hsl(var(--popover-foreground))',
        },
        card: {
          DEFAULT: 'hsl(var(--card))',
          foreground: 'hsl(var(--card-foreground))',
        },
      },
      borderRadius: {
        lg: 'var(--radius)',
        md: 'calc(var(--radius) - 2px)',
        sm: 'calc(var(--radius) - 4px)',
      },
      fontFamily: {
        sans: ['var(--font-sans)', ...fontFamily.sans],
      },
      keyframes: {
        // Animation keyframes...
      },
      animation: {
        // Animations...
      },
    },
  },
  plugins: [require('tailwindcss-animate')],
};
```

## Development Guidelines

### Component Structure

1. **Atomic Design Principles**:
   - Atoms: Basic UI components (Button, Input, etc.)
   - Molecules: Combinations of atoms (Form fields, cards)
   - Organisms: Complex UI sections (Navigation, data tables)
   - Templates: Page layouts
   - Pages: Complete views

2. **Component File Structure**:
   ```
   ComponentName/
   ├── index.ts            # Re-export
   ├── ComponentName.tsx   # Component implementation
   ├── ComponentName.test.tsx  # Tests
   └── useComponentName.ts  # Component-specific hooks (if needed)
   ```

### Code Style

1. **Functional Components**:
   - Use functional components with hooks
   - Prefer named exports over default exports

2. **TypeScript**:
   - Define interfaces for props
   - Use type inference where possible
   - Export types for reuse

3. **Imports**:
   - Group imports by:
     1. React and libraries
     2. Components
     3. Hooks
     4. Utils/helpers
     5. Types
     6. Assets

### Performance Optimization

1. **Memoization**:
   - Use `useMemo` for expensive computations
   - Use `useCallback` for functions passed to child components
   - Use `memo` for components that re-render frequently

2. **Code Splitting**:
   - Use dynamic imports for large components
   - Lazy load routes

3. **Bundle Size**:
   - Monitor bundle size with build reports
   - Use tree-shaking friendly imports

## Testing

### Component Testing

Using Vitest and React Testing Library:

```typescript
// components/Button.test.tsx
import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import { Button } from './Button';

describe('Button', () => {
  it('renders correctly', () => {
    render(<Button>Click me</Button>);
    expect(screen.getByText('Click me')).toBeInTheDocument();
  });

  it('calls onClick when clicked', () => {
    const handleClick = vi.fn();
    render(<Button onClick={handleClick}>Click me</Button>);
    fireEvent.click(screen.getByText('Click me'));
    expect(handleClick).toHaveBeenCalledTimes(1);
  });

  it('can be disabled', () => {
    const handleClick = vi.fn();
    render(<Button disabled onClick={handleClick}>Click me</Button>);
    fireEvent.click(screen.getByText('Click me'));
    expect(handleClick).not.toHaveBeenCalled();
    expect(screen.getByText('Click me')).toBeDisabled();
  });
});
```

### Hook Testing

```typescript
// hooks/useCounter.test.ts
import { renderHook, act } from '@testing-library/react-hooks';
import { describe, it, expect } from 'vitest';
import { useCounter } from './useCounter';

describe('useCounter', () => {
  it('should initialize with default value', () => {
    const { result } = renderHook(() => useCounter());
    expect(result.current.count).toBe(0);
  });

  it('should initialize with provided value', () => {
    const { result } = renderHook(() => useCounter(10));
    expect(result.current.count).toBe(10);
  });

  it('should increment the counter', () => {
    const { result } = renderHook(() => useCounter());
    act(() => {
      result.current.increment();
    });
    expect(result.current.count).toBe(1);
  });

  it('should decrement the counter', () => {
    const { result } = renderHook(() => useCounter(5));
    act(() => {
      result.current.decrement();
    });
    expect(result.current.count).toBe(4);
  });
});
```

## Deployment

### Build Process

```bash
# Build for production
npm run build

# Preview the build
npm run preview
```

The build process:
1. Compiles TypeScript
2. Bundles with Vite
3. Optimizes assets
4. Generates static files in the `dist` directory

### Environment Configuration

Environment variables are managed through `.env` files:

- `.env`: Default values, committed to repository
- `.env.local`: Local overrides, not committed
- `.env.production`: Production values, not committed

Variables must be prefixed with `VITE_` to be exposed to the frontend:

```
VITE_API_URL=https://api.scholaro.example.com
VITE_ENVIRONMENT=production
VITE_ANALYTICS_ID=UA-XXXXXXXXX-X
```

### Docker Deployment

The frontend applications are containerized using Docker:

```dockerfile
# Dockerfile
FROM node:18-alpine as build

WORKDIR /app

COPY package*.json ./
RUN npm ci

COPY . .
RUN npm run build

FROM nginx:alpine

COPY --from=build /app/dist /usr/share/nginx/html
COPY nginx.conf /etc/nginx/conf.d/default.conf

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
```

## Accessibility

Scholaro follows WCAG 2.1 AA standards:

1. **Semantic HTML**: Use appropriate HTML elements
2. **ARIA attributes**: Add when necessary
3. **Keyboard navigation**: Ensure all interactive elements are keyboard accessible
4. **Focus management**: Visible focus indicators and logical tab order
5. **Color contrast**: Meet minimum contrast requirements
6. **Screen reader support**: Test with screen readers

## Internationalization

Using `react-i18next` for translations:

```typescript
// i18n.ts
import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import Backend from 'i18next-http-backend';
import LanguageDetector from 'i18next-browser-languagedetector';

i18n
  .use(Backend)
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    fallbackLng: 'en',
    debug: process.env.NODE_ENV === 'development',
    interpolation: {
      escapeValue: false,
    },
    backend: {
      loadPath: '/locales/{{lng}}/{{ns}}.json',
    }
  });

export default i18n;
```

Usage in components:

```tsx
import { useTranslation } from 'react-i18next';

function MyComponent() {
  const { t } = useTranslation();
  
  return (
    <div>
      <h1>{t('welcome.title')}</h1>
      <p>{t('welcome.description')}</p>
    </div>
  );
}
```

## Resources

- [React Documentation](https://react.dev/)
- [TypeScript Documentation](https://www.typescriptlang.org/docs/)
- [TailwindCSS Documentation](https://tailwindcss.com/docs)
- [shadcn/ui Documentation](https://ui.shadcn.com/)
- [React Query Documentation](https://tanstack.com/query/latest)
- [Zustand Documentation](https://github.com/pmndrs/zustand)
- [React Hook Form Documentation](https://react-hook-form.com/)
