# TRACE

Your internet has a memory. So should you.

**TRACE** is a personal digital intelligence platform that helps you understand both sides of your relationship with the internet:

1. **TRACE Memory** - An AI-powered semantic memory of your online research
2. **TRACE Footprint** - An intelligent map of your publicly discoverable digital footprint

## Quick Links

- 📖 [Full Product Concept](./TRACE-product-concept.md)
- 🗺️ [Roadmap (V1-V3)](./TRACE-ROADMAP.md)
- 📋 [Project Structure](./PROJECT-STRUCTURE.md)
- 🚀 [Setup Guide](./SETUP.md)
- 📝 [Contributing](./CONTRIBUTING.md)
- ✅ [V1 Checklist](./V1-CHECKLIST.md)

## What's Included

### Backend (Node.js + Express + TypeScript)
- Express API with authentication
- PostgreSQL database with pgvector
- OpenAI integration for embeddings & AI
- Semantic search with vector similarity
- Background job processing

### Frontend (Next.js + React)
- Memory search interface
- Timeline view
- Footprint dashboard
- Project management
- Settings & privacy controls

### Browser Extension (Manifest V3)
- Quick capture with popup
- Context menu integration
- Content extraction
- Secure token management

## Getting Started

See [SETUP.md](./SETUP.md) for complete installation instructions.

### Quick Start

```bash
# Backend
cd backend
cp .env.example .env
npm install
npm run db:migrate
npm run dev

# Frontend (new terminal)
cd frontend
cp .env.local.example .env.local
npm install
npm run dev

# Extension (new terminal)
cd extensions/chrome
npm install
npm run build
# Load dist/ folder in Chrome
```

Visit http://localhost:3000

## Architecture

### Memory Flow
```
Browser → Extension → Backend API → OpenAI → PostgreSQL + pgvector
```

### Search Flow
```
Frontend Search → Backend API → Vector DB → Ranked Results
```

### Database
- **Users** - User accounts
- **Memories** - Captured pages + embeddings
- **Projects** - Research collections
- **FootprintScans** - Digital footprint results
- **Findings** - Individual footprint items

## Development

### Tech Stack
- **Runtime:** Node.js 20+
- **Frontend Framework:** Next.js 14
- **Backend Framework:** Express.js
- **Language:** TypeScript
- **Database:** PostgreSQL + pgvector
- **ORM:** Prisma
- **AI:** OpenAI API
- **UI:** Tailwind CSS + shadcn/ui
- **State:** TanStack Query + React Hooks

### Project Status

**V1 (MVP)** - Currently in development
- [x] Repository structure
- [x] Database schema
- [x] Backend scaffolding
- [x] Frontend scaffolding
- [x] Extension scaffolding
- [ ] Memory capture & search
- [ ] Timeline view
- [ ] Basic footprint scan
- [ ] Authentication
- [ ] Testing & QA

**V2** - Planned
- Team collaboration
- Multi-source integrations
- Advanced export
- Gamified cleanup tracking

**V3** - Future
- Public portfolios
- Competitive intelligence
- Developer API
- Ecosystem

## Contributing

See [CONTRIBUTING.md](./CONTRIBUTING.md) for guidelines.

## License

MIT - See LICENSE file

## Questions?

Open an issue or discussion on GitHub.

---

**Built with ❤️ by dejagold123**
