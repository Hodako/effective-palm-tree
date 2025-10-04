## Project Overview: Bangla Premium

This project is an e-commerce web application for selling digital subscriptions and services.

### Technology Stack

*   **Frontend**: Next.js (App Router), React, TypeScript
*   **UI/Styling**: Tailwind CSS, Shadcn/UI components
*   **Backend**: A dedicated Express.js server for handling authentication, located in `server/index.js`.
*   **Database**: PostgreSQL, managed with Prisma ORM.
*   **Authentication**: A custom JWT-based authentication system.

### Authentication Flow

1.  **User Interaction**: The user enters their credentials into the `AuthForm` component on either the `/login` or `/signup` page.
2.  **API Request**: The `AuthForm` component sends a `POST` request to the local Express API (e.g., `http://localhost:3001/api/auth/login`).
3.  **Backend Processing**: The Express server (`server/index.js`) receives the request. It validates the input, checks the credentials against the user data in the database (via Prisma), and hashes/compares passwords using `bcryptjs`.
4.  **JWT Generation**: Upon successful authentication, the Express server generates a JSON Web Token (JWT) containing the user's payload (ID, name, email, role).
5.  **API Response**: The server sends a JSON response back to the frontend, including the JWT and user data.
6.  **Frontend State Management**: The `AuthContext` (`src/context/AuthContext.tsx`) receives the token and user data. It stores the JWT in a browser cookie named `auth_token` and updates its internal state to reflect that the user is now authenticated.
7.  **UI Update**: Components like `UserNav` consume the `AuthContext` to update the UI, showing the user's avatar and account options instead of a "Login" button.
8.  **Routing**: The `middleware.ts` file inspects the `auth_token` cookie on incoming requests to protect routes like `/account` and handle redirects for authenticated or unauthenticated users.

### Current Problem

The primary issue is that the login and signup functionality is not working as expected. Despite the code being in place, users are unable to successfully log in. The frontend form may not be correctly communicating with the backend, or the frontend state may not be updating correctly after receiving a successful response from the API. The goal is to debug and fix this entire authentication flow to be seamless and reliable.