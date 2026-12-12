# TICKET-005: Vercel deployment

## Objective
Make the Next.js application deployable on Vercel early, using a minimal skeleton deployment that can be updated as later feature tickets land.

## User story
As the project owner, I want the application skeleton deployed on Vercel so there is an accessible deployment target from the start.

## Scope
- Configure the project for Vercel deployment.
- Document required environment variable names and setup without including secret values.
- Deploy the Ticket 001 application skeleton and confirm the deployment is reachable.
- Document how to deploy subsequent changes.

## Acceptance criteria
- The Ticket 001 application skeleton builds and deploys on Vercel.
- The deployed application is reachable at its Vercel deployment URL.
- Required environment variable names and configuration steps are documented without credentials.
- No environment files, secret values, or Supabase secret keys are committed or exposed to browser code.
- The deployment process is documented for subsequent updates.

## Required tests
- `npm run build` passes for the deployable application.
- Vercel deployment build completes successfully.
- A smoke check confirms the deployment URL serves the application.

## Dependencies
TICKET-001 only.

## Definition of Done
- Acceptance criteria are met.
- The deployment and its setup steps are documented.
- No credentials or environment files are committed.
- `npm test`, `npm run lint`, and `npm run build` pass for the project state being deployed.
- The diff is reviewed before any commit.
