# Manuela Missions Nonprofit Website

## Overview

This is a full-stack web application for Manuela Missions, a faith-based nonprofit organization founded in 2004 in Nigeria. The organization provides trauma-informed care and support to survivors of violence, underserved youth, and vulnerable individuals through three core programs: Education, Health, and Empowerment. The website serves as their primary digital presence, featuring program information, donation capabilities, volunteer registration, and contact forms.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React with TypeScript, built using Vite for fast development and optimized builds
- **Styling**: Tailwind CSS with shadcn/ui component library for consistent, accessible design
- **Routing**: Wouter for lightweight client-side routing (pages: Home, Programs, About, Contact, Donate, Volunteer)
- **State Management**: TanStack Query (React Query) for server state management and API data fetching
- **Form Handling**: React Hook Form with Zod validation for type-safe form validation
- **UI Components**: Comprehensive set of Radix UI primitives wrapped in shadcn/ui components
- **Layout**: Responsive design with mobile-first approach, includes navigation header and footer

### Backend Architecture
- **Runtime**: Node.js with Express.js server framework
- **API Design**: RESTful API endpoints for contact forms, volunteer registration, and donation processing
- **Validation**: Zod schemas shared between frontend and backend for consistent data validation
- **Error Handling**: Centralized error handling middleware with structured error responses
- **Development**: Hot module replacement via Vite integration for seamless development experience

### Data Storage Solutions
- **Database**: PostgreSQL with Drizzle ORM for type-safe database operations
- **Database Provider**: Neon Database (serverless PostgreSQL)
- **Schema Management**: Drizzle migrations with shared TypeScript schema definitions
- **Storage Abstraction**: Interface-based storage layer with in-memory fallback for development
- **Data Models**: Three main entities - Contacts, Volunteers, and Donations with UUID primary keys

### Authentication and Authorization
- Currently implemented as a public-facing website without user authentication
- All forms are publicly accessible for community engagement
- Server-side validation ensures data integrity and security

### Development and Build Architecture
- **Build System**: Vite for frontend bundling, esbuild for server compilation
- **TypeScript**: Strict typing throughout the application with shared types
- **Code Organization**: Monorepo structure with shared schemas and utilities
- **Development Workflow**: Integrated development server with file watching and hot reloading

## External Dependencies

### Database Services
- **Neon Database**: Serverless PostgreSQL hosting with connection pooling
- **Drizzle ORM**: Type-safe database operations and migrations

### UI and Styling
- **Tailwind CSS**: Utility-first CSS framework for responsive design
- **shadcn/ui**: Pre-built accessible component library based on Radix UI
- **Radix UI**: Headless UI primitives for accessibility and functionality
- **Lucide React**: Icon library for consistent iconography

### Development Tools
- **Vite**: Frontend build tool and development server
- **TypeScript**: Static type checking and enhanced developer experience
- **TanStack Query**: Server state management and caching
- **React Hook Form**: Form state management and validation
- **Zod**: Runtime type validation and schema parsing

### Fonts and Assets
- **Google Fonts**: Inter font family for typography
- **Unsplash**: External image hosting for hero and program images

### Hosting and Deployment
- **Replit**: Development and hosting platform with integrated tooling
- **Static Asset Serving**: Express.js serves built frontend assets in production