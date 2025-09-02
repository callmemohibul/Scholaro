#Scholaro An Open-Source LMS – Full Architecture

**Backend:** Python (FastAPI, SQLAlchemy, Alembic, Celery)  
**Frontend:** React + TypeScript + TailwindCSS (shadcn/ui + Radix), React Router, React Query  
**Infra:** Docker Compose (dev) → Helm/Kubernetes (prod), PostgreSQL, Redis, MinIO/S3  
**Goals:** Modular, secure, multi-tenant-ready, contributor-friendly, observable, testable, and scalable.

---

## 1) Product Scope & Non‑Functional Requirements

**Primary personas:**
- **Student:** discover/enroll, consume content (video, PDF), attempt quizzes/assignments, track progress, receive certificates, discuss.
- **Instructor:** author courses, manage lessons/modules, create quizzes/assignments, review submissions, grade.
- **Admin:** manage users/roles, organizations, content approvals, platform settings, analytics.

**NFRs:**
- API-first, OpenAPI documented.
- 99.9% availability target for core APIs.
- Multi-tenancy from day 1 (row-level) with upgrade path.
- OWASP ASVS L2 security posture.
- Observability (metrics, logs, traces) and audit logs.
- Accessibility (WCAG 2.1 AA for front-end).
- Internationalization-ready (i18n).

---

## 2) High-Level Architecture

**Style:** Start as a *modular monolith* with clear service boundaries. Extract to microservices when needed.

**Core services/modules (in-process boundaries):**
- **Auth & Identity** (users, roles/permissions, OAuth, JWT, RLS tenancy)
- **Organizations/Tenancy** (institutions, org settings)
- **Course Management** (courses, modules, lessons, assets, tags)
- **Enrollment** (self-enroll, approval, cohorts)
- **Assessment** (quizzes, questions, assignments, submissions)
- **Grading & Progress** (auto/manual grading, progress calc, certificates)
- **Content & Media** (uploads, media processing, CDN/S3, signed URLs)
- **Discussion** (forums/threads/posts/reactions)
- **Notifications** (email, in-app, webhooks)
- **Search** (Postgres full-text now; optional OpenSearch later)
- **Reporting/Analytics** (ETL to warehouse optional; summaries in Postgres)

**Shared Infra:** PostgreSQL, Redis (cache + Celery broker), MinIO/S3 (media), Object Storage CDN (optional), SMTP provider, OpenTelemetry stack.

**Async jobs:** Celery workers for email, media transcoding (ffmpeg), thumbnailing, certificate PDF generation, data exports, webhooks retry.

**Gateway:** Single FastAPI app exposes REST (and later GraphQL/BFF if needed). Uses JWT cookies or Authorization header.

---

## 3) Data Model (Relational – PostgreSQL)

> **Tenancy**: Row-level via `org_id` on tenant-scoped tables. Use **PostgreSQL RLS** policies to enforce.

### Key Entities
- **users** `(id, org_id?, email, password_hash, display_name, avatar_url, status, created_at)`
- **roles** `(id, org_id?, key, name)` e.g., `admin`, `instructor`, `student`
- **permissions** `(id, key, description)`
- **role_permissions** `(role_id, permission_id)`
- **user_roles** `(user_id, role_id)`
- **organizations** `(id, name, slug, plan, settings_json)`
- **courses** `(id, org_id, owner_id, title, slug, summary, level, language, visibility, thumbnail_url, published_at)`
- **course_modules** `(id, course_id, title, position)`
- **lessons** `(id, module_id, title, content_md, duration_sec, position, is_preview)`
- **lesson_assets** `(id, lesson_id, kind, storage_key, mime_type, size_bytes, duration_sec?)`
- **enrollments** `(id, org_id, course_id, user_id, status, enrolled_at, expires_at?)`
- **quizzes** `(id, lesson_id?, course_id?, title, settings_json)`
- **questions** `(id, quiz_id, type, prompt, options_json, answer_json, points)`
- **assignments** `(id, lesson_id?, course_id?, title, description_md, due_at, max_points)`
- **submissions** `(id, assignment_id?, quiz_id?, user_id, answers_json, grade_points?, feedback_md?, submitted_at)`
- **grades** `(id, user_id, course_id, item_type, item_id, points, grader_id, graded_at)`
- **progress** `(id, user_id, course_id, lesson_id?, percent, last_viewed_at)`
- **certificates** `(id, user_id, course_id, issued_at, serial, pdf_storage_key)`
- **discussions** `(id, scope_type, scope_id, title)`
- **posts** `(id, discussion_id, user_id, body_md, parent_post_id?, created_at)`
- **notifications** `(id, org_id, user_id, channel, template_key, payload_json, status, sent_at)`
- **webhooks** `(id, org_id, url, secret, event_types, active)`
- **webhook_events** `(id, webhook_id, event_key, payload_json, status, attempts, last_attempt_at)`
- **media_jobs** `(id, asset_id, job_type, status, started_at, finished_at, meta_json)`
- **audit_logs** `(id, org_id, actor_user_id, action, target_type, target_id, meta_json, created_at)`

