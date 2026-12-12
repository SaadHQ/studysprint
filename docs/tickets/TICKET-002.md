# TICKET-002: Add flashcards with server-side validation

## Objective
Deliver the card-creation slice so a student can add cards to a deck and see them in that deck.

## User story
As a student, I want to add a question and answer to a deck so I can study my own material.

## Scope
- Add the cards schema, including the deck relationship, box value, timestamps, and required constraints.
- Enable RLS on the cards table and deny direct anonymous table access.
- Add a card creation flow to the deck detail view.
- Validate and trim both card sides on the server; require nonblank text and limit each side to 200 characters.
- Save new cards in box 1 and list a deck’s cards.
- Show field-specific validation errors and clear save/load errors.

## Acceptance criteria
- A user can add a card to an existing deck with valid front and back text.
- Blank or over-200-character card sides are rejected with field-specific errors.
- Saved card text is trimmed and each new card starts in box 1.
- Cards appear in the correct deck after saving and remain after reload.
- Cards cannot be added to a nonexistent deck.
- Database access stays server-side; secret keys are not exposed to browser code.

## Required tests
- Server validation accepts valid card sides and rejects blank and over-limit values.
- Card creation trims text, sets box 1, and associates the card with its deck.
- Card creation rejects an invalid deck reference and handles save errors.
- Card listing returns the selected deck’s cards and handles load errors.

## Dependencies
TICKET-001.

## Definition of Done
- Acceptance criteria are met.
- Tests are written before implementation and pass.
- Existing tests are preserved and not weakened.
- Database constraints and RLS are included or documented.
- `npm test`, `npm run lint`, and `npm run build` pass.
- The diff is reviewed before any commit.
