# Scholaro Student Frontend

A modern React-based Student Portal for the Scholaro Learning Management System.

## 🚀 Features

- **Modern Stack**: React 18 + TypeScript + TailwindCSS
- **Authentication**: JWT-based auth with refresh tokens
- **State Management**: Zustand for global state
- **Data Fetching**: React Query with cursor-based pagination
- **UI Components**: shadcn/ui + Radix primitives
- **Responsive Design**: Mobile-first approach
- **Accessibility**: WCAG 2.1 AA compliant
- **Type Safety**: Comprehensive TypeScript coverage

## 📁 Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── ui/             # shadcn/ui components
│   ├── layout/         # Layout components (Header, Sidebar, etc.)
│   └── shared/         # Shared components (CourseCard, etc.)
├── pages/              # Page components
│   ├── auth/           # Authentication pages
│   └── ...             # Other pages
├── lib/                # Utilities and configurations
│   ├── api/            # API client and endpoints
│   ├── utils.ts        # Utility functions
│   └── query.ts        # React Query configuration
├── store/              # Zustand stores
├── hooks/              # Custom React hooks
├── types/              # TypeScript type definitions
└── styles/             # Global styles
```

## 🛠️ Development

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Getting Started

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Set up environment variables**
   ```bash
   cp env.example .env
   # Edit .env with your configuration
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```

   The app will be available at `http://localhost:3000`

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint
- `npm run type-check` - Run TypeScript type checking

## 🏗️ Architecture

### State Management
- **Auth State**: Managed with Zustand, persisted to localStorage
- **UI State**: Theme, sidebar, toasts, media player state
- **Server State**: Managed with React Query for caching and synchronization

### API Integration
- **Typed Client**: Axios-based client with automatic token management
- **Cursor Pagination**: Implemented for scalable data fetching
- **Error Handling**: Centralized error handling with user-friendly messages

### Routing
- **Protected Routes**: Authentication-required pages
- **Public Routes**: Login, register, etc.
- **Route Guards**: Automatic redirects based on auth state

### Accessibility
- **Keyboard Navigation**: Full keyboard accessibility
- **Screen Readers**: Proper ARIA labels and semantic HTML
- **Focus Management**: Logical focus flow
- **High Contrast**: Support for high contrast mode
- **Reduced Motion**: Respects user's motion preferences

## 🎨 Styling

### Design System
- **Colors**: CSS custom properties for theming
- **Typography**: Consistent font scales and weights
- **Spacing**: Tailwind's spacing scale
- **Components**: shadcn/ui for consistent components

### Responsive Design
- **Mobile First**: Designed for mobile, enhanced for desktop
- **Breakpoints**: sm (640px), md (768px), lg (1024px), xl (1280px)
- **Layout**: Flexible sidebar navigation

## 📱 Features

### Course Management
- **Course Catalog**: Browse and search courses with filters
- **Course Details**: View course information and curriculum
- **Enrollment**: Enroll in courses with progress tracking

### Learning Experience
- **Lesson Player**: Video and content consumption
- **Progress Tracking**: Real-time progress updates
- **Bookmarks & Notes**: Personal learning aids
- **Assessments**: Quizzes and assignments

### Social Features
- **Discussions**: Course and lesson discussions
- **Reactions**: Like, helpful, and other reactions
- **User Profiles**: Student profiles and achievements

### Accessibility Features
- **Screen Reader Support**: Full NVDA, JAWS, VoiceOver support
- **Keyboard Navigation**: Tab, arrow keys, space, enter
- **High Contrast**: Automatic high contrast detection
- **Focus Indicators**: Clear focus outlines
- **Alternative Text**: Images and media have alt text

## 🚀 Deployment

### Production Build
```bash
npm run build
```

### Environment Variables
- `VITE_API_BASE_URL` - Backend API base URL
- `VITE_ENV` - Environment (development/production)

### Docker
```dockerfile
# Build stage
FROM node:18-alpine as build
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

# Production stage
FROM nginx:alpine
COPY --from=build /app/dist /usr/share/nginx/html
COPY nginx.conf /etc/nginx/nginx.conf
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
```

## 🧪 Testing

```bash
# Run tests
npm test

# Run tests in watch mode
npm run test:watch

# Run tests with coverage
npm run test:coverage
```

## 📚 API Integration

### Authentication
```typescript
// Login
await authApi.login({ email, password });

// Register
await authApi.register({ email, password, display_name });

// Refresh token
await authApi.refresh(refreshToken);
```

### Courses
```typescript
// Get courses with cursor pagination
const courses = await coursesApi.getCourses({
  after: 'cursor_id',
  limit: 20,
  search: 'react',
  level: 'beginner'
});

// Enroll in course
await coursesApi.enrollInCourse({ course_id });
```

### Progress Tracking
```typescript
// Update lesson progress
await coursesApi.updateLessonProgress({
  lesson_id,
  percent: 75,
  timestamp_sec: 120
});
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the Apache 2.0 License - see the [LICENSE](LICENSE) file for details.