> Add indices on `(org_id, ...)`, foreign keys, and GIN indices for FTS columns (`courses.title`, `courses.summary`).

---

## 4) Authentication, Authorization, and Tenancy

- **Auth:**
  - Username/email + password (Argon2id), optional OAuth2 (Google/GitHub) via `authlib` later.
  - **Tokens:** short-lived Access JWT (15m) + Refresh JWT (7–30d). Rotating refresh tokens.
  - Store refresh token family in DB for revocation/device logout.
  - Cookie (HttpOnly, SameSite=Lax/Strict) or Authorization header; support both.

- **RBAC:**
  - Roles mapped to permissions (fine-grained: `course.create`, `course.publish`, `enrollment.manage`, etc.).
  - Admin can define custom roles per org.
  - Optionally integrate **Casbin** later when extracting services.

- **Tenancy:**
  - Each request resolves `org_id` from subdomain (`{org}.lms.example.com`) or header/token claim.
  - **RLS**: Enable row level security; policies ensure `org_id` match and role permissions. Admin/global tables exempt.

- **Rate Limiting & Abuse:**
  - FastAPI middleware + Redis counters (IP, user, endpoint). Separate tiers for auth endpoints.

---

## 5) Backend Modules (FastAPI)

**Package layout:**
```
backend/app/
  core/           # config, db, security, logging, rls
  api/            # routers by domain
    v1/
      auth.py
      users.py
      orgs.py
      courses.py
      modules.py
      lessons.py
      assets.py
      enrollments.py
      quizzes.py
      assignments.py
      submissions.py
      grades.py
      progress.py
      certificates.py
      discussions.py
      notifications.py
      search.py
      webhooks.py
  models/         # SQLAlchemy models
  schemas/        # Pydantic models
  services/       # business logic per domain
  workers/        # Celery tasks (email, media, certificates, webhooks)
  integrations/   # S3/MinIO, SMTP, OAuth, CDN
  migrations/     # Alembic
  main.py         # app factory
```

**Selected endpoints (v1):**
- `POST /auth/login` `POST /auth/refresh` `POST /auth/logout`
- `GET /me` `PATCH /me`
- `GET /orgs/:id` `GET /orgs/current`
- `POST /courses` `GET /courses` `GET /courses/:id` `PATCH /courses/:id` `POST /courses/:id/publish`
- `POST /courses/:id/modules` `POST /modules/:id/lessons`
- `POST /assets/upload` → presigned URL → `PUT` to S3/MinIO → `POST /assets/complete`
- `POST /courses/:id/enroll` `GET /enrollments?user_id=...`
- `POST /quizzes` `POST /quizzes/:id/submit`
- `POST /assignments` `POST /assignments/:id/submit`
- `GET /progress/:course_id` `POST /progress/heartbeat`
- `POST /certificates/issue`
- `GET /discussions/:scope_type/:scope_id/posts` `POST /discussions/.../posts`
- `POST /notifications/email` (internal)
- `POST /webhooks` (admin) + retry endpoint

**Media flow:** presigned upload → S3/MinIO → Celery job triggers **ffmpeg** transcode + thumbnails → write variants to storage → store asset renditions → return playable URLs.

**Search:** start with Postgres FTS (`to_tsvector` on course title/summary/lesson content). Optional OpenSearch integration later.

**Certificate gen:** WeasyPrint or ReportLab to PDF. Store in object storage.

**Email:** Use local SMTP in dev; switchable to SES/SendGrid in prod. Templates in Jinja2 (multi-locale).

---

