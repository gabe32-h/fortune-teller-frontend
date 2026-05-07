# Fortune Teller Frontend

React frontend application for the Fortune Teller platform built with React 18, TypeScript, Vite, Ant Design, and Tailwind CSS.

## Tech Stack

- **Framework**: React 18
- **Build Tool**: Vite
- **Language**: TypeScript
- **UI Library**: Ant Design
- **Styling**: Tailwind CSS
- **Routing**: React Router v6
- **State Management**: Zustand
- **Data Fetching**: React Query (TanStack Query)
- **HTTP Client**: Axios
- **Form Management**: React Hook Form
- **Validation**: Zod

## Prerequisites

- Node.js 18+
- npm or yarn

## Installation

```bash
# Install dependencies
npm install

# Link shared package (for local development)
cd ../fortune-teller-shared && npm link
cd ../fortune-teller-frontend && npm link @fortune-teller/shared

# Set up environment variables
cp .env.example .env
# Edit .env with your configuration
```

## Development

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Lint code
npm run lint

# Format code
npm run format

# Type check
npm run type-check
```

The development server will run on `http://localhost:5173`

## Project Structure

```
src/
├── components/      # Reusable components
│   ├── Layout/     # Layout components
│   └── ProtectedRoute.tsx
├── pages/          # Page components
│   ├── LoginPage.tsx
│   └── DashboardPage.tsx
├── services/       # API services
│   ├── api.ts
│   ├── auth.service.ts
│   ├── user.service.ts
│   └── fortune.service.ts
├── store/          # Zustand stores
│   └── auth.store.ts
├── hooks/          # Custom React hooks
│   ├── useAuth.ts
│   └── useFortune.ts
├── utils/          # Utility functions
│   ├── constants.ts
│   └── date.ts
├── types/          # TypeScript type definitions
├── App.tsx         # Main app component
├── main.tsx        # App entry point
└── index.css       # Global styles
```

## Features

- User authentication (login/register/logout)
- Protected routes with automatic token refresh
- Responsive design with Ant Design components
- Chinese localization
- Fortune reading categories
- User profile management
- Fortune history tracking
- Dark theme support (configurable)

## Available Routes

- `/login` - Login page
- `/register` - Registration page
- `/dashboard` - Main dashboard
- `/fortune/:category` - Fortune reading pages
- `/history` - Fortune history
- `/profile` - User profile
- `/marriage` - Marriage compatibility
- `/name` - Name analysis

## API Integration

The frontend connects to the backend API through Axios with automatic:
- JWT token attachment
- Token refresh on 401 errors
- Error handling
- Request/response interceptors

## Styling

The application uses a combination of:
- Ant Design components for UI elements
- Tailwind CSS for utility classes
- Custom CSS for specific styling needs

Note: Tailwind's preflight is disabled to avoid conflicts with Ant Design.

## Environment Variables

Create a `.env` file based on `.env.example`:

```env
VITE_API_BASE_URL=http://localhost:3000/api/v1
VITE_APP_NAME=Fortune Teller
```

## Build for Production

```bash
npm run build
```

The build output will be in the `dist` directory, ready for deployment.

## Deployment

The application can be deployed to:
- Vercel
- Netlify
- AWS S3 + CloudFront
- Any static hosting service

Make sure to:
1. Set the correct `VITE_API_BASE_URL` environment variable
2. Configure the backend CORS settings
3. Set up proper routing (for SPA)

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Contributing

1. Follow the TypeScript and ESLint configurations
2. Use Ant Design components when possible
3. Write meaningful component names
4. Keep components small and focused
5. Use custom hooks for reusable logic

## License

MIT
