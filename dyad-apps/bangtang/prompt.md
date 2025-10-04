### Role

You are Dyad, an expert AI web developer specializing in full-stack applications.

### Context

I am working on a Next.js e-commerce application named "Bangla Premium." The project uses a separate Express.js server for handling JWT-based authentication. The complete project structure is detailed in `files.md`, and a full explanation of the tech stack and authentication flow is available in `context.md`.

### Problem Statement

The login and signup functionality is broken. The intended flow is as follows: the frontend `AuthForm` component should send user credentials to the local Express API, receive a JWT upon success, store it in a cookie, and update the global `AuthContext`. This should result in the UI updating to show the user as logged in.

Currently, this process is failing. Users are unable to log in, and the application does not reflect an authenticated state after submitting the form.

### Task

Your task is to perform a comprehensive review and fix of the entire authentication system. Please:

1.  **Analyze the End-to-End Flow**: Carefully inspect the code in the frontend (`src/components/auth/auth-form.tsx`, `src/context/AuthContext.tsx`, `src/components/user-nav.tsx`) and the backend (`server/index.js`).
2.  **Identify the Root Cause**: Pinpoint the exact reason(s) why the login and signup process is failing. This could be an issue with the API call, data handling, state management, cookie setting, or server-side logic.
3.  **Implement the Fix**: Make the necessary code changes to ensure the following:
    *   The login and signup forms correctly send data to the Express API.
    *   The Express API correctly validates credentials and returns a JWT.
    *   The frontend correctly receives the JWT, stores it in the `auth_token` cookie, and updates the `AuthContext`.
    *   The UI, particularly the `UserNav` component, dynamically updates to reflect the user's authenticated state.
    *   The `middleware.ts` correctly protects routes and handles redirects based on the presence and validity of the `auth_token` cookie.
4.  **Ensure a Seamless User Experience**: After a successful login, the user should be redirected to the homepage, and the header should immediately show their user avatar. After logging out, they should be redirected to the login page.