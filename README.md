# Next.js Auth Starter Template

A production-ready Next.js starter template with authentication, type safety, and modern development tools.

> **⚠️ Note:** This is a **starter kit/boilerplate** to kickstart your projects. It comes pre-configured with authentication (login, registration, Google OAuth) but is meant to be customized and extended for your specific needs. It's not a complete application—it's your foundation to build upon!

## 🚀 Quick Start

### Prerequisites

- Node.js 18+
- npm, yarn, pnpm, or bun

### Installation

1. **Clone or use this template**

   ```bash
   git clone <your-repo-url>
   cd next-auth-starter
   ```

2. **Install dependencies**

   ```bash
   npm install
   # or
   yarn install
   # or
   pnpm install
   ```

3. **Configure environment variables**

   ```bash
   cp env.exemple .env.local
   ```

   Then edit `.env.local` with your actual values.

4. **Run the development server**

   ```bash
   npm run dev
   # or
   yarn dev
   # or
   pnpm dev
   # or
   bun dev
   ```

5. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 📁 Project Structure

This template follows a feature-based architecture with clear separation of concerns:

```
next-auth-starter/
├── app/                    # Next.js App Router (pages, layouts, API routes)
├── components/
│   └── common/            # Reusable UI components
├── contexts/              # React Context providers
├── hooks/                 # Custom React hooks
├── libs/                  # Third-party library configurations
├── providers/             # App-level providers (QueryProvider, SessionProvider, etc.)
├── services/              # API services and external integrations
├── validators/            # Zod validation schemas
├── types/                 # TypeScript types and enums
├── utils/                 # Utility functions
├── interfaces/            # TypeScript interfaces
├── constants/             # App constants and configuration
├── mocks/                 # Mock data for development/testing
├── store/                 # Global state management (Zustand/Redux)
└── public/                # Static assets
```

### 📚 Documentation

Each directory contains a README with detailed information:

- **[App Directory](./app/README.md)** - Next.js App Router, pages, and layouts
- **[Components](./components/common/README.md)** - Reusable UI components
- **[Contexts](./contexts/README.md)** - React Context implementations
- **[Hooks](./hooks/README.md)** - Custom React hooks
- **[Libs](./libs/README.md)** - Third-party library configurations
- **[Providers](./providers/README.md)** - App-level providers
- **[Services](./services/README.md)** - API services
- **[Validators](./validators/README.md)** - Zod validation schemas
- **[Types](./types/README.md)** - TypeScript types and enums
- **[Utils](./utils/README.md)** - Utility functions
- **[Interfaces](./interfaces/README.md)** - TypeScript interfaces
- **[Constants](./constants/README.md)** - Application constants
- **[Mocks](./mocks/README.md)** - Mock data
- **[Store](./store/README.md)** - State management

## 🛠 Tech Stack

### Core

