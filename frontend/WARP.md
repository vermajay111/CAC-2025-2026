# WARP.md

This file provides guidance to WARP (warp.dev) when working with code in this repository.

## Development Commands

### Core Development
- `npm run dev` - Start Vite development server
- `npm run build` - Build production bundle
- `npm run preview` - Preview production build locally
- `npm run lint` - Run ESLint for code quality checks

### Package Management
- `npm install` - Install dependencies
- `npm install <package>` - Add new dependency

## Architecture Overview

### Tech Stack
This is a **React 19 + Vite** health reporting application (CheckUp App) with AI-powered doctor chat functionality.

**Key Technologies:**
- **Frontend Framework:** React 19 with Vite build tool
- **State Management:** Redux Toolkit for user/token state
- **API Management:** TanStack React Query for server state
- **Routing:** React Router DOM v7
- **Styling:** Tailwind CSS v4 with Shadcn UI components
- **Authentication:** JWT with automatic refresh token handling
- **Local Storage:** Dexie (IndexedDB) for offline data persistence
- **Icons:** Lucide React and Tabler Icons

### Project Structure
```
src/
├── components/
│   ├── ui/           # Shadcn UI components (reusable)
│   ├── custom/       # App-specific components
│   │   ├── navbar/   # App sidebar and navigation
│   │   ├── friends/  # User friends management
│   │   └── stepper/  # Multi-step form component
│   └── logic/        # Business logic (IndexedDB)
├── pages/            # Route components
├── slices/           # Redux state slices
├── utils/            # Authentication & utilities
├── hooks/            # Custom React hooks
└── lib/              # Utility functions
```

### Key Architectural Patterns

**State Management:**
- Redux store manages user authentication state and tokens
- React Query handles server state and API caching
- Cookies store JWT tokens with automatic refresh

**Authentication Flow:**
- JWT access tokens (5 min expiry) + refresh tokens (24 hour expiry)
- Automatic token refresh via Axios interceptors in `TokenRefresh.js`
- Protected routes use `ProtectedRoutes.jsx` wrapper
- Token state synced between Redux and cookies

**Data Persistence:**
- Form responses and chat history saved to `localStorage`
- User medical data persisted in IndexedDB via Dexie
- Offline-first approach for better UX

**Component Architecture:**
- Shadcn UI provides the design system foundation
- Custom components in `/custom` for app-specific logic
- Theme provider supports light/dark mode switching
- Mobile-responsive design patterns

### API Integration
- Backend: Django REST Framework at `http://127.0.0.1:8000`
- AI Chat: OpenRouter/OpenAI API integration
- Predictive Models: Scikit-Learn for health predictions
- Axios instance with automatic token refresh

### Import Aliases
- `@/` maps to `./src/` for cleaner imports
- Example: `import { Button } from "@/components/ui/button"`

## Development Guidelines

### Component Development
- Use Shadcn UI components as building blocks
- Follow the existing pattern for custom components in `/custom`
- Maintain mobile responsiveness with Tailwind utilities
- Use `cn()` utility from `@/lib/utils` for conditional styling

### State Management Best Practices
- Use Redux slices for authentication state only
- Prefer React Query for server state management
- Keep local component state minimal
- Sync critical state with localStorage/cookies

### Authentication Handling
- Always use `axiosInstance` from `TokenRefresh.js` for API calls
- Protected routes should wrap with `<ProtectRoute>` component
- Token expiration is handled automatically
- Check Redux token state for authentication status

### Code Quality
- ESLint configuration enforces React hooks rules
- Unused vars allowed if prefixed with capital letters
- React refresh enabled for development
- Component exports should be consistent

### Backend Communication
- API base URL: `http://127.0.0.1:8000`
- Token refresh endpoint: `/users/api/token/refresh/`
- Handle both access and refresh token rotation
- Implement proper error handling for auth failures