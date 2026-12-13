
# StudySprint - Project Instructions

## Project
Build a flashcard learning application called StudySprint.

## Technology Stack
- Next.js App Router
- TypeScript
- Tailwind CSS
- Supabase PostgreSQL
- Vitest
- Vercel
- npm

## Product Requirements
- Users can create flashcard decks.
- Users can add question and answer cards.
- Users can study their decks.
- Correct answers move cards up one Leitner box.
- Incorrect answers move cards back to box 1.
- Maximum box is 5.
- Lower boxes are presented first.
- No authentication.
- No AI functionality.
- No paid APIs.

## Engineering Rules
1. Implement one ticket at a time.
2. Present a plan and wait for approval before coding.
3. Write tests before implementation.
4. Never delete or weaken tests to make them pass.
5. Validate all user input on the server.
6. Card front and back are required, maximum 200 characters.
7. Never expose Supabase secret keys to browser code.
8. Never commit environment files or secrets.
9. Ask before installing additional npm packages.
10. Keep implementation simple and readable.
11. Run npm test, npm run lint and npm run build.
12. Review git diff before committing.

## Security
- Use environment variables for secrets.
- Use Supabase secret keys only in server-side code.
- Enable Row Level Security on database tables.
- Never print or commit credentials.

## Required Scripts
- npm run dev
- npm test
- npm run lint
- npm run build

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
