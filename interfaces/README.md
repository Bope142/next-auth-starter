# Interfaces

## Overview

This directory contains TypeScript interfaces that define contracts and shapes for complex objects, component props, and function signatures.

## Purpose

- Define complex object structures
- Establish contracts between modules
- Type component props and state
- Document expected data shapes
- Ensure consistency across the codebase

## Current Interfaces

### `interface.result-actions.ts`

Defines the shape of action results, typically used with Server Actions or async operations.

## Structure

```
interfaces/
├── components/       # Component prop interfaces
├── api/             # API contract interfaces
├── services/        # Service method interfaces
└── common/          # Shared interfaces
```

## Best Practices

1. **Naming Convention**: Use `interface.[name].ts` for files, PascalCase for interfaces
2. **Prefix with "I"**: Optional, but can help distinguish interfaces from types
   ```typescript
   export interface IUserProfile { ... }
   ```
3. **Extend When Possible**: Use interface extension for reusability
   ```typescript
   interface Base {
     id: string;
   }
   interface Extended extends Base {
     name: string;
   }
   ```
4. **Documentation**: Add JSDoc comments for complex interfaces
5. **Avoid Redundancy**: Don't duplicate types from validators/types

## Interface vs Type

Use **interfaces** when:

- Defining object shapes
- Planning to extend/implement
- Working with classes
- Need declaration merging

Use **types** (in `types/`) when:

- Creating unions or intersections
- Working with primitives
- Using complex type operations
- Need computed properties

## Common Interface Patterns

### Component Props Interface

```typescript
export interface IButtonProps {
  children: React.ReactNode;
  variant?: "primary" | "secondary";
  onClick?: () => void;
  disabled?: boolean;
}
```

### API Response Interface

```typescript
export interface IApiResponse<T> {
  success: boolean;
  data?: T;
  error?: {
    message: string;
    code: string;
  };
  meta?: {
    page: number;
    total: number;
  };
}
```

### Action Result Interface

```typescript
export interface IActionResult<T = unknown> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}
```

### Service Interface

```typescript
export interface IUserService {
  getUser(id: string): Promise<User>;
  updateUser(id: string, data: Partial<User>): Promise<User>;
  deleteUser(id: string): Promise<void>;
}
```

## Usage Example

```typescript
import { IActionResult } from "@/interfaces/interface.result-actions";

async function loginAction(
  credentials: LoginCredentials
): Promise<IActionResult<UserSession>> {
  try {
    const session = await authenticate(credentials);
    return {
      success: true,
      data: session,
      message: "Login successful",
    };
  } catch (error) {
    return {
      success: false,
      error: "Invalid credentials",
    };
  }
}
```

## Generic Interfaces

Create reusable generic interfaces:

```typescript
export interface IPageProps<T = unknown> {
  params: { id: string };
  searchParams: { [key: string]: string | string[] | undefined };
  data?: T;
}
```

## When to Create an Interface

- Defining component props
- Creating API contracts
- Establishing service contracts
- Defining complex object shapes used across multiple files
- Planning for future extensions

## Integration with Other Directories

- **Validators**: Interfaces can match validator types
  ```typescript
  import { UserSession } from "@/validators/users/validator.user-session";
  export interface IUserSessionProps {
    session: UserSession;
  }
  ```
- **Types**: Interfaces can use types from types directory
- **Services**: Interfaces define service contracts

## Real-World Examples

```typescript
// interface.pagination.ts
export interface IPaginationParams {
  page: number;
  limit: number;
  sortBy?: string;
  order?: "asc" | "desc";
}

// interface.form.ts
export interface IFormState<T> {
  values: T;
  errors: Partial<Record<keyof T, string>>;
  touched: Partial<Record<keyof T, boolean>>;
  isSubmitting: boolean;
}
```
