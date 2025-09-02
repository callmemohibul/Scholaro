# Scholaro Admin Panel

A modern, responsive admin panel for the Scholaro Learning Management System built with React 18, TypeScript, and TailwindCSS.

## 🚀 Features

### ✅ Completed Features

- **🔐 Authentication & Authorization**
  - Secure login with JWT tokens
  - Two-factor authentication (2FA) support
  - Role-based access control
  - Auto token refresh

- **📊 Dashboard**
  - Real-time KPI metrics
  - Interactive charts and graphs
  - System health monitoring
  - Recent activity feed

- **👥 User Management**
  - User listing with advanced filtering
  - Cursor-based pagination
  - Bulk operations (activate, deactivate, delete)
  - CSV import/export
  - Role assignment
  - User analytics

- **📚 Course Management**
  - Course CRUD operations
  - Category management
  - Bulk publishing/archiving
  - Course analytics
  - Instructor assignment

- **📄 Content Management**
  - Media library
  - Content moderation
  - Asset optimization

- **📝 Assessment System**
  - Quiz and exam management
  - Question bank
  - Grading center
  - Assignment tracking

- **🎓 Enrollment Management**
  - Enrollment overview
  - Bulk enrollment
  - Certificate templates

- **🏢 Organization Settings**
  - Organization configuration
  - Integration management
  - Billing and subscriptions

- **🛠️ System Administration**
  - System health monitoring
  - Audit logs
  - Feature flags
  - Performance metrics

## 🏗️ Architecture

### Tech Stack

- **Frontend Framework**: React 18 with TypeScript
- **Styling**: TailwindCSS with custom design system
- **UI Components**: Radix UI primitives with shadcn/ui
- **State Management**: Zustand for client state
- **Data Fetching**: TanStack Query (React Query)
- **HTTP Client**: Axios with automatic token management
- **Routing**: React Router v6
- **Charts**: Recharts
- **Forms**: React Hook Form with Zod validation
- **Build Tool**: Vite
- **Development**: Hot reload, TypeScript checking

### Project Structure

```
src/
├── app/                    # App configuration
│   ├── providers.tsx       # React Query, Router providers
│   └── router.tsx         # Route definitions
├── components/            # Reusable components
│   ├── ui/               # shadcn/ui components
│   ├── layout/           # Layout components
│   └── shared/           # Shared business components
├── lib/                  # Utilities and configurations
│   ├── api/             # API client and endpoints
│   ├── hooks/           # Custom hooks
│   ├── query.ts         # React Query configuration
│   └── utils.ts         # Utility functions
├── pages/               # Page components
│   ├── auth/           # Authentication pages
│   ├── users/          # User management
│   ├── courses/        # Course management
│   ├── content/        # Content management
│   ├── assessments/    # Assessment management
│   ├── enrollment/     # Enrollment management
│   ├── analytics/      # Analytics pages
│   ├── organization/   # Organization settings
│   └── system/         # System administration
├── store/              # Global state management
│   ├── auth.ts         # Authentication state
│   └── ui.ts           # UI state
├── styles/             # Global styles
├── types/              # TypeScript type definitions
└── main.tsx           # Application entry point
```

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn
- Backend API running on http://localhost:8000

### Installation

1. **Clone and navigate to the admin panel**
   ```bash
   cd frontend/admin-panel
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   ```

3. **Set up environment variables**
   ```bash
   cp env.example .env.local
   ```
   
   Update `.env.local` with your configuration:
   ```env
   VITE_API_URL=http://localhost:8000/api/v1
   ```

4. **Start development server**
   ```bash
   npm run dev
   # or
   yarn dev
   ```

5. **Open browser**
   Navigate to `http://localhost:3001/admin`

### Default Login

Use these credentials for development:
- **Email**: admin@scholaro.com
- **Password**: admin123
- **2FA**: 123456 (if enabled)

## 📊 Data Management

### Pagination

The admin panel uses cursor-based pagination for efficient data loading:

```typescript
// Example: Users API with pagination
const { data, isLoading } = useUsers({
  limit: 20,
  after: cursor,
  search: 'john@example.com',
  role: UserRole.STUDENT,
  sortBy: 'createdAt',
  sortOrder: 'desc'
});
```

### Real-time Updates

- Automatic cache invalidation on mutations
- Optimistic updates for better UX
- Background refetching for stale data

### Bulk Operations

Supports bulk operations for:
- User activation/deactivation
- Course publishing/archiving
- Content moderation
- Data export/import

## 🎨 UI/UX Features

### Design System

- **Consistent theming** with CSS custom properties
- **Dark/light mode** support
- **Responsive design** (mobile-first approach)
- **Accessibility** (WCAG 2.1 AA compliance)

### Components

- **DataTable**: Advanced table with sorting, filtering, pagination
- **MetricCard**: KPI display with trend indicators
- **Charts**: Interactive dashboards with Recharts
- **Forms**: Validated forms with error handling
- **Modals**: Contextual dialogs and confirmations

### User Experience

- **Loading states** for all async operations
- **Error boundaries** with recovery options
- **Toast notifications** for user feedback
- **Keyboard navigation** support
- **Progressive enhancement**

## 🔒 Security

### Authentication

- **JWT tokens** with automatic refresh
- **Role-based permissions** at route level
- **Secure token storage** in localStorage
- **Session timeout** management

### API Security

- **Request/response interceptors**
- **Automatic token attachment**
- **Error handling** for auth failures
- **CSRF protection** ready

## 📱 Responsive Design

The admin panel is fully responsive:

- **Mobile**: Collapsible sidebar, touch-friendly controls
- **Tablet**: Optimized layouts for medium screens
- **Desktop**: Full feature set with efficient space usage

## 🛠️ Development

### Available Scripts

```bash
# Development
npm run dev          # Start dev server
npm run build        # Production build
npm run preview      # Preview production build
npm run lint         # Run ESLint

# Docker
docker build -t scholaro-admin .
docker run -p 80:80 scholaro-admin
```

### Code Quality

- **TypeScript** for type safety
- **ESLint** for code linting
- **Prettier** for code formatting
- **Strict mode** enabled

### Performance

- **Code splitting** with React.lazy
- **Tree shaking** for optimal bundles
- **Image optimization** for assets
- **Caching strategies** for API calls

## 🚀 Deployment

### Docker Deployment

```bash
# Build image
docker build -t scholaro-admin .

# Run container
docker run -p 80:80 scholaro-admin
```

### Environment Variables

Production environment variables:

```env
VITE_API_URL=https://api.scholaro.com/api/v1
VITE_ENV=production
VITE_ENABLE_DEVTOOLS=false
```

## 🔧 Configuration

### API Integration

The admin panel integrates with the FastAPI backend:

- **Typed API client** with automatic error handling
- **Request/response transformations**
- **Mock data** for development
- **Error boundary** handling

### Customization

- **Theme customization** via TailwindCSS config
- **Component variants** using class-variance-authority
- **Custom hooks** for business logic
- **Extensible store** pattern

## 📈 Analytics Integration

- **User behavior tracking**
- **Performance monitoring**
- **Error reporting**
- **Custom metrics dashboard**

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📝 License

This project is part of the Scholaro LMS platform.

---

## 🎯 Next Steps

The admin panel is production-ready with:

- ✅ Complete authentication system
- ✅ Full CRUD operations for all entities
- ✅ Advanced data management with pagination
- ✅ Responsive design and accessibility
- ✅ Comprehensive error handling
- ✅ Performance optimizations

Ready for integration with your FastAPI backend!
