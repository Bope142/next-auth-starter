# Services

## Overview

This directory contains service modules that handle API calls, external integrations, and business logic.

## Purpose

- Centralize API communication logic
- Abstract data fetching from components
- Handle external service integrations
- Provide reusable data access methods
- Separate concerns (UI from data fetching)

## Recommended Structure

```
services/
├── api/              # API service modules
│   ├── auth.service.ts
│   ├── users.service.ts
│   └── products.service.ts
├── external/         # Third-party service integrations
│   ├── stripe.service.ts
│   └── analytics.service.ts
└── index.ts          # Service exports
```

## Service Pattern Example

### Basic API Service

```typescript
import { axiosServer } from "@/libs/axiosServer";
import type { User } from "@/validators/users/validator.user-session";

export class UserService {
  private static baseUrl = "/api/users";

  static async getUser(id: string): Promise<User> {
    const response = await axiosServer.get(`${this.baseUrl}/${id}`);
    return response.data;
  }

  static async updateUser(id: string, data: Partial<User>): Promise<User> {
    const response = await axiosServer.patch(`${this.baseUrl}/${id}`, data);
    return response.data;
  }

  static async deleteUser(id: string): Promise<void> {
    await axiosServer.delete(`${this.baseUrl}/${id}`);
  }
}
```

### With React Query

```typescript
// In your component or custom hook
import { useQuery } from "@tanstack/react-query";
import { UserService } from "@/services/api/users.service";

export function useUser(id: string) {
  return useQuery({
    queryKey: ["user", id],
    queryFn: () => UserService.getUser(id),
  });
}
```

## Best Practices

1. **Class-based or Function-based**: Choose one pattern and stick to it
2. **Error Handling**: Let services throw errors, handle them in components/hooks
3. **Type Safety**: Always type request/response data
4. **Single Responsibility**: One service per domain/entity
5. **Use Axios Instances**: Import from `libs/axiosServer.ts` or `libs/axiosClient.ts`
6. **Validation**: Validate responses using Zod schemas from `validators/`

## Service Types

### 1. API Services

Handle REST API calls to your backend.

### 2. Integration Services

Handle third-party APIs (Stripe, SendGrid, etc.).

### 3. Local Services

Handle browser APIs (localStorage, IndexedDB, etc.).

## Error Handling Pattern

```typescript
try {
  const user = await UserService.getUser(id);
  return user;
} catch (error) {
  // Use error handlers from libs/
  handleClientAuthError(error);
  throw error;
}
```

## Integration with Hooks

Services should be consumed via custom hooks (see `hooks/` directory):

```typescript
// hooks/users/useUser.ts
import { UserService } from "@/services/api/users.service";

export function useUser(id: string) {
  // Use React Query, SWR, or custom hook logic
  return useQuery(["user", id], () => UserService.getUser(id));
}
```

## When to Create a Service

- When making API calls
- When integrating external services
- When abstracting complex data fetching logic
- When the same API calls are used in multiple places