- **[Next.js 15+](https://nextjs.org/)** - React framework with App Router
- **[React 18+](https://react.dev/)** - UI library
- **[TypeScript](https://www.typescriptlang.org/)** - Type safety

### Authentication

- **[NextAuth.js](https://next-auth.js.org/)** - Authentication for Next.js
- Google OAuth integration

### UI & Styling

- **[Tailwind CSS](https://tailwindcss.com/)** - Utility-first CSS framework
- **[HeroUI/NextUI](https://www.heroui.com/)** - Component library

### Data Fetching & State

- **[TanStack Query (React Query)](https://tanstack.com/query)** - Data fetching and caching
- **[Axios](https://axios-http.com/)** - HTTP client

### Validation & Forms

- **[Zod](https://zod.dev/)** - TypeScript-first schema validation
- **[@t3-oss/env-nextjs](https://env.t3.gg/)** - Environment variable validation

### Development Tools

- **[ESLint](https://eslint.org/)** - Code linting
- **[PostCSS](https://postcss.org/)** - CSS processing

## ✨ What's Included

This starter kit comes with essential features pre-configured and ready to use:

### ✅ Already Implemented

- **Login System**: Email/password authentication
- **User Registration**: Complete account creation flow
- **Google OAuth**: Social authentication ready
- **JWT Authentication**: Secure token-based auth with encryption
- **Session Management**: Persistent user sessions
- **Protected Routes**: Middleware for route protection
- **Full TypeScript**: Type safety throughout
- **Zod Validation**: Schema validation for all data
- **Responsive UI**: Mobile-first design with HeroUI/NextUI
- **Dark/Light Mode**: Theme switching support

### 🚀 Ready to Add

This is your foundation—build what you need:

- User profile management
- Role-based access control (enums already defined)
- Dashboard and analytics
- Email verification
- Password reset flow
- Two-factor authentication
- API integrations
- Payment processing
- And much more...

### Developer Experience

- ✅ Hot reload
- ✅ ESLint configuration
- ✅ Organized project structure
- ✅ Comprehensive documentation
- ✅ Mock data for development
- ✅ Error handling patterns
- ✅ Loading states
- ✅ Toast notifications

## 🔧 Environment Variables

Copy `env.exemple` to `.env.local` and configure the following:

### Required Variables

```env
# App Configuration
NEXT_PUBLIC_APP_BASE_URL="http://localhost:3000"
NEXT_PUBLIC_APP_NAME="Your App Name"
NEXT_PUBLIC_DEFAULT_LANGUAGE="en"

# Authentication
AUTH_SECRET="your_secret_key"
NEXTAUTH_URL="http://localhost:3000"
AUTH_GOOGLE_ID="your_google_id"
AUTH_GOOGLE_SECRET="your_google_secret"

# API Configuration
API_BASE_URL="your_api_base_url"
NEXT_PUBLIC_API_URL="your_api_base_url"

# Security
TOKEN_ENCRYPTION_KEY="your_encryption_key"
```

See `env.exemple` for all available variables.

## 🏗 Building for Production

```bash
# Build the application
npm run build

# Start production server
npm run start
```

## 📝 Scripts

```bash
npm run dev          # Start development server
npm run build        # Build for production
npm run start        # Start production server
npm run lint         # Run ESLint
```

## 🎨 Customization

### Adding a New Feature

1. Create feature directory in `app/`
2. Add services in `services/`
3. Create validators in `validators/`
4. Add types in `types/`
5. Build UI components in `components/`

### Adding a New API Endpoint

1. Create route in `app/api/[endpoint]/route.ts`
2. Add service in `services/api/`
3. Create validators in `validators/`
4. Add custom hook in `hooks/`

### Theme Customization

Edit `tailwind.config.ts` for theme configuration.

## 🔐 Security

- Environment variables validation with Zod
- JWT token encryption
- Secure authentication flow
- HTTP-only cookies
- CSRF protection
- API request validation

## 📖 Best Practices

### Code Organization

- Feature-based structure
- Separation of concerns
- Reusable components
- Type-safe code

### Performance

- Server Components by default
- Client Components only when needed
- Optimized images with `next/image`
- Code splitting

### Accessibility

- Semantic HTML
- ARIA labels
- Keyboard navigation
- Color contrast compliance

## 🤝 Contributing

This is a **starter kit** designed to help you kickstart your Next.js projects with authentication already configured. It's not a complete application, but rather a foundation you can build upon.

### Current Features

- ✅ Login system implemented
- ✅ User registration/account creation
- ✅ Google OAuth integration
- ✅ JWT authentication flow

### Ways to Contribute

We welcome contributions! Here's how you can help:

1. **Fork the Project**: Create your own version and customize it
2. **Request Features**: Open an issue to suggest new features or improvements
3. **Submit Pull Requests**: Fix bugs, add features, or improve documentation
4. **Report Issues**: Found a bug? Let us know!
5. **Share Feedback**: Tell us how you're using this starter kit

### Getting Started with Contributions

```bash
# Fork and clone the repository
git clone https://github.com/your-username/next-auth-starter.git

# Create a feature branch
git checkout -b feature/amazing-feature

# Make your changes and commit
git commit -m "Add some amazing feature"

# Push to your branch
git push origin feature/amazing-feature

# Open a Pull Request
```

### Guidelines

- Follow the existing code style and structure
- Update documentation for new features
- Test your changes before submitting
- Keep PRs focused on a single feature or fix

## 📄 License

See [LICENSE](./LICENSE) file for details.

## 🔗 Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [NextAuth.js Documentation](https://next-auth.js.org/)
- [TanStack Query Documentation](https://tanstack.com/query/latest)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [Zod Documentation](https://zod.dev/)

## 🚢 Deployment

### Vercel (Recommended)

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new)

1. Push code to GitHub
2. Import project in Vercel
3. Configure environment variables
4. Deploy

### Other Platforms

- **Docker**: Create Dockerfile for containerization
- **AWS**: Use AWS Amplify or ECS
- **Netlify**: Configure netlify.toml
- **Railway**: Direct GitHub integration

---

## 👨‍💻 Author

**Norbert Yemuang Bope**

This starter kit was created to help developers quickly bootstrap their Next.js projects with a solid authentication foundation. Feel free to use it, modify it, and make it your own!

### Connect & Support

- 🌟 Star this repo if you find it helpful
- 🐛 Report issues or bugs
- 💡 Suggest new features
- 🤝 Contribute to make it better

---

**Built with ❤️ using Next.js for you**
