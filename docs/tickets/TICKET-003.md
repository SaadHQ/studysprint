# TICKET-003: Leitner study mode

## Objective
Deliver a complete study session for a deck, including answer reveal, result handling, progress persistence, and session exit.

## User story
As a student, I want to reveal an answer and mark it correct or wrong so I can review cards and track my progress.

## Scope
- Add a study entry point for decks with cards and an empty-deck state.
- At session start, load every card in order by box, creation time, then ID; preserve that order for the active session.
- Show one card front at a time and reveal its back only when requested.
- After reveal, allow Correct or Wrong and persist the Leitner box transition.
- Advance through the session and allow the user to end early.
- Show a completion state after all session cards are answered.

## Acceptance criteria
- Empty decks explain that cards must be added before studying and cannot start a session.
- A session starts with one card’s front visible and reveals the back only on request.
- Correct moves boxes 1–4 up by one and leaves box 5 unchanged.
- Wrong moves a card from any box to box 1.
- Session order is ascending by box, then creation time, then ID, and remains fixed while studying.
- Box changes persist after reload.
- A user can end a session before all cards are answered.
- Save/load errors are clear and allow retry.

## Required tests
- Leitner transition tests cover correct answers in boxes 1–5 and wrong answers in boxes 1–5.
- Ordering tests cover box order and stable creation-time/ID tie-breaking.
- Session tests cover front-before-reveal, advance after answer, early exit, empty deck, and fixed active order.
- Persistence tests cover saved box updates and error handling.

## Dependencies
TICKET-002.

## Definition of Done
- Acceptance criteria are met.
- Tests are written before implementation and pass.
- Existing tests are preserved and not weakened.
- Box constraints and timestamp updates are enforced by the database or documented.
- `npm test`, `npm run lint`, and `npm run build` pass.
- The diff is reviewed before any commit.
