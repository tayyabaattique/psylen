# Overview

Psylen is a mental wellness companion web application designed to provide interactive activities for peace and reflection. The application offers various mindfulness and creative activities including digital doodle/drawing, mindful coloring, breathing exercises, grounding techniques, and reflective journaling. Built as a full-stack application with a React frontend and Express backend, it focuses on helping users practice mental wellness through engaging, accessible activities.

# User Preferences

Preferred communication style: Simple, everyday language.
Purpose: Portfolio project (first-time developer building for showcase).

# System Architecture

## Frontend Architecture

The client is built using **React 18** with **TypeScript** and follows a component-based architecture:

- **Routing**: Uses `wouter` for lightweight client-side routing
- **State Management**: React Query (TanStack Query) for server state management and local React state for UI state
- **UI Framework**: Custom component library built with Radix UI primitives and Tailwind CSS for styling
- **Styling**: Tailwind CSS with custom CSS variables for theming, including a carefully crafted color palette (matcha, lavender, powder-blue, sage)
- **Build Tool**: Vite for fast development and optimized builds
- **Progressive Web App**: Includes service worker and manifest for offline capabilities

## Backend Architecture

The server uses **Node.js** with **Express** and follows a RESTful API design:

- **Runtime**: Node.js with ES modules
- **Framework**: Express.js for HTTP server and middleware
- **Database ORM**: Drizzle ORM for type-safe database operations
- **Schema Validation**: Zod schemas for request/response validation
- **Storage Pattern**: Interface-based storage layer with in-memory implementation (MemStorage class)

## Data Architecture

**Database Schema** (PostgreSQL with Drizzle ORM):
- `users` - User accounts and authentication
- `journal_entries` - Reflective journal entries with mood tracking
- `activity_sessions` - Completed activity sessions with session data
- `drawings` - User-created artwork stored as base64 canvas data
- `user_progress` - Activity completion tracking and streaks

**Storage Interface**: Abstracted storage layer allowing for easy switching between implementations (currently uses in-memory storage with database schema ready)

## Activity System

The application implements a modular activity system:

- **Breathing Exercises**: 4-7-8 breathing technique with animated visual guidance
- **Grounding Techniques**: 5-4-3-2-1 sensory grounding exercise
- **Digital Doodle**: Canvas-based drawing with multiple tools and colors
- **Mindful Coloring**: Placeholder for future meditative coloring pages
- **Reflective Journal**: Text-based journaling with mood tracking and privacy settings

Each activity includes:
- Custom React hooks for state management
- Progress tracking and session saving
- Responsive design for mobile and desktop
- Accessibility features and semantic markup

## Development Architecture

- **Development Server**: Vite dev server with HMR for frontend
- **Build Process**: Separate builds for client (Vite) and server (esbuild)
- **Development Tools**: TypeScript for type safety, ESLint configuration ready
- **Environment Configuration**: Supports both development and production modes

# External Dependencies

## Database & Storage
- **Neon Database**: Serverless PostgreSQL database (configured via DATABASE_URL)
- **Drizzle Kit**: Database migrations and schema management
- **Connect-pg-simple**: PostgreSQL session store for Express sessions

## UI & Styling
- **Radix UI**: Comprehensive set of accessible UI primitives
- **Tailwind CSS**: Utility-first CSS framework with custom design system
- **Lucide React**: Icon library for consistent iconography
- **Google Fonts**: Poppins font family for typography

## State & Data Management
- **TanStack React Query**: Server state management and caching
- **React Hook Form**: Form handling with validation
- **Zod**: Schema validation for forms and API requests

## Canvas & Drawing
- **HTML5 Canvas API**: Native browser canvas for drawing functionality
- **Base64 encoding**: For storing and retrieving canvas artwork

## Progressive Web App
- **Service Worker**: For offline functionality and caching
- **Web App Manifest**: PWA configuration with app icons and shortcuts

## Development & Build Tools
- **Vite**: Frontend build tool and dev server
- **esbuild**: Fast JavaScript bundler for server builds
- **PostCSS**: CSS processing with Autoprefixer
- **TypeScript**: Static type checking across the entire codebase

The application is designed to be deployed on platforms like Replit with minimal configuration, requiring only a DATABASE_URL environment variable for the PostgreSQL database connection.