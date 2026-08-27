# TRACE V1 Build Checklist

## Phase 1: Setup & Infrastructure

### Backend Setup
- [ ] Initialize Node.js/Express project
- [ ] Set up TypeScript configuration
- [ ] Configure environment variables (.env template)
- [ ] Set up Supabase project (PostgreSQL + pgvector)
- [ ] Create database schema (migrations)
- [ ] Set up ORM (Prisma)
- [ ] Configure authentication (JWT)
- [ ] Set up API error handling & logging
- [ ] Create API middleware (auth, validation, CORS)

### Frontend Setup
- [ ] Initialize Next.js project
- [ ] Configure Tailwind CSS + shadcn/ui
- [ ] Set up authentication flow (NextAuth.js)
- [ ] Configure API client (TanStack Query)
- [ ] Create folder structure & routing
- [ ] Set up environment variables

### Browser Extension Setup
- [ ] Initialize extension project
- [ ] Create Manifest V3 configuration
- [ ] Set up build process
- [ ] Create popup interface skeleton
- [ ] Create content script skeleton
- [ ] Create background service worker skeleton

---

## Phase 2: Core Memory Features

### Backend - Memory Service
- [ ] Create `POST /api/memories` endpoint (save page)
- [ ] Implement content extraction logic
- [ ] Extract metadata (title, URL, timestamp, source)
- [ ] Create `POST /api/memories/embed` service (OpenAI embeddings)
- [ ] Store embeddings in pgvector
- [ ] Create `GET /api/memories/:id` endpoint
- [ ] Create `DELETE /api/memories/:id` endpoint
- [ ] Implement memory metadata storage

### Backend - Search Service
- [ ] Create `POST /api/search` endpoint (semantic search)
- [ ] Implement vector similarity search (pgvector)
- [ ] Rank results by relevance + recency
- [ ] Return formatted results with sources
- [ ] Add confidence scoring
- [ ] Implement "I saw this somewhere" mode (fuzzy search)

### Backend - Memory Timeline
- [ ] Create `GET /api/memories/timeline` endpoint
- [ ] Group memories by date/time
- [ ] Add category tagging to memories
- [ ] Return chronological data structure

### Frontend - Search Interface
- [ ] Create SearchBox component
- [ ] Build search results display
- [ ] Add "I saw this somewhere" button & modal
- [ ] Display sources + dates + relevance
- [ ] Link to original sources

### Frontend - Timeline View
- [ ] Build timeline component
- [ ] Month/week grouping
- [ ] Click to expand
- [ ] Category filtering

### Frontend - Memory Card
- [ ] Create MemoryCard component
- [ ] Display title, URL, date, summary
- [ ] Show relevance indicators
- [ ] Add "View source" button

### Browser Extension - Capture
- [ ] Build popup UI (Save, Remember, Add note)
- [ ] Implement content capture (page title, URL, text)
- [ ] Send captured data to backend
- [ ] Show confirmation message
- [ ] Store user preferences locally

---

## Phase 3: Organization & Projects

### Backend - Projects Service
- [ ] Create project schema
- [ ] Implement `POST /api/projects` (create project)
- [ ] Implement `GET /api/projects` (list user projects)
- [ ] Implement `PUT /api/projects/:id` (update)
- [ ] Implement `DELETE /api/projects/:id` (delete)
- [ ] Create project-memory association table
- [ ] Implement `POST /api/projects/:id/memories` (add memory)
- [ ] Implement `GET /api/projects/:id/memories` (get project memories)

### Frontend - Projects Dashboard
- [ ] Build ProjectCard component
- [ ] Create projects list view
- [ ] Implement create/edit/delete flows
- [ ] Show memory count per project
- [ ] Add project status indicator

### Frontend - Memory Notes
- [ ] Add notes field to MemoryCard
- [ ] Implement add/edit note functionality
- [ ] Store notes in backend
- [ ] Display notes in search results

---

## Phase 4: Discovery & Engagement

### Backend - AI Insights
- [ ] Implement AI connection detection (Claude API)
- [ ] Analyze memory patterns (topics, entities)
- [ ] Generate insights:
  - Similar memories
  - Related research paths
  - Temporal connections
- [ ] Store insights cache

### Frontend - Discovery Feed
- [ ] Create DiscoveryFeed component
- [ ] Display daily insights
- [ ] Show pattern alerts
- [ ] Show serendipity discoveries
- [ ] Implement "See connection" links

---

## Phase 5: Basic Footprint Scanning

### Backend - Footprint Service
- [ ] Create footprint scan schema
- [ ] Implement `POST /api/footprint/scan` endpoint
- [ ] Set up async job queue (Bull/Redis)
- [ ] Integrate search APIs (Google, Archive.org, etc.)
- [ ] Classify results (confirmed/possible/unrelated)
- [ ] Score exposure risk (Low/Medium/High)
- [ ] Store findings in database

### Frontend - Footprint Dashboard
- [ ] Create FootprintDashboard component
- [ ] Show summary scores
- [ ] Display risk gauge
- [ ] List findings by category
- [ ] Show scan status/progress

### Frontend - Findings View
- [ ] Create FindingCard component
- [ ] Display finding details (source, date, risk)
- [ ] Show "What to do" guidance
- [ ] Add status tracking (Resolved/Monitoring/Accept risk)
- [ ] Link to cleanup resources

