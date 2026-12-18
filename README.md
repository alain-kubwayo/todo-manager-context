# React Context API – Authentication

This project demonstrates how to use React's Context API to manage shared application state and implement authentication.

## Getting Started

### 1. Clone the repository

```bash
git clone <repository-url>
```

### 2. Navigate into the project

```bash
cd <project-folder>
```

### 3. Install dependencies

```bash
npm install
```

### 4. Configure environment variables

Create a `.env` file in the root directory and add your backend API URL:

```env
VITE_API_URL=http://localhost:3000
```

Make sure the backend server is running at the configured URL.

### 5. Start the development server

```bash
npm run dev
```

Open the local URL displayed in your terminal, usually:

`http://localhost:5173`

## Things to Look Out For

1. **Backend availability:** The backend API must be running before you test authentication.

2. **Environment variables:** Ensure `VITE_API_URL` points to the correct backend URL. Restart the Vite development server whenever you change the `.env` file.

3. **Cookie authentication:** Axios is configured with `withCredentials: true`. Ensure the backend allows credentialed CORS requests and correctly sets authentication cookies.

4. **Session restoration:** When the application starts, it calls `/auth/me` to check whether a user is already authenticated. You should not need to log in again if a valid session exists.

5. **Login and logout:** Test both operations and verify that the application updates the authentication state correctly.

6. **Protected routes:** Unauthenticated users should be redirected to `/login`, while authenticated users should be able to access the protected application.

7. **Context Provider:** Components that need authentication information must be rendered inside `AuthContextProvider`.

## Available Script

| Command | Description |
|---|---|
| `npm run dev` | Starts the development server |

## Important

Make sure the backend is running and the API URL is correctly configured before testing the authentication flow.

# Challenge: Add Theme Switching Using Context API

## Your Task

Clone the project repository and extend the existing application by implementing a theme-switching feature using **React Context API**.

## Requirements

1. Create a `ThemeContext` to manage the application's theme.
2. Support two themes: `light` and `dark`.
3. Create a custom hook called `useTheme()` to access the current theme and the function for switching themes.
4. Add a theme toggle button to the Navbar.
5. When the user switches themes, the entire application should update, including the Navbar, Sidebar and Main Content.
6. The application should start in Light Mode.

## Important Instructions

- Do not pass the theme through props.
- Do not create separate theme states in individual components.
- Use Context API to share the theme across components.
- Use TypeScript to define your context types.
- Keep the existing application structure and functionality intact.

## Bonus Challenge

Make the application remember the user's selected theme even after refreshing the browser using `localStorage`.

## Expected Outcome

A working Light/Dark Mode feature implemented using React Context API, without prop drilling.
