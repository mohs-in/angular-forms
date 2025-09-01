# Copilot Instructions for CustomForm

## Project Overview
- **Framework:** Angular (CLI v20.1.5)
- **Main App Directory:** `src/app/`
- **Key Features:** Custom form handling, user services, modular structure.

## Architecture & Data Flow
- **Entry Point:** `src/main.ts` (browser) and `src/main.server.ts` (server-side rendering)
- **App Module:** `src/app/app.ts` is the root module; routes defined in `app.routes.ts` and `app.routes.server.ts`.
- **Form Feature:** All form logic is in `src/app/form/` (`form.ts`, `form.html`, `form.css`).
- **Services:** User-related logic is in `src/app/services/user-service.ts` and interfaces in `src/app/interfaces/users.ts`.
- **Server Integration:** `src/server.ts` and `db.json` for mock API/data (use `json-server --watch db.json`).

## Developer Workflows
- **Start Dev Server:** `ng serve` (or `npm start`)
- **Run Unit Tests:** `ng test` (or `npm test`)
- **Build:** `ng build`
- **Mock API:** `json-server --watch db.json` (for local API simulation)

## Project-Specific Patterns
- **Routing:** Defined in `app.routes.ts` (client) and `app.routes.server.ts` (SSR).
- **Component Structure:** Each feature (e.g., form) has its own folder with `.ts`, `.html`, `.css`, and `.spec.ts` files.
- **Service Usage:** Services are injected via Angular's DI; see `user-service.ts` for examples.
- **Interfaces:** All shared types/interfaces are in `src/app/interfaces/`.
- **Testing:** Specs for components/services are in the same folder as their implementation.

## Integration Points
- **External:** Uses Angular CLI, Karma (unit tests), and json-server (mock API).
- **Data Flow:** Components interact with services for data; services use mock API endpoints defined in `db.json`.

## Conventions
- **File Naming:** Use kebab-case for files and folders.
- **Component Structure:** Keep logic, template, and styles in separate files within feature folders.
- **Mock Data:** All mock data for development/testing is in `db.json`.

## Examples
- To add a new feature, create a folder in `src/app/`, add `.ts`, `.html`, `.css`, and `.spec.ts` files, and update routing as needed.
- To extend user logic, update `user-service.ts` and `users.ts`.

---
For more details, see `README.md` and key files in `src/app/`.
