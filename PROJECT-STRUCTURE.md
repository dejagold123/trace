# TRACE Project Structure

## Overview
```
trace/
├── backend/              # Node.js/Express API
├── frontend/             # Next.js React app
├── extensions/           # Browser extensions
├── docs/                 # Documentation
├── scripts/              # Utility scripts
└── README.md
```

## Backend Structure
```
backend/
├── src/
│   ├── api/
│   │   ├── routes/
│   │   │   ├── auth.ts
│   │   │   ├── memories.ts
│   │   │   ├── search.ts
│   │   │   ├── projects.ts
│   │   │   ├── footprint.ts
│   │   │   └── users.ts
│   │   └── middleware/
│   │       ├── auth.ts
│   │       ├── errorHandler.ts
│   │       └── validation.ts
│   ├── services/
│   │   ├── memoryService.ts
│   │   ├── embeddingService.ts
│   │   ├── searchService.ts
│   │   ├── footprintService.ts
│   │   └── projectService.ts
│   ├── db/
│   │   ├── schema.ts
│   │   ├── migrations/
│   │   └── seed.ts
│   ├── utils/
│   │   ├── logger.ts
│   │   ├── env.ts
│   │   └── helpers.ts
│   └── app.ts
├── .env.example
├── package.json
└── tsconfig.json
```

## Frontend Structure
```
frontend/
├── src/
│   ├── app/
│   │   ├── page.tsx              # Home
│   │   ├── dashboard/
│   │   │   ├── page.tsx
│   │   │   ├── search.tsx
│   │   │   ├── timeline.tsx
│   │   │   ├── projects.tsx
│   │   │   └── footprint.tsx
│   │   ├── auth/
│   │   │   ├── login/page.tsx
│   │   │   ├── signup/page.tsx
│   │   │   └── onboarding/page.tsx
│   │   ├── settings/
│   │   │   ├── page.tsx
│   │   │   ├── privacy.tsx
│   │   │   └── account.tsx
│   │   └── layout.tsx
│   ├── components/
│   │   ├── SearchBox.tsx
│   │   ├── MemoryCard.tsx
│   │   ├── Timeline.tsx
│   │   ├── FootprintDashboard.tsx
│   │   ├── ProjectCard.tsx
│   │   ├── DiscoveryFeed.tsx
│   │   └── Navigation.tsx
│   ├── hooks/
│   │   ├── useMemories.ts
│   │   ├── useSearch.ts
│   │   ├── useProjects.ts
│   │   └── useAuth.ts
│   ├── lib/
│   │   ├── api.ts
│   │   ├── auth.ts
│   │   └── utils.ts
│   ├── styles/
│   │   └── globals.css
│   └── types/
│       └── index.ts
├── public/
├── .env.local.example
└── package.json
```

## Browser Extension Structure
```
extensions/
├── chrome/
│   ├── src/
│   │   ├── manifest.json
│   │   ├── background.ts
│   │   ├── content.ts
│   │   ├── popup/
│   │   │   ├── popup.html
│   │   │   ├── popup.tsx
│   │   │   └── styles.css
│   │   ├── options/
│   │   │   ├── options.html
│   │   │   ├── options.tsx
│   │   │   └── styles.css
│   │   └── utils/
│   │       ├── api.ts
│   │       ├── storage.ts
│   │       └── messaging.ts
│   ├── package.json
│   └── tsconfig.json
```

## Database Schema

### Core Tables
- `users` - User accounts
- `memories` - Captured pages/content
- `memory_embeddings` - Vector embeddings
- `projects` - User research projects
- `project_memories` - Memory-to-project associations
- `memory_notes` - User annotations
- `footprint_scans` - Footprint scan results
- `footprint_findings` - Individual findings
- `sessions` - User sessions/auth

## Key Technologies

### Backend
- **Runtime:** Node.js 20+
- **Framework:** Express.js
- **Language:** TypeScript
- **Database:** PostgreSQL (Supabase)
- **Vector DB:** pgvector
- **ORM:** Prisma
- **Auth:** JWT + refresh tokens
- **AI:** OpenAI (embeddings + GPT-4)
- **Queue:** Bull (Redis)
- **Validation:** Zod

### Frontend
- **Framework:** Next.js 14+ (App Router)
- **UI Library:** React 18+
- **Styling:** Tailwind CSS
- **Components:** shadcn/ui
- **State Management:** TanStack Query
- **Auth:** NextAuth.js
- **Forms:** React Hook Form + Zod

### Browser Extension
- **Manifest:** V3
- **Language:** TypeScript
- **Build:** Webpack
- **Testing:** Jest

### Infrastructure
- **Frontend Hosting:** Vercel
- **Backend Hosting:** Railway or Fly.io
- **Database:** Supabase (PostgreSQL + pgvector)
- **Storage:** S3 or Supabase Storage
- **Email:** SendGrid or Resend
- **Analytics:** PostHog
