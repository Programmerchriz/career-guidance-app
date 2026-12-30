# Career Guidance Platform — Frontend

A modern React application that helps users discover suitable career paths through personalized assessments. Users can create an account, complete a career assessment, receive tailored career recommendations, explore career information, and manage their assessment history through an intuitive dashboard.

## Features

### MVP

- Modern Responsive Landing Page
- User Authentication
- Login and signup pages with links to switch between them
- User Profile
- Consistent authenticated navigation across assessment and recommendation flows
- Multi-Step Career Assessment
- Progress Tracking
- Personalized Career Recommendations
- Career Match Results
- Recommendation History
- Saved Careers
- User Dashboard
- Responsive Design
- Loading States & Error Handling

### Post MVP

- Careers Library
- Career Search & Filters
- Career Details
- Learning Resources
- Admin Dashboard
- Analytics & Reports

## Tech Stack

- React (Vite)
- TypeScript
- Tailwind CSS v4
- shadcn/ui
- React Router
- React Hook Form
- Zod
- Fetch API
- Neon Auth

## Project Structure

```text
src/
├── assets/
├── components/
├── layouts/
├── lib/
├── pages/
├── routes/
├── services/
├── types/
└── utils/
```

## Getting Started

```bash
npm install
npm run dev
```

The application will be available at:

```
http://localhost:5173
```

## Backend Repository

The frontend communicates with the Express backend through REST APIs.

npm install react-router-dom react-hook-form zod @hookform/resolvers lucide-react @neondatabase/neon-js clsx tailwind-merge class-variance-authority tailwindcss @tailwindcss/vite