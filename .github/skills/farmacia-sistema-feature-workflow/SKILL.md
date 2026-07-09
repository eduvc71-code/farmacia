---
name: farmacia-sistema-feature-workflow
description: "Use when implementing, debugging, or extending features in this pharmacy management app. It guides the agent through backend and frontend changes, validation, and verification for the Express/Sequelize and React/Vite stack."
---

# Farmacia Sistema Feature Workflow

## When to Use
- Add or modify a feature in the backend or frontend
- Fix a bug in products, sales, clients, authentication, or invoices
- Trace an issue from request to UI and back to the database
- Prepare a change for review in this repository

## Procedure
1. Understand the request and define the affected area.
   - Identify whether the change belongs in the backend, the frontend, or both.
   - Review the relevant routes, controllers, models, services, pages, and components.

2. Trace the current flow end to end.
   - Follow the request path from the UI entry point to the API route and the persistence layer.
   - Note any existing validation, authentication, or business rules that must be preserved.

3. Implement the smallest change that satisfies the requirement.
   - Update backend logic first when the issue affects data handling, validation, or business rules.
   - Update frontend state, forms, services, and views when the issue affects user interaction or display.
   - Keep changes consistent across related layers when the same data is used in multiple places.

4. Validate the result.
   - Check for syntax or import issues in the edited files.
   - Verify that the change works in the expected flow and does not break adjacent behavior.
   - If available, run the relevant backend or frontend commands and inspect the output.

5. Summarize the completed work.
   - Mention the files changed and the behavior that was added or fixed.
   - Call out any assumptions, follow-up tasks, or remaining risks.

## Completion Checklist
- The affected backend and/or frontend layers were updated
- The change preserves existing rules and security behavior
- Relevant validation or verification was performed
- The final summary explains what changed and how it was checked

## Project Notes
- Backend work typically involves Express routes, controllers, models, services, and validation middleware.
- Frontend work typically involves React pages, components, services, and shared context or hooks.
- The repository is organized around products, sales, clients, authentication, and invoices.