## 6) Frontend Architecture (React + TS + Tailwind)

**Architecture:** Two separate frontend applications with shared UI library and common configurations.

### 6.1) Student Panel Application (`frontend-student/`)

**Purpose:** Learning-focused SPA for course consumption, progress tracking, and engagement.

```
frontend-student/
  src/
    app/
      router.tsx            # student routes, course protection
      providers.tsx         # QueryClient, Auth, Theme providers
    components/
      ui/                   # shadcn/ui primitives
      layout/
        StudentLayout.tsx   # main layout with course sidebar
        Header.tsx          # student navigation, notifications
        Sidebar.tsx         # enrolled courses, progress menu
      shared/               # reusable student components
        CourseCard.tsx
        ProgressBar.tsx
        MediaPlayer.tsx
    pages/
      dashboard/
        Dashboard.tsx       # learning dashboard, recommendations
        MyLearning.tsx      # enrolled courses overview
      catalog/
        CourseCatalog.tsx   # browse available courses
        CourseDetail.tsx    # course preview, enrollment
      learning/
        CourseView.tsx      # course navigation, modules
        LessonView.tsx      # lesson content, video player
        LessonComplete.tsx  # completion flow
      assessments/
        QuizTaking.tsx      # quiz interface
        QuizResults.tsx     # scores, feedback
        AssignmentView.tsx  # assignment details
        SubmissionHistory.tsx # past submissions
      progress/
        ProgressOverview.tsx # learning analytics
        CourseProgress.tsx  # detailed course progress
        Certificates.tsx    # earned certificates
      community/
        Discussions.tsx     # course discussions
        StudyGroups.tsx     # peer learning (future)
      profile/
        Profile.tsx         # personal info
        Settings.tsx        # preferences, notifications
      auth/
        Login.tsx           # student login
        Register.tsx        # student registration
        ForgotPassword.tsx
    features/
      course-player/
        VideoPlayer.tsx     # HLS/MP4 video player
        ContentRenderer.tsx # markdown, PDF, interactive
        BookmarkManager.tsx # lesson bookmarks
        NoteTaking.tsx      # student notes
      assessments/
        QuizEngine.tsx      # quiz taking logic
        SubmissionUpload.tsx # assignment file upload
        GradeViewer.tsx     # grade display
      progress/
        ProgressTracker.tsx # real-time progress updates
        AchievementBadges.tsx # gamification
        LearningPath.tsx    # course pathway
      social/
        DiscussionThread.tsx
        PeerInteraction.tsx
    lib/
      api/
        client.ts           # axios instance for student APIs
        auth.ts             # JWT handling, refresh flow
        courses.ts          # course-related API calls
        progress.ts         # progress tracking APIs
      hooks/
        useAuth.ts          # authentication hook
        useProgress.ts      # progress tracking
        useCoursePlayer.ts  # video player state
      utils/
        formatters.ts       # date, time, progress formatting
        validators.ts       # form validation schemas
    store/
      auth.ts               # Zustand auth state
      ui.ts                 # UI state (sidebar, modals)
      player.ts             # video player state
    styles/
      globals.css           # Tailwind + student theme
      components.css        # student-specific styles
    types/
      api.ts                # API response types
      course.ts             # course-related types
      user.ts               # student user types
  public/
    student-assets/         # student-specific images, icons
  package.json              # student app dependencies
  vite.config.ts            # Vite config for student app
  tailwind.config.js        # student theme configuration
  Dockerfile                # student app container
```

### 6.2) Admin Panel Application (`frontend-admin/`)

**Purpose:** Management SPA for content creation, user administration, and platform analytics.

