# App Directory

## Overview

This directory contains the Next.js App Router structure with pages, layouts, and routing configuration.

## Purpose

- Define application routes and pages
- Organize layouts and templates
- Implement route groups and parallel routes
- Configure metadata and SEO
- Handle loading and error states

## Next.js App Router Structure

```
app/
├── layout.tsx              # Root layout (required)
├── page.tsx                # Home page
├── loading.tsx            # Loading UI
├── error.tsx              # Error UI
├── not-found.tsx          # 404 page
├── (auth)/                # Route group (no URL segment)
│   ├── login/
│   │   ├── page.tsx
│   │   └── layout.tsx
│   └── register/
│       └── page.tsx
├── (dashboard)/           # Route group
│   ├── layout.tsx
│   ├── analytics/
│   └── settings/
└── api/                   # API routes
    └── [...]/route.ts
```

## Route Groups

Route groups allow you to organize routes without affecting the URL structure.

### Naming Convention

Use parentheses to create route groups: `(group-name)/`

### Examples

#### Authentication Routes

```
app/
├── (auth)/
│   ├── login/
│   │   ├── page.tsx           # /login
│   │   └── _layout/
│   │       └── ContainerLogin.tsx
│   ├── register/
│   │   └── page.tsx           # /register
│   └── forgot-password/
│       └── page.tsx           # /forgot-password
```

#### Dashboard Routes

```
app/
├── (dashboard)/
│   ├── layout.tsx             # Shared dashboard layout
│   ├── overview/
│   │   └── page.tsx           # /overview
│   ├── analytics/
│   │   └── page.tsx           # /analytics
│   └── settings/
│       └── page.tsx           # /settings
```

#### Marketing vs App

```
app/
├── (marketing)/               # Public pages
│   ├── layout.tsx
│   ├── page.tsx              # / (homepage)
│   ├── about/
│   └── pricing/
├── (app)/                    # Protected app pages
│   ├── layout.tsx
│   └── dashboard/
```

## Layouts

### Root Layout (Required)

```typescript
// app/layout.tsx
import { Providers } from "@/providers";
import "@/public/global.css";

export const metadata = {
  title: "My App",
  description: "Application description",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
```

### Nested Layouts

```typescript
// app/(dashboard)/layout.tsx
import { Sidebar } from "@/components/dashboard/Sidebar";
import { Header } from "@/components/dashboard/Header";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="dashboard-layout">
      <Sidebar />
      <div className="main-content">
        <Header />
        <main>{children}</main>
      </div>
    </div>
  );
}
```

## Pages

### Basic Page

```typescript
// app/dashboard/page.tsx
export default function DashboardPage() {
  return (
    <div>
      <h1>Dashboard</h1>
    </div>
  );
}
```

### Dynamic Route Page

```typescript
// app/users/[id]/page.tsx
interface UserPageProps {
  params: { id: string };
  searchParams: { [key: string]: string | string[] | undefined };
}

export default async function UserPage({ params }: UserPageProps) {
  const user = await fetchUser(params.id);

  return (
    <div>
      <h1>{user.name}</h1>
    </div>
  );
}
```

### With Metadata

```typescript
// app/about/page.tsx
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Us",
  description: "Learn more about our company",
};

export default function AboutPage() {
  return <div>About</div>;
}
```

## Loading States

### Page Loading

```typescript
// app/dashboard/loading.tsx
export default function DashboardLoading() {
  return (
    <div className="loading-skeleton">
      <div className="skeleton-card" />
      <div className="skeleton-card" />
    </div>
  );
}
```

### Streaming with Suspense

```typescript
// app/dashboard/page.tsx
import { Suspense } from "react";
import { Analytics } from "./Analytics";

export default function DashboardPage() {
  return (
    <div>
      <h1>Dashboard</h1>
      <Suspense fallback={<div>Loading analytics...</div>}>
        <Analytics />
      </Suspense>
    </div>
  );
}
```

## Error Handling

### Error Boundary

```typescript
// app/dashboard/error.tsx
"use client";

export default function DashboardError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div>
      <h2>Something went wrong!</h2>
      <button onClick={() => reset()}>Try again</button>
    </div>
  );
}
```