---

## Phase 6: Privacy & Controls

### Backend - Data Controls
- [ ] Implement `DELETE /api/memories` (delete all)
- [ ] Implement `DELETE /api/user/data` (full data deletion)
- [ ] Create data export endpoint
- [ ] Implement pause/resume collection
- [ ] Add privacy policy API endpoint
- [ ] Implement audit logging

### Frontend - Settings
- [ ] Create Settings dashboard
- [ ] Add Privacy Controls section
  - [ ] Delete individual memory
  - [ ] Delete all memories
  - [ ] Delete account
  - [ ] Pause collection
  - [ ] Resume collection
- [ ] Add Data & Privacy section (explainers)
- [ ] Show what's collected
- [ ] Show data retention policy

### Browser Extension - Privacy
- [ ] Add options page for extension settings
- [ ] Privacy toggle (manual vs. auto-capture)
- [ ] Show privacy policy link
- [ ] Data sync settings

---

## Phase 7: Authentication & Onboarding

### Backend - Auth
- [ ] Implement `/auth/signup` (create account)
- [ ] Implement `/auth/login` (authenticate)
- [ ] Implement `/auth/logout` (clear session)
- [ ] Implement `/auth/refresh` (token refresh)
- [ ] Add email verification
- [ ] Implement password reset flow

### Frontend - Auth Flows
- [ ] Build signup page
- [ ] Build login page
- [ ] Build email verification flow
- [ ] Build password reset flow
- [ ] Protect routes (auth guards)

### Frontend - Onboarding
- [ ] Create onboarding walkthrough
- [ ] Explain Memory feature
- [ ] Explain Footprint feature
- [ ] Explain Privacy controls
- [ ] Prompt browser extension install
- [ ] Show quick tutorial

---

## Phase 8: Browser Extension - Full Integration

### Extension Features
- [ ] Popup UI (Save/Remember/Note buttons)
- [ ] Context menu integration (right-click save)
- [ ] Page content extraction
- [ ] Send to TRACE backend
- [ ] Show confirmation
- [ ] Store auth token securely
- [ ] Options page (settings)
- [ ] Icon badging (capture count)

### Extension Testing
- [ ] Test capture accuracy
- [ ] Test metadata extraction
- [ ] Test network requests
- [ ] Test error handling
- [ ] Test on different page types

---

## Phase 9: Testing & QA

### Backend Testing
- [ ] Unit tests (services)
- [ ] Integration tests (API endpoints)
- [ ] Database tests (migrations, queries)
- [ ] Auth tests
- [ ] Error handling tests
- [ ] Load testing (embedding service)

### Frontend Testing
- [ ] Component tests
- [ ] Integration tests (pages)
- [ ] E2E tests (Cypress/Playwright)
- [ ] Mobile responsiveness
- [ ] Accessibility (a11y)

### Extension Testing
- [ ] Chrome tests
- [ ] Firefox compatibility check
- [ ] Content script injection tests
- [ ] API communication tests

---

## Phase 10: Deployment & Launch

### Backend Deployment
- [ ] Set up Railway/Fly.io account
- [ ] Configure environment variables
- [ ] Set up database migrations on production
- [ ] Configure error tracking (Sentry)
- [ ] Set up monitoring & alerting
- [ ] Create deployment documentation

### Frontend Deployment
- [ ] Deploy to Vercel
- [ ] Configure custom domain
- [ ] Set up analytics (PostHog)
- [ ] Configure CI/CD
- [ ] Create deployment documentation

### Extension Deployment
- [ ] Package for Chrome Web Store
- [ ] Create extension listing
- [ ] Submit for review
- [ ] Create Firefox version
- [ ] Submit to Mozilla Add-ons

### Documentation
- [ ] Write setup guide
- [ ] Create API documentation
- [ ] Write privacy policy
- [ ] Write terms of service
- [ ] Create user documentation
- [ ] Record demo video

---

## Phase 11: Launch & Feedback

### Pre-Launch
- [ ] Beta testing with 50-100 users
- [ ] Collect feedback
- [ ] Fix critical bugs
- [ ] Optimize performance
- [ ] Create FAQ

### Launch
- [ ] Announce on Product Hunt
- [ ] Share on Twitter/X
- [ ] Share on HackerNews
- [ ] Email beta testers
- [ ] Create launch post/blog

### Post-Launch
- [ ] Monitor user feedback
- [ ] Track analytics
- [ ] Fix reported issues
- [ ] Add requested features
- [ ] Plan V2 based on usage patterns

---

## Success Metrics to Track

- [ ] User signups
- [ ] Memory captures (daily, weekly)
- [ ] Search queries executed
- [ ] Average memories per user
- [ ] User retention (7-day, 30-day)
- [ ] Extension install rate
- [ ] Feature usage breakdown
- [ ] Time spent in app
- [ ] Error rates & bugs
- [ ] API performance (latency, throughput)

---

## Estimated Timeline

- **Phase 1-2:** 2-3 weeks (setup + memory capture)
- **Phase 3-4:** 2 weeks (organization + engagement)
- **Phase 5-6:** 2 weeks (footprint + privacy)
- **Phase 7-8:** 1-2 weeks (auth + extension)
- **Phase 9-11:** 2-3 weeks (testing + launch)

**Total:** ~12-15 weeks (3-4 months) for V1 MVP