```
frontend-admin/
  src/
    app/
      router.tsx            # admin routes, permission guards
      providers.tsx         # QueryClient, Auth, Theme providers
    components/
      ui/                   # shadcn/ui primitives
      layout/
        AdminLayout.tsx     # main layout with admin sidebar
        Header.tsx          # admin navigation, system status
        Sidebar.tsx         # admin menu, quick actions
      shared/               # reusable admin components
        DataTable.tsx       # advanced table with filtering
        MetricCard.tsx      # dashboard metrics display
        BulkActions.tsx     # bulk operation controls
    pages/
      dashboard/
        Dashboard.tsx       # executive dashboard, KPIs
        Analytics.tsx       # detailed platform analytics
      users/
        UserManagement.tsx  # user list, roles, bulk actions
        UserDetail.tsx      # individual user profile
        RolePermissions.tsx # RBAC management
      courses/
        CourseManagement.tsx # course list, bulk operations
        CourseBuilder.tsx   # course creation workflow
        ContentEditor.tsx   # lesson content creation
        CourseSettings.tsx  # visibility, prerequisites
      content/
        MediaLibrary.tsx    # uploaded assets, transcoding
        ContentModeration.tsx # user-generated content review
        AssetManager.tsx    # bulk media operations
      assessments/
        QuizBuilder.tsx     # quiz creation with question bank
        AssignmentCreator.tsx # assignment setup, rubrics
        GradingCenter.tsx   # grade submissions, feedback
        QuestionBank.tsx    # reusable question library
      enrollment/
        EnrollmentOverview.tsx # enrollment statistics
        BulkEnrollment.tsx  # CSV import, group enrollment
        CertificateTemplates.tsx # certificate design
      organization/
        OrgSettings.tsx     # organization configuration
        IntegrationSettings.tsx # webhooks, API keys, SSO
        BillingSettings.tsx # subscription management
      system/
        SystemHealth.tsx    # infrastructure monitoring
        AuditLogs.tsx       # user activity tracking
        FeatureFlags.tsx    # experimental features
      auth/
        AdminLogin.tsx      # admin-specific login
        TwoFactorAuth.tsx   # 2FA for admin users
    features/
      course-authoring/
        CourseWizard.tsx    # step-by-step course creation
        LessonEditor.tsx    # rich content editor
        ModuleOrganizer.tsx # drag-drop organization
        PreviewMode.tsx     # course preview as student
      user-management/
        UserTable.tsx       # advanced filtering, sorting
        RoleEditor.tsx      # custom role creation
        UserImporter.tsx    # CSV/Excel user import
      analytics/
        MetricsDashboard.tsx # configurable widgets
        ReportBuilder.tsx   # custom report generation
        DataExporter.tsx    # export for external analysis
      content-management/
        MediaProcessor.tsx  # video transcoding UI
        ContentVersioning.tsx # track content changes
        AssetOptimizer.tsx  # media optimization
    lib/
      api/
        client.ts           # axios instance for admin APIs
        auth.ts             # admin JWT handling
        users.ts            # user management APIs
        courses.ts          # course management APIs
        analytics.ts        # analytics APIs
      hooks/
        useAuth.ts          # admin authentication
        usePermissions.ts   # RBAC hooks
        useAnalytics.ts     # metrics and reporting
      utils/
        adminFormatters.ts  # admin-specific formatting
        exportHelpers.ts    # data export utilities
        validationSchemas.ts # admin form validation
    store/
      auth.ts               # admin auth state
      ui.ts                 # admin UI state
      analytics.ts          # analytics data state
    styles/
      globals.css           # Tailwind + admin theme
      admin.css             # admin-specific styles
    types/
      admin.ts              # admin-specific types
      analytics.ts          # analytics types
      system.ts             # system management types
  public/
    admin-assets/           # admin-specific images, icons
  package.json              # admin app dependencies
  vite.config.ts            # Vite config for admin app
  tailwind.config.js        # admin theme configuration
  Dockerfile                # admin app container
```

### 6.3) Shared UI Library (`ui-library/`)

**Purpose:** Common components, utilities, and configurations shared between both applications.

```
ui-library/
  src/
    components/
      ui/                   # shadcn/ui primitives
        Button.tsx
        Dialog.tsx
        Table.tsx
        Form.tsx
        Input.tsx
        Select.tsx
        Tooltip.tsx
        Card.tsx
      forms/
        FormField.tsx       # reusable form field wrapper
        FileUpload.tsx      # file upload component
        RichTextEditor.tsx  # markdown editor
      navigation/
        Breadcrumbs.tsx
        Pagination.tsx
        Search.tsx
      media/
        ImageViewer.tsx
        DocumentViewer.tsx
      feedback/
        Toast.tsx
        LoadingSpinner.tsx
        ErrorBoundary.tsx
    hooks/
      useLocalStorage.ts
      useDebounce.ts
      useApi.ts
    utils/
      api.ts                # shared API utilities
      auth.ts               # shared auth helpers
      date.ts               # date formatting
      validation.ts         # shared validation schemas
    types/
      common.ts             # shared type definitions
      api.ts                # common API types
    styles/
      base.css              # shared base styles
      themes.css            # common theme variables
  package.json              # shared library dependencies
  tsconfig.json             # TypeScript config
  tailwind.config.base.js   # base Tailwind config
```