### Not Found Page

```typescript
// app/not-found.tsx
import Link from "next/link";

export default function NotFound() {
  return (
    <div>
      <h2>Not Found</h2>
      <p>Could not find requested resource</p>
      <Link href="/">Return Home</Link>
    </div>
  );
}
```

## Component Organization

### Private Folders (Underscore Prefix)

Use `_` prefix for folders that shouldn't be routes:

```
app/
├── dashboard/
│   ├── page.tsx
│   ├── _components/        # Not a route
│   │   ├── DashboardHeader.tsx
│   │   └── DashboardStats.tsx
│   └── _layout/           # Not a route
│       └── DashboardContainer.tsx
```

### Layout Components

```typescript
// app/dashboard/_layout/DashboardContainer.tsx
export function DashboardContainer({ children }) {
  return <div className="dashboard-container">{children}</div>;
}
```

## API Routes

### Basic API Route

```typescript
// app/api/users/route.ts
import { NextResponse } from "next/server";

export async function GET() {
  const users = await fetchUsers();
  return NextResponse.json(users);
}

export async function POST(request: Request) {
  const body = await request.json();
  const user = await createUser(body);
  return NextResponse.json(user, { status: 201 });
}
```

### Dynamic API Route

```typescript
// app/api/users/[id]/route.ts
interface RouteParams {
  params: { id: string };
}

export async function GET(request: Request, { params }: RouteParams) {
  const user = await fetchUser(params.id);
  return NextResponse.json(user);
}
```

## Middleware

```typescript
// middleware.ts (root level)
import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function middleware(request: NextRequest) {
  // Authentication, redirects, etc.
  return NextResponse.next();
}

export const config = {
  matcher: ["/dashboard/:path*", "/admin/:path*"],
};
```

## Best Practices

### 1. Route Organization

- Use route groups for logical organization
- Keep related routes together
- Use `_` prefix for non-route folders
- Implement proper loading and error states

### 2. Data Fetching

- Use Server Components for data fetching
- Implement proper caching strategies
- Use `loading.tsx` for loading states
- Handle errors with `error.tsx`

### 3. Metadata & SEO

- Define metadata in layouts and pages
- Use dynamic metadata for dynamic routes
- Implement proper OpenGraph tags
- Add structured data when appropriate

### 4. Performance

- Use Server Components by default
- Add `"use client"` only when needed
- Implement proper code splitting
- Optimize images with `next/image`

### 5. Security

- Implement authentication checks
- Use middleware for protected routes
- Validate API inputs
- Handle errors securely

## Feature-Based Organization

### Recommended Structure

```
app/
├── (marketing)/           # Public pages
├── (app)/                # Authenticated app
│   ├── (dashboard)/
│   │   ├── _components/  # Dashboard-specific components
│   │   ├── _hooks/       # Dashboard-specific hooks
│   │   └── analytics/
│   └── (settings)/
└── api/
    ├── users/
    └── products/
```

## Server vs Client Components

### Server Components (Default)

- Fetch data directly
- Access backend resources
- Keep sensitive info on server
- Reduce client bundle size

### Client Components (`"use client"`)

- Use hooks (useState, useEffect, etc.)
- Handle browser events
- Use browser-only APIs
- Interactive components

```typescript
// Server Component (default)
export default async function Page() {
  const data = await fetchData();
  return <div>{data.title}</div>;
}

// Client Component
("use client");
export default function InteractivePage() {
  const [count, setCount] = useState(0);
  return <button onClick={() => setCount(count + 1)}>{count}</button>;
}
```

## Migration from Pages Router

If migrating from the Pages Router:

1. Move pages to app directory
2. Convert `_app.tsx` to `layout.tsx`
3. Convert `_document.tsx` to root layout
4. Update data fetching patterns
5. Migrate API routes

## Resources

- [Next.js App Router Documentation](https://nextjs.org/docs/app)
- [Routing Fundamentals](https://nextjs.org/docs/app/building-your-application/routing)
- [Data Fetching](https://nextjs.org/docs/app/building-your-application/data-fetching)
