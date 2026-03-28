# Soc Ops — Copilot Workspace Instructions

Welcome to **Soc Ops**, a Social Bingo game for in-person mixers built with TypeScript, React, Vite, and Tailwind CSS. This is both a functional application and a GitHub Copilot agent learning lab.

## 📚 Project Context

- **Purpose:** Interactive bingo game where participants find people matching questions and get 5-in-a-row to win
- **Stack:** React 19 + TypeScript + Vite + Tailwind CSS v4 + Vitest
- **Deployment:** GitHub Pages (auto-deploys on push to main)
- **Learning Focus:** AI-assisted development with GitHub Copilot agents

## 🏗️ Project Structure

```
src/
├── components/          # React UI components (StartScreen, GameScreen, BingoBoard, etc.)
├── hooks/               # Custom React hooks (useBingoGame)
├── utils/               # Business logic (bingoLogic.ts) + tests
├── types/               # TypeScript domain types (GameState, BingoSquareData, etc.)
├── data/                # Static data (questions.ts)
└── test/                # Test setup

workshop/               # Learning materials and guides
.github/
├── instructions/        # Domain-specific instructions
├── prompts/             # Reusable prompt templates
└── agents/              # Custom agent configurations
```

## 🛠️ Development Tasks

All npm scripts are ready to use:

```bash
npm run dev      # Start Vite dev server at http://localhost:5173
npm run build    # Compile TypeScript + build for production
npm run lint     # Check code with ESLint
npm run test     # Run Vitest suite (21 tests in bingoLogic.test.ts)
```

**Key conventions:**
- Types go in `src/types/index.ts`
- Logic lives in `src/utils/` with corresponding `.test.ts` files
- Components are in `src/components/` (TSX, no subdirectories)
- Game state is managed via `useBingoGame` hook

## 🎨 Frontend & Design

When designing UI or components:

1. **Read first:** Load [`.github/instructions/frontend-design.instructions.md`](.github/instructions/frontend-design.instructions.md) for creative, polished design patterns
2. **Tailwind v4:** Follow [`.github/instructions/tailwind-4.instructions.md`](.github/instructions/tailwind-4.instructions.md) for latest Tailwind features and best practices
3. **Component structure:** Keep components simple and focused; use hooks for state management
4. **Responsiveness:** Design mobile-first; use Tailwind breakpoints (sm, md, lg, xl)

## 📝 Coding Standards

### TypeScript
- Strict mode enabled (`tsconfig.json`)
- Always provide explicit types for functions and components
- Use domain types from `src/types/index.ts`
- Avoid `any` — use proper typing

### Testing
- Write tests alongside utilities in `*.test.ts` files
- Aim for >80% coverage in business logic
- Use Vitest syntax (follows Jest conventions)
- Example: `src/utils/bingoLogic.test.ts` (21 tests)

### Code Quality
- Run `npm run lint` before committing
- No console logs in production code (use error boundaries)
- Keep components under 300 lines
- Extract repeated logic into reusable utilities

### React Patterns
- Prefer functional components
- Use TypeScript for prop types (avoid PropTypes)
- Memoize expensive operations with `useMemo` if needed
- Keep side effects in `useEffect` with proper dependencies

## 🚀 Common Workflows

### Adding a New Component
1. Create `src/components/MyComponent.tsx` with TypeScript types
2. Add tests if it has complex logic
3. Update `src/components/index.ts` (if used as barrel export)
4. Run `npm run lint` and verify in dev server

### Adding Game Logic
1. Write logic in `src/utils/myLogic.ts`
2. Write comprehensive tests in `src/utils/myLogic.test.ts`
3. Export types to `src/types/index.ts`
4. Use in components or hooks

### Styling with Tailwind
1. Use utility classes directly (no separate CSS files)
2. Extract repeated patterns into Tailwind component classes if needed
3. Respect the design system (colors, spacing, fonts already defined)
4. Test responsive behavior on different screen sizes

## 📖 Workshop & Learn Mode

This project includes structured learning materials:

- **`workshop/00-overview.md`** — Project overview and learning goals
- **`workshop/01-setup.md`** — Setup and context engineering
- **`workshop/02-design.md`** — Design-first frontend development
- **`workshop/03-03-quiz-master.md`** — Creating custom quiz themes
- **`workshop/04-multi-agent.md`** — Multi-agent development patterns

Use `/setup` agent command to initialize your dev environment, or consult workshop guides for hands-on learning.

## ✅ Before Committing

```bash
npm run lint    # Fix linting errors
npm run test    # Ensure all tests pass
npm run build   # Verify production build succeeds
git add .       # Stage changes
git commit -m "Description of changes"
git push        # Auto-deploys to GitHub Pages
```

## 🔗 Key Files & When to Modify

| File | Purpose | Modify When |
|------|---------|-------------|
| `src/data/questions.ts` | Bingo question pool | Adding/changing bingo prompts |
| `src/types/index.ts` | TypeScript domain types | Changing game data structures |
| `src/hooks/useBingoGame.ts` | Game state & logic | Modifying game rules |
| `src/components/BingoBoard.tsx` | Main game board UI | Redesigning board layout |
| `src/utils/bingoLogic.ts` | Bingo win detection | Changing win conditions |
| `package.json` | Dependencies & scripts | Adding libraries or npm tasks |
| `tailwind.config.ts` | Design tokens | Changing colors/spacing/fonts |

## 📞 Need Help?

- **Setup issues?** Check `README.md` and `workshop/01-setup.md`
- **Design questions?** Review frontend design instruction file
- **Architecture questions?** Browse `src/types/index.ts` and `src/hooks/useBingoGame.ts`
- **Git/deployment?** GitHub Pages auto-deploys main branch

---

**Last Updated:** March 2026 | **Status:** Ready for Development
