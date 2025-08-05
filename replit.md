# Overview

This is a full-stack web application for Nafis Reflexology, a foot reflexology service business. The application serves as a professional website with booking functionality, blog content management, client testimonials, and contact forms. It's built as a modern React SPA with a Node.js/Express backend and uses PostgreSQL for data persistence.

The application provides a complete digital presence for the reflexology business, allowing clients to learn about services, read educational content, book appointments, and leave feedback. The design emphasizes wellness, healing, and professional healthcare aesthetics with a pink color scheme.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
- **React 18** with TypeScript for the user interface
- **Wouter** for client-side routing instead of React Router
- **Tailwind CSS** for styling with custom brand colors (pink theme)
- **shadcn/ui** component library for consistent UI components
- **Vite** as the build tool and development server
- **TanStack Query** for server state management and API calls
- **React Hook Form** with Zod validation for form handling

## Backend Architecture
- **Express.js** REST API server with TypeScript
- **In-memory storage** with interface-based design for easy database migration
- **Zod schemas** for request validation shared between client and server
- **Session-based** architecture (no authentication currently implemented)
- Modular route structure with centralized error handling

## Database Design
- **PostgreSQL** with Drizzle ORM for type-safe database operations
- **Shared schema** definitions between frontend and backend
- Tables for users, bookings, contact messages, blog posts, and testimonials
- UUID primary keys and automatic timestamp fields

## Key Features
- **Service booking system** with form validation and add-ons
- **Blog/content management** with featured posts and categories
- **Client testimonials** with rating system
- **Contact forms** for inquiries
- **FAQ section** with expandable content
- **Responsive design** optimized for mobile and desktop

## Design Patterns
- **Monorepo structure** with shared types and schemas
- **API-first design** with consistent REST endpoints
- **Component composition** using Radix UI primitives
- **Form validation** with client and server-side validation
- **Error boundaries** and loading states throughout the UI

# External Dependencies

## Core Framework Dependencies
- **React 18** - Frontend framework
- **Express.js** - Backend web framework
- **TypeScript** - Type safety across the stack
- **Vite** - Build tool and development server

## Database & ORM
- **PostgreSQL** - Primary database (via Neon Database serverless)
- **Drizzle ORM** - Type-safe database operations
- **@neondatabase/serverless** - Serverless PostgreSQL driver

## UI & Styling
- **Tailwind CSS** - Utility-first CSS framework
- **Radix UI** - Unstyled, accessible UI primitives
- **Lucide React** - Icon library
- **shadcn/ui** - Pre-built component library

## Form & Validation
- **React Hook Form** - Form state management
- **Zod** - Schema validation
- **@hookform/resolvers** - Form validation integration

## State Management
- **TanStack Query** - Server state management
- **React Context** - Client state management

## Development Tools
- **Replit** - Development environment integration
- **ESBuild** - Fast JavaScript bundler for production
- **PostCSS** - CSS processing with Autoprefixer

## Optional/Future Dependencies
- Session management with connect-pg-simple for PostgreSQL sessions
- Date manipulation with date-fns
- Enhanced carousel functionality with Embla Carousel