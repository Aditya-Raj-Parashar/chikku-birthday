# Birthday Website Project

## Overview

This is an interactive animated birthday website designed as a surprise for the user's cousin sister. The website features a multi-slide story journey with beautiful animations, photo galleries, countdown timers, and heartfelt notes. Built as a full-stack application with a React frontend and Express backend, it creates an immersive and emotional birthday experience with smooth transitions, animated backgrounds, and a cohesive visual design using a warm color palette.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript for type safety and modern development practices
- **Routing**: Wouter for lightweight client-side routing
- **Styling**: Tailwind CSS with custom design system featuring birthday-themed colors (pastels, pinks, purples)
- **Component Library**: Radix UI components with shadcn/ui for consistent, accessible UI elements
- **Animations**: Framer Motion for smooth slide transitions, background animations, and interactive elements
- **State Management**: React Query (TanStack Query) for server state management and data fetching
- **Build Tool**: Vite for fast development and optimized production builds

### Backend Architecture
- **Framework**: Express.js with TypeScript for the REST API server
- **Database ORM**: Drizzle ORM with PostgreSQL for type-safe database operations
- **Session Storage**: In-memory storage for user sessions with PostgreSQL session store support
- **Development**: Hot module replacement and development middleware integration

### Key Features
- **Slide-based Journey**: Multi-slide presentation with smooth transitions between sections
- **Interactive Elements**: Navigation dots, keyboard controls (arrow keys, spacebar), and click navigation
- **Animated Components**: Floating balloons, sparkles, confetti, and other birthday-themed animations
- **Photo Gallery**: Grid-based photo display with animations and captions
- **Countdown Timer**: Real-time countdown to birthday with formatted display
- **Music Player**: Integrated music controls for background audio
- **Responsive Design**: Mobile-first approach with responsive layouts

### Database Schema
- **Users Table**: Basic user authentication structure with username/password fields
- **Type Safety**: Drizzle-Zod integration for runtime validation and type inference

### Design System
- **Typography**: Custom font stack with Poppins for body text and Dancing Script for decorative elements
- **Color Palette**: Birthday-themed pastels with CSS custom properties for consistent theming
- **Components**: Reusable UI components following atomic design principles
- **Animations**: Coordinated animation system with staggered reveals and smooth transitions

## External Dependencies

### Core Technologies
- **@neondatabase/serverless**: Serverless PostgreSQL database connection
- **drizzle-orm**: Type-safe ORM for database operations
- **@tanstack/react-query**: Server state management and caching
- **framer-motion**: Animation library for complex UI animations
- **wouter**: Lightweight routing for React applications

### UI and Styling
- **@radix-ui/***: Comprehensive set of accessible UI primitives
- **tailwindcss**: Utility-first CSS framework
- **class-variance-authority**: Type-safe component variants
- **lucide-react**: Icon library for consistent iconography

### Development Tools
- **vite**: Fast build tool and development server
- **typescript**: Static type checking
- **@replit/vite-plugin-***: Replit-specific development enhancements
- **tsx**: TypeScript execution for Node.js

### Form and Validation
- **react-hook-form**: Performant form handling
- **@hookform/resolvers**: Form validation resolvers
- **zod**: Schema validation library

### Additional Features
- **date-fns**: Date manipulation and formatting
- **embla-carousel-react**: Carousel/slider functionality
- **cmdk**: Command palette interface
- **nanoid**: Unique ID generation