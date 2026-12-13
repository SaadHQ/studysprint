# TICKET-001: Next.js application skeleton and deck creation

## Objective
Set up the Next.js App Router application and deliver a working first slice for creating and viewing decks, backed by Supabase.

## User story
As a student, I want to create and view decks so I can organize study material by subject.

## Scope
- Set up the Next.js, TypeScript, and Tailwind application structure and required npm scripts.
- Add the Supabase schema and server-side database access for decks.
- Provide a deck list and a deck creation flow.
- Validate deck titles on the server: trim whitespace, require nonblank text, and enforce the 100-character limit.
- Show clear success, validation, and save/load error states.
- Enable RLS on the decks table and deny direct anonymous table access.

## Acceptance criteria
- A user can view the existing decks.
- A user can create a deck with a trimmed, nonblank title up to 100 characters.
- Blank or over-limit titles are rejected with a clear error.
- Deck data persists in Supabase after reload.
- Database access uses server-side code; no Supabase secret key is exposed to browser code.
- Required scripts exist: `npm run dev`, `npm test`, `npm run lint`, and `npm run build`.

## Required tests
- Server validation accepts valid titles and rejects blank and over-limit titles.
- Deck creation persists a valid title and returns a clear failure for save errors.
- Deck listing returns existing decks and handles load errors.

## Dependencies
None.

## Definition of Done
- Acceptance criteria are met.
- Tests are written before implementation and pass.
- Supabase schema and RLS setup are included or documented.
- No environment files or credentials are committed.
- `npm test`, `npm run lint`, and `npm run build` pass.
- The diff is reviewed before any commit.