### 6.4) Development & Deployment

**Development workflow:**
```bash
# Run both applications in parallel
npm run dev:student    # starts student app on :3000
npm run dev:admin      # starts admin app on :3001
npm run dev:all        # starts both applications
```

**Production deployment:**
```bash
# Build student application
cd frontend-student && npm run build

# Build admin application  
cd frontend-admin && npm run build

# Both applications deploy independently
```

**Key Benefits of Separation:**
- **Independent Deployment:** Deploy student and admin apps separately
- **Optimized Bundles:** Each app only includes relevant code
- **Team Autonomy:** Separate teams can work on each application
- **Performance:** Smaller bundle sizes and better caching
- **Security:** Admin features completely isolated from student app
- **Scaling:** Each app can scale independently based on usage

**Shared Infrastructure:**
- **Authentication:** Both apps use same JWT tokens and refresh flow
- **API Client:** Shared base configuration with app-specific endpoints
- **Theming:** Common design tokens with app-specific customizations
- **Build Tools:** Consistent Vite, TypeScript, and Tailwind setup

---

## 7) Async Processing & Media Pipeline

- **Broker/Backend:** Redis (simplicity) or RabbitMQ (later for scale).
- **Jobs:** email delivery, media transcode (ffmpeg), thumbnail creation, certificate PDF generation, recap emails, webhooks dispatch with retry/backoff.
- **Pattern:** Outbox table for reliable events → worker consumes → deliver to webhook/notification.
- **Rate limits:** per-org and global to avoid abuse.

---

## 8) Observability & Ops

- **Logging:** structlog/uvicorn JSON; request ID propagation; store audit logs in DB.
- **Metrics:** Prometheus exporter for FastAPI + Celery; DB metrics via `pg_exporter`.
- **Tracing:** OpenTelemetry auto-instrumentation (FastAPI, SQLAlchemy, requests). Jaeger/Tempo.
- **Dashboards:** Grafana mixin (API latency, error rate, queue depth, job failures).
- **Health & Readiness:** `/healthz` (process + DB + Redis) and `/readyz` (migrations applied, queues reachable).
- **Feature flags:** simple DB-backed flags with per-org targeting (or Unleash later).

---

## 9) Security & Compliance

- **Secrets:** 12-factor via env; mounted from K8s Secrets.
- **Hardening:**
  - Argon2id passwords; JWT signed with rotated keys (JWKS endpoint for future services).
  - CORS allowlist per environment; rate limiting on auth; pagination limits.
  - Content Security Policy, secure headers; file type allowlist and AV scan hook (ClamAV optional).
  - RLS policies; least privilege DB roles; read-only connection for read-heavy endpoints.
  - Input validation with Pydantic/Zod; output escaping in forums.
- **Privacy:** data export/delete endpoints (GDPR-ish), opt-in analytics.
- **Backups:** PITR for Postgres, versioned buckets for object storage; restore runbooks.

---

## 10) Deployment Topology

**Dev (Docker Compose):**
- `fastapi` (reload), `postgres`, `redis`, `minio`, `celery-worker`, `celery-beat`, `flower`
- `frontend-student` (Vite dev server on :3000), `frontend-admin` (Vite dev server on :3001)
- `nginx` as edge proxy (optional) routing to appropriate frontend based on subdomain/path

**Prod (Kubernetes + Helm):**
- `api` Deployment + HPA (CPU/RAM), `celery` workers (separate autoscalers)
- `frontend-student` Deployment + HPA, `frontend-admin` Deployment + HPA
- `nginx-ingress`/`traefik` with routing rules:
  - `student.{org}.lms.example.com` → student app
  - `admin.{org}.lms.example.com` → admin app
  - `api.{org}.lms.example.com` → backend API
- Managed services: `postgres` (RDS/CloudSQL), `redis` (ElastiCache), `minio` self-hosted or S3
- cert-manager for TLS; external-dns for records
- Runtime configs via ConfigMaps/Secrets; initContainers for migrations

