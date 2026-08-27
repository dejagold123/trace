# Contributing to TRACE

## Development Guidelines

### Code Style
- Use TypeScript for all code
- Follow ESLint rules
- Format with Prettier
- Use meaningful commit messages

### Branching Strategy
- `main` - Production releases
- `dev` - Development branch
- `feature/*` - Feature branches (from dev)
- `bugfix/*` - Bug fix branches (from dev)

### Making Changes

1. Create feature branch:
   ```bash
   git checkout -b feature/my-feature
   ```

2. Make changes and commit:
   ```bash
   git add .
   git commit -m "feat: describe your change"
   ```

3. Push and create PR:
   ```bash
   git push origin feature/my-feature
   ```

### Commit Message Format

```
<type>(<scope>): <subject>

<body>

<footer>
```

Types: `feat`, `fix`, `docs`, `style`, `refactor`, `test`, `chore`

Examples:
- `feat(memory): add semantic search`
- `fix(search): handle empty results`
- `docs(setup): update installation steps`

### Testing

Before pushing, run:
```bash
# Linting
npm run lint
npm run lint:fix

# Type checking
npm run typecheck

# Tests
npm run test
npm run test:coverage
```

## Project Structure Review

### Backend (`backend/`)
- `src/app.ts` - Express app setup
- `src/api/routes/` - API endpoints
- `src/services/` - Business logic
- `src/db/` - Database schema and migrations
- `src/utils/` - Helper functions
- `src/api/middleware/` - Express middleware

### Frontend (`frontend/`)
- `src/app/` - Next.js pages and layouts
- `src/components/` - React components
- `src/hooks/` - Custom React hooks
- `src/lib/` - Utility functions
- `src/types/` - TypeScript types

### Extension (`extensions/chrome/`)
- `src/manifest.json` - Extension config
- `src/background.ts` - Service worker
- `src/content.ts` - Content script
- `src/popup/` - Popup interface
- `src/options/` - Settings page

## Common Tasks

### Adding a New API Endpoint

1. Create service function in `src/services/`
2. Create route in `src/api/routes/`
3. Add validation schema
4. Add to main app.ts
5. Test with curl
6. Document in API docs

### Adding a New Frontend Page

1. Create component in `src/app/`
2. Use client directive if needed
3. Create custom hook in `src/hooks/` if needed
4. Add to navigation
5. Test routing

### Adding a Database Migration

1. Update `prisma/schema.prisma`
2. Run `npm run db:migrate`
3. Review generated migration
4. Update seed.ts if needed

## Performance Optimization

### Backend
- Use database indexes on frequently queried columns
- Cache embedding results
- Implement pagination for large result sets
- Use lazy loading for relations

### Frontend
- Use React.memo for expensive components
- Implement virtual scrolling for long lists
- Lazy load images
- Code splitting with Next.js dynamic imports

### Extension
- Minimize content script size
- Use message batching
- Implement request debouncing

## Security Best Practices

- Never commit .env files
- Validate and sanitize all inputs
- Use prepared statements (Prisma handles this)
- Implement rate limiting on API endpoints
- Use HTTPS in production
- Encrypt sensitive data
- Regular security audits

## Debugging

### Backend
```bash
# Enable debug logging
LOG_LEVEL=debug npm run dev

# Use Prisma Studio
npx prisma studio
```

### Frontend
```bash
# Browser DevTools
F12 or Cmd+Option+I

# Next.js error overlay
# Automatically shown on build errors
```

### Extension
```bash
# Right-click extension icon → Options
# Chrome DevTools for service worker
chrome://extensions → Your extension → Background
```

## Release Process

1. Update version in package.json files
2. Create release notes
3. Merge dev → main
4. Tag release on GitHub
5. Deploy to production
6. Create release on GitHub

