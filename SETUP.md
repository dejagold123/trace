# TRACE V1 Build Checklist - Setup & Getting Started

## 🚀 Quick Start

### Prerequisites
- Node.js 20+
- PostgreSQL 15+
- Git

### Environment Setup

#### Backend
```bash
cd backend
cp .env.example .env
# Edit .env with your values:
# - DATABASE_URL: Your PostgreSQL connection string
# - JWT_SECRET: A random 32+ character string
# - OPENAI_API_KEY: Your OpenAI API key
# - REDIS_URL: Your Redis connection (for background jobs)

npm install
npm run db:migrate
npm run db:seed
npm run dev
```

#### Frontend
```bash
cd frontend
cp .env.local.example .env.local
# Frontend connects to backend at http://localhost:3001

npm install
npm run dev
# Visit http://localhost:3000
```

#### Browser Extension
```bash
cd extensions/chrome
cp .env.example .env

npm install
npm run build

# Load in Chrome:
# 1. Open chrome://extensions/
# 2. Enable "Developer mode"
# 3. Click "Load unpacked"
# 4. Select the dist/ folder
```

---

## 📋 Implementation Checklist

### Phase 1: Setup & Infrastructure ✅ DONE
- [x] Repository initialized
- [x] Backend project structure
- [x] Frontend project structure
- [x] Browser extension structure
- [x] Database schema with Prisma
- [x] TypeScript configuration
- [x] Environment setup

### Phase 2: Core Memory Features (CURRENT)

#### Backend - Memory Service
- [ ] **POST /api/memories** - Create memory
  - [ ] Extract content from request
  - [ ] Generate embedding (OpenAI)
  - [ ] Extract entities/topics
  - [ ] Store in database
  - [ ] Return memory object

- [ ] **GET /api/memories** - List user memories
  - [ ] Paginate results (limit/offset)
  - [ ] Order by capturedAt descending
  - [ ] Include metadata

- [ ] **GET /api/memories/:id** - Get single memory
  - [ ] Verify user ownership
  - [ ] Return full memory + notes + projects

- [ ] **DELETE /api/memories/:id** - Delete memory
  - [ ] Verify user ownership
  - [ ] Delete memory and relations

#### Backend - Search Service
- [ ] **POST /api/search/semantic** - Semantic search
  - [ ] Generate query embedding
  - [ ] Vector similarity search (pgvector)
  - [ ] Rank by similarity + recency
  - [ ] Return top results
  - [ ] Include relevance scores

- [ ] **POST /api/search/keyword** - Keyword search
  - [ ] Full-text search on title/content
  - [ ] Filter by topics
  - [ ] Return paginated results

#### Backend - Timeline Service
- [ ] **GET /api/memories/timeline** - Get timeline
  - [ ] Group memories by date (month/year)
  - [ ] Include memory counts
  - [ ] Support date range filtering

#### Frontend - Search Interface
- [ ] Create SearchBox component
  - [ ] Input field with autocomplete
  - [ ] Submit handler
  - [ ] Loading state
  - [ ] Error handling

- [ ] Create search results view
  - [ ] Display results grid
  - [ ] Show relevance scores
  - [ ] Link to sources
  - [ ] Click to view full memory

- [ ] "I saw this somewhere" mode
  - [ ] Modal/expanded search
  - [ ] Fuzzy matching
  - [ ] Date range filter
  - [ ] Confidence scoring

#### Frontend - Timeline View
- [ ] Create timeline component
  - [ ] Group by month/week
  - [ ] Click to expand
  - [ ] Show memory counts
  - [ ] Category tags

#### Frontend - Memory Cards
- [ ] MemoryCard component
  - [ ] Title, URL, date
  - [ ] Summary preview
  - [ ] Topic tags
  - [ ] Relevance indicator
  - [ ] Delete button

#### Browser Extension - Capture
- [ ] Popup UI
  - [ ] Save button
  - [ ] Add note button
  - [ ] Dashboard link
  - [ ] Auth status

- [ ] Content script
  - [ ] Extract page content
  - [ ] Extract metadata (title, URL)
  - [ ] Generate preview/summary
  - [ ] Send to backend

