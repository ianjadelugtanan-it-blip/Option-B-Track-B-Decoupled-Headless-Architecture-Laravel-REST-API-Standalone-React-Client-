# Campus Event Manager — Architectural Reflection Brief

## 1. Track Chosen & Justification
**Track B — Decoupled Headless Architecture (Laravel REST API + Standalone React Client)**

I chose **Option B (Decoupled Laravel API + Standalone React)** because it separates the backend data layer (`routes/api.php` returning JSON) from the frontend presentation layer (standalone Vite React app on `http://localhost:5173`). Even though it requires extra setup—such as configuring `config/cors.php` for cross-origin requests and managing two dev servers—it establishes clean API boundaries, independent frontend/backend scaling, and reusable JSON endpoints.

## 2. Scenario Analysis: Adding a React Native / Expo Mobile App
If the client later requests an Android/iOS mobile app using **React Native / Expo** sharing the same MySQL database, **Option B is already prepared for it**:
- **Impact on Architecture:** The existing Laravel REST API (`/api/events`) can immediately serve JSON to the React Native/Expo mobile app alongside the standalone React web client, without rewriting controllers or duplicating business logic.
- **Next Step for Auth:** If user authentication is added later, we can enable **Laravel Sanctum** token-based authentication so both the web client and mobile app authenticate statelessly against the same API.
