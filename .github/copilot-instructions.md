# Copilot Instructions for AI Coding Agents

## Project Overview

- This is a Next.js project using TypeScript, Tailwind CSS, and a modular component structure.
- The main app entry is `src/app/page.tsx`. Routing is file-based under `src/app/` (e.g., `about/`, `projects/`, `resume/`).
- UI components are in `src/components/ui/`, organized by atomic design principles (e.g., `button.tsx`, `card.tsx`).
- Layout components (header, footer) are in `src/components/layout/`.
- Custom hooks are in `src/hooks/`.
- Utility functions and placeholder data are in `src/lib/`.

## Key Patterns & Conventions

- Use functional React components with TypeScript types.
- Prefer composition: build pages by combining UI and layout components.
- Tailwind CSS is used for styling; avoid custom CSS unless necessary. Global styles are in `src/app/globals.css`.
- All routing is handled by Next.js app directory structure.
- Use hooks for shared logic (see `use-toast.ts`, `use-mobile.tsx`).
- Placeholder images/data are in `src/lib/placeholder-images.*`.

## Developer Workflows

- **Install dependencies:** `npm install`
- **Run dev server:** `npm run dev`
- **Build for production:** `npm run build`
- **Preview production build:** `npm run start`
- **Tailwind config:** `tailwind.config.ts`, `postcss.config.mjs`
- **TypeScript config:** `tsconfig.json`

## Integration Points

- No backend code in this repo; data is static or placeholder.
- Designed for easy integration with Firebase (see project name), but no Firebase code is present by default.
- External dependencies managed via `package.json`.

## Examples

- To add a new page: create a folder with `page.tsx` under `src/app/` (e.g., `src/app/contact/page.tsx`).
- To add a new UI component: add a file to `src/components/ui/` and import it where needed.
- To update global styles: edit `src/app/globals.css`.

## References

- Main entry: `src/app/page.tsx`
- UI components: `src/components/ui/`
- Layout: `src/components/layout/`
- Hooks: `src/hooks/`
- Utilities/data: `src/lib/`

---

For more details, see the [README.md](../README.md).