**CDN & Assets:**
- Student app assets via CDN (optimized for learning content delivery)
- Admin app assets via CDN (optimized for dashboard/analytics)
- Media content via S3 + CloudFront with signed URLs
- Separate caching strategies for each frontend application

---

## 11) CI/CD (GitHub Actions)

- **Pipelines:**
  - `backend.yml`: lint (ruff), type-check (mypy), test (pytest + coverage), build image, push.
  - `frontend-student.yml`: lint (eslint), type-check (tsc), unit tests (vitest), build student app, push image.
  - `frontend-admin.yml`: lint (eslint), type-check (tsc), unit tests (vitest), build admin app, push image.
  - `ui-library.yml`: lint, type-check, test shared components, publish to npm (optional).
  - `e2e.yml`: Playwright/Cypress smoke tests after all images built (student + admin flows).
  - `deploy.yml`: on tag `v*` → Helm upgrade to staging/prod (deploys backend + both frontends).

- **Contrib:** conventional commits, semantic-release (versioning + changelog), PR templates, CODEOWNERS.

---

## 12) Repository (Monorepo) Layout

```
lms-platform/
  backend/
    app/
      api/v1/*.py
      core/*
      models/*
      schemas/*
      services/*
      workers/*
      integrations/*
    migrations/
    tests/
    pyproject.toml
    Dockerfile
  frontend-student/              # Student learning application
    src/
      app/*
      components/*
      pages/*
      features/*
      lib/*
      store/*
      hooks/*
      styles/*
      types/*
    public/
      student-assets/*
    vite.config.ts
    package.json
    tailwind.config.js
    Dockerfile
  frontend-admin/                # Admin management application
    src/
      app/*
      components/*
      pages/*
      features/*
      lib/*
      store/*
      hooks/*
      styles/*
      types/*
    public/
      admin-assets/*
    vite.config.ts
    package.json
    tailwind.config.js
    Dockerfile
  ui-library/                    # Shared UI components
    src/
      components/*
      hooks/*
      utils/*
      types/*
      styles/*
    package.json
    tsconfig.json
    tailwind.config.base.js
  deployments/
    docker-compose.yml           # includes both frontend apps
    k8s/
      helm/
        charts/
          api/
          frontend-student/
          frontend-admin/
          workers/
    terraform/
      modules/* (optional)
  docs/
    architecture.md
    api-design.md
    db-schema.sql
    decisions/ADR-0001-modular-monolith.md
    CONTRIBUTING.md
    CODE_OF_CONDUCT.md
  .github/workflows/
    backend.yml
    frontend-student.yml
    frontend-admin.yml
    ui-library.yml
    e2e.yml
    deploy.yml
  Makefile
  README.md
  LICENSE
```

**Makefile targets (root):** 
- `make dev` - start all services (backend + both frontends)
- `make dev-student` - start backend + student frontend only
- `make dev-admin` - start backend + admin frontend only
- `make up`, `make down` - Docker Compose management
- `make test` - run all tests (backend, student, admin, ui-library)
- `make test-student`, `make test-admin` - test specific frontend app
- `make fmt` - format all code
- `make build` - build all applications
- `make migrate`, `make seed` - database operations

---

## 13) Permission Matrix (Core)

| Domain | Permission | Role Defaults |
|---|---|---|
| Auth | `user.read.self`, `user.update.self` | All |
| Users | `user.read`, `user.manage` | Admin |
| Courses | `course.create`, `course.update`, `course.publish`, `course.delete` | Instructor/Admin |
| Lessons | `lesson.create`, `lesson.update`, `lesson.delete` | Instructor/Admin |
| Enrollment | `enrollment.manage`, `enrollment.read` | Admin/Instructor |
| Assessment | `quiz.create`, `assignment.create`, `grade.manage` | Instructor/Admin |
| Progress | `progress.read.self`, `progress.read` | Student/Instructor/Admin |
| Certificates | `certificate.issue`, `certificate.read` | Instructor/Admin |
| Discussions | `discussion.post`, `discussion.moderate` | Student/Instructor/Admin |
| Notifications | `notify.send`, `notify.template.manage` | Admin |

---

## 14) API Design Notes

