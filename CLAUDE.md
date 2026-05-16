# Workshop: Skills y Subagents con Claude

Material de demo para Platzi Conf CDMX 2026.

## Stack

- React 19 + TypeScript + Vite
- Tailwind CSS 3 with custom color tokens (see `tailwind.config.js`)
- No test framework configured — verify with `npm run build`

## Project structure

- `src/components/` — React components live here, one per file
- `.claude/skills/` — Skills (knowledge): react-builder, design-system, code-review
- `.claude/agents/` — Subagents (execution): frontend-builder, code-improvement
- `demo-output/` — Pre-saved output for fallback during live demo

## Conventions

- Functional components with hooks, never class components
- TypeScript strict — no `any`, explicit return types on exports
- Tailwind utility classes only — no CSS modules, no styled-components
- Custom color tokens: `cream`, `ink`, `muted`, `accent`, `subtle` (defined in tailwind.config.js)
- Semantic HTML with proper accessibility attributes
- Mobile-first responsive design

## Commands

- `npm run dev` — start dev server
- `npm run build` — type-check + production build