- [ ] Background service worker
  - [ ] Handle messages from popup
  - [ ] Handle messages from content script
  - [ ] API communication
  - [ ] Token management

#### Tests
- [ ] Memory service unit tests
- [ ] Search service unit tests
- [ ] API endpoint integration tests
- [ ] Frontend component tests
- [ ] Extension message passing tests

---

## 🔧 Development Workflow

### Running All Services

```bash
# Terminal 1: Backend
cd backend && npm run dev

# Terminal 2: Frontend
cd frontend && npm run dev

# Terminal 3: Extension (build on change)
cd extensions/chrome && npm run dev
```

### Database Management

```bash
# Create migration after schema changes
npm run db:migrate

# Reset database (dev only!)
npx prisma migrate reset

# Seed with test data
npm run db:seed

# View database with Prisma Studio
npx prisma studio
```

### API Testing

```bash
# Test memory capture
curl -X POST http://localhost:3001/api/memories \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -d '{
    "title": "Test Page",
    "url": "https://example.com",
    "content": "This is test content"
  }'

# Test semantic search
curl -X POST http://localhost:3001/api/search/semantic \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -d '{"query": "AI agents"}'
```

### Browser Extension Testing

1. Open `chrome://extensions`
2. Enable Developer Mode (top right)
3. Click "Load unpacked"
4. Select `extensions/chrome/dist`
5. Right-click any web page → "Remember this with TRACE"

---

## 📚 Architecture Overview

### Data Flow - Memory Capture
```
Browser Extension
  ↓ (content extraction)
Background Worker
  ↓ (send to API)
Backend API /api/memories
  ↓ (process)
Embedding Service (OpenAI)
  ↓ (store)
PostgreSQL + pgvector
```

### Data Flow - Semantic Search
```
Frontend Search Box
  ↓ (query)
Backend API /api/search/semantic
  ↓ (embed query)
OpenAI Embeddings
  ↓ (search)
pgvector Similarity Search
  ↓ (rank)
Return Results to Frontend
```

### Database Schema
```
User
  ├── memories[]
  ├── projects[]
  ├── footprints[]
  └── notes[]

Memory
  ├── embedding (vector)
  ├── entities[]
  ├── topics[]
  ├── projectMemories[]
  └── notes[]

Project
  ├── projectMemories[]
  └── memories[] (via join)
```

---

## 🔐 Authentication Flow

```
1. User signs up at /auth/signup
2. Backend creates user, returns JWT token
3. Frontend stores token in localStorage
4. API calls include: Authorization: Bearer {token}
5. Backend verifies token on each request
6. Extension stores token in chrome.storage.local
```

---

## 🎯 Next Steps

1. **Set up Supabase** - PostgreSQL hosting with pgvector
   - Create project
   - Get DATABASE_URL
   - Run migrations

2. **Get OpenAI API Key**
   - Sign up at platform.openai.com
   - Create API key
   - Add to .env

3. **Build Memory Endpoints** (Phase 2)
   - Start with POST /api/memories
   - Add embedding generation
   - Add to database

4. **Build Search** (Phase 2)
   - Implement semantic search
   - Test with sample data

5. **Build Frontend** (Phase 2)
   - Search interface
   - Memory display
   - Timeline

6. **Extension Integration** (Phase 2)
   - Popup UI
   - Content capture
   - API communication

---

## 📞 Troubleshooting

### Connection Issues
```bash
# Test backend
curl http://localhost:3001/health

# Test database
npx prisma db execute --stdin < /dev/null

# Test OpenAI
echo 'import openai; print(openai.Embeddings.create(...))' | python
```

### Common Errors

**"Cannot find module"** → `npm install`

**"Database connection failed"** → Check DATABASE_URL in .env

**"OpenAI API error"** → Verify API key and rate limits

**"Extension not loading"** → Check console for errors, rebuild with `npm run build`

---

## 📖 Resources

- [Express.js Docs](https://expressjs.com/)
- [Next.js Docs](https://nextjs.org/docs)
- [Prisma Docs](https://www.prisma.io/docs/)
- [pgvector Docs](https://github.com/pgvector/pgvector)
- [OpenAI API Docs](https://platform.openai.com/docs/)
- [Chrome Extension Docs](https://developer.chrome.com/docs/extensions/)

