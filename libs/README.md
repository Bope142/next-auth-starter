# Libs

## Overview

This directory contains configuration files, wrapper functions, and utilities for third-party libraries used in the application.

## Purpose

- Configure and initialize third-party libraries
- Create consistent wrappers around external dependencies
- Centralize library-specific logic
- Provide custom implementations and extensions
- Handle complex integrations

## Current Libraries

### API & Network

- **`axiosServer.ts`**: Axios instance for server-side API calls
- **`axiosErrorHandler.ts`**: Centralized error handling for Axios requests
- **`validateApiResponse.ts`**: API response validation utilities

### Authentication & Security

- **`cryptoToken.ts`**: Token encryption and decryption utilities
- **`verifyBearerToken.ts`**: Bearer token verification logic
- **`handleClientAuthError.ts`**: Client-side authentication error handling
- **`handleApiServerError.ts`**: Server-side API error handling

### Validation & Processing

- **`validateRequestBody.ts`**: Request body validation helpers
- **`responseHandler.ts`**: Response formatting and handling
- **`handleServerActionError.ts`**: Next.js Server Action error handling

### Actions & Safety

- **`safeAction.ts`**: Safe wrapper for server actions

## Best Practices

1. **Single Source of Truth**: Configure libraries once, use everywhere
2. **Type Safety**: Extend library types when needed
3. **Error Handling**: Implement consistent error handling patterns
4. **Documentation**: Comment on configuration choices
5. **Environment Aware**: Use environment variables for configuration
6. **Testing**: Mock libs in tests using the same interface

## Common Lib Patterns

### Axios Instance Configuration

```typescript
// libs/axiosServer.ts
import axios from "axios";
import { ENV } from "@/env";

export const axiosServer = axios.create({
  baseURL: ENV.API_BASE_URL,
  timeout: 10000,
  headers: {
    "Content-Type": "application/json",
  },
});

// Add interceptors
axiosServer.interceptors.request.use(
  (config) => {
    // Add auth token
    return config;
  },
  (error) => Promise.reject(error)
);
```

### Error Handler Pattern

```typescript
// libs/axiosErrorHandler.ts
import { AxiosError } from "axios";

export function handleAxiosError(error: unknown) {
  if (error instanceof AxiosError) {
    // Handle different error types
    if (error.response?.status === 401) {
      // Handle unauthorized
    }
  }
  throw error;
}
```

### Validation Pattern

```typescript
// libs/validateApiResponse.ts
import { z } from "zod";

export function validateApiResponse<T>(
  data: unknown,
  schema: z.ZodSchema<T>
): T {
  return schema.parse(data);
}
```

## Integration Libraries to Configure

### Already Configured

✅ Axios (HTTP client)
✅ Token encryption
✅ Error handling
✅ Response validation

### Common Additions

- **Prisma**: Database ORM configuration
- **NextAuth**: Extended auth configuration
- **Stripe**: Payment processing setup
- **SendGrid/Resend**: Email service configuration
- **Firebase**: Firebase SDK initialization
- **Supabase**: Supabase client setup
- **Socket.io**: WebSocket configuration

## Usage Example

```typescript
// In a service or API route
import { axiosServer } from "@/libs/axiosServer";
import { validateApiResponse } from "@/libs/validateApiResponse";
import { schemaUser } from "@/validators/users/validator.user-session";

async function fetchUser(id: string) {
  const response = await axiosServer.get(`/users/${id}`);
  return validateApiResponse(response.data, schemaUser);
}
```

## Difference: Libs vs Utils

- **Libs**: Third-party library wrappers and configurations
- **Utils**: Pure utility functions without external dependencies

## Security Considerations

1. **Never Commit Secrets**: Use environment variables
2. **Token Encryption**: Encrypt sensitive tokens before storage
3. **CORS Configuration**: Set appropriate CORS policies
4. **Rate Limiting**: Implement rate limiting in API clients
5. **Timeout Configuration**: Set reasonable timeouts

## Testing Libs

Mock libs in tests to avoid actual API calls:

```typescript
// __tests__/mocks/libs/axiosServer.ts
export const axiosServer = {
  get: jest.fn(),
  post: jest.fn(),
  // ...
};
```

## When to Add to Libs

- Configuring a new third-party library
- Creating a wrapper around external dependencies
- Implementing custom extensions for libraries
- Centralizing library-specific error handling
