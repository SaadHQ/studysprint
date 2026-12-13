# TICKET-004: Responsive and accessible frontend

## Objective
Make the deck list, deck and card management, and study flows consistent and usable on desktop, tablet, and mobile.

## User story
As a student, I want to create decks, add cards, and study on my phone or computer with clear, accessible controls.

## Scope
- Apply a consistent, simple visual design to the deck list, deck detail/card form, and study experience.
- Adapt content, forms, cards, and actions for desktop, tablet, and narrow mobile viewports.
- Keep content within the viewport without unintended horizontal scrolling.
- Provide accessible labels, native keyboard-operable controls, logical keyboard navigation, and visible focus states.
- Show clear loading, empty, success, validation, and error states for deck creation, card creation, and study flows.
- Preserve existing server-side validation, persistence, and functionality.

## Acceptance criteria
- The deck list, deck detail/card management, and study views are usable at phone, tablet, and desktop widths.
- Content fits the viewport without unintended horizontal scrolling; inputs and actions remain readable and usable on narrow screens.
- Form fields have associated labels; validation feedback is announced and associated with invalid fields.
- Links, buttons, and inputs are keyboard operable and keyboard focus is clearly visible.
- Deck creation, card creation, and study actions provide clear pending, success, empty, and error feedback where applicable.
- Existing deck, card, and study behavior continues to work.

## Required tests
- Component or page tests cover the deck list, deck detail/card management, and study views, including key loading, empty, success, validation, and error states.
- Responsive styles are checked at mobile, tablet, and desktop breakpoints using the existing test or review approach; do not add packages without approval.
- Existing functional tests continue to pass.

## Dependencies
TICKET-003.

## Definition of Done
- All acceptance criteria are met.
- Tests are added or updated without removing, weakening, or skipping existing tests.
- No additional npm package is installed without approval.
- `npm test`, `npm run lint`, and `npm run build` pass.
- The complete diff is reviewed before any commit.
