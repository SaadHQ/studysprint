# TICKET-004: Responsive frontend design

## Objective
Make the deck list, deck detail/card management, and study experience usable across phone and desktop screen sizes.

## User story
As a student, I want to use StudySprint on my phone or laptop so I can study wherever I am.

## Scope
- Apply a consistent visual layout to the deck list, deck detail/card management, and study views.
- Adapt layouts and controls for narrow and wide viewports.
- Ensure forms, validation messages, empty/error states, and study controls are readable and usable at responsive sizes.
- Preserve existing flows and server-side validation.

## Acceptance criteria
- Deck list, deck detail/card management, and study views work at phone and desktop widths.
- Content fits the viewport without unintended horizontal scrolling.
- Inputs and actions remain readable, visible, and usable at narrow widths.
- Validation, empty, loading, and error states remain clear in responsive layouts.
- Existing deck, card, and study behavior continues to work.

## Required tests
- Component or page tests cover rendering of the three main views and their key states.
- Responsive behavior is checked using the project’s existing test or review approach without adding packages unless approved.
- Existing functional tests continue to pass.

## Dependencies
TICKET-003.

## Definition of Done
- Acceptance criteria are met.
- Tests are written before implementation and pass.
- No additional npm package is installed without approval.
- `npm test`, `npm run lint`, and `npm run build` pass.
- The diff is reviewed before any commit.