- **Versioning:** `/api/v1` path; additive, avoid breaking changes; deprecate with headers.
- **Errors:** RFC7807 Problem+JSON `{ type, title, status, detail, instance }`.
- **Pagination:** cursor-based (`?after=...&limit=...`).
- **Idempotency:** `Idempotency-Key` header for POSTs that may be retried (enrollments, submissions).
- **Webhooks:** events (user.created, enrollment.created, submission.graded, certificate.issued). HMAC-SHA256 signatures.

**Example DTOs (abbreviated):**
```json
// CourseCreate
{
  "title": "Intro to Python",
  "summary": "Learn Python from zero",
  "visibility": "private|org|public",
  "tags": ["python", "beginner"]
}
```

```json
// Enrollment
{
  "id": "...",
  "user_id": "...",
  "course_id": "...",
  "status": "active|pending|revoked",
  "enrolled_at": "2025-09-01T12:00:00Z"
}
```

---

## 15) Testing Strategy

- **Backend:** pytest (unit for services, API with httpx TestClient, DB tests with ephemeral Postgres via Testcontainers). Factory fixtures + seed data.
- **Frontend:** vitest + React Testing Library; e2e with Playwright/Cypress.
- **Contract tests:** Schemathesis/OpenAPI-based fuzzing.
- **Load tests:** k6/Gatling basic scenarios (login, list courses, stream lesson).

---

## 16) Migration Path to Microservices (when needed)

- Split by domains with highest load/independence:
  1. **Media Service** (upload, transcode, CDN) – isolates heavy jobs.
  2. **Assessment Service** – scale independently during exams.
  3. **Notifications Service** – email/webhooks with retries.
- Publish domain events from monolith (outbox → broker). Consumers migrate without breaking producers.
- Central **Identity** (JWT/JWKS), shared org directory.

---

## 17) Initial Backlog (MVP → Beta)

**MVP (Public Alpha):**
- Org onboarding, user auth (JWT + refresh), basic RBAC.
- Course CRUD, modules/lessons, file upload to MinIO, asset delivery.
- Enrollment + student view, lesson completion tracking.
- Simple quizzes (MCQ), automatic grading, progress overview.
- Discussions per course.
- Email notifications (welcome, enrollment, password reset).
- Admin dashboard: users, courses, enrollments overview.

**Beta:**
- Assignments + file submissions, rubric-based grading.
- Certificates (PDF) + shareable link.
- Search across courses/lessons.
- Analytics dashboard (completion %, active students, time on task).
- Webhooks + API keys for integrations.
- Theming & i18n.

---

## 18) Risk Register & Mitigations

- **Video storage/egress cost:** start with MinIO + Nginx range requests; move to HLS + CDN.
- **Multi-tenancy data leaks:** enforce RLS, add tenancy tests and query guards.
- **Background job sprawl:** define SLAs per queue, dead-letter strategy, alarms on retries.
- **Security regressions:** weekly dependency updates, SCA, SAST (CodeQL) in CI.

---

## 19) Open Source Governance

- LICENSE: Apache-2.0 (project), third-party compatibility reviewed.
- CONTRIBUTING guide with setup scripts, sample `.env`, `make dev`.
- Issue templates (bug/feature), Discussions enabled, CODE_OF_CONDUCT.
- Roadmap board, good-first-issues, labels.

---

## 20) Appendix

### A. Minimal ERD (text)
```
organizations 1—* users
organizations 1—* courses 1—* modules 1—* lessons 1—* lesson_assets
users *—* roles via user_roles; roles *—* permissions via role_permissions
users *—* courses via enrollments
courses 1—* quizzes 1—* questions
assignments 1—* submissions (users submit)
progress tracks (user, course, lesson)
certificates issued per (user, course)
discussions 1—* posts
```

### B. Sequence (Upload & Transcode)
1. Instructor → `POST /assets/upload` → presigned URL.
2. Frontend `PUT` file to MinIO/S3.
3. Frontend → `POST /assets/complete` with metadata.
4. Celery job: ffmpeg transcode + thumbnails; update `lesson_assets` renditions.
5. Student requests lesson → signed URL or proxied Nginx → stream.

### C. Sequence (Quiz Submission)
1. Student answers → `POST /quizzes/:id/submit`.
2. Service validates answers, calculates score; store `submissions` + `grades`.
3. Emit `submission.graded` → Notifications → email/in-app.
4. Update `progress` and course completion.

---

**This architecture is designed to be practical to build incrementally while keeping clean separations for future scaling.**

