# Types

## Overview

This directory contains TypeScript type definitions, interfaces, and enums used throughout the application.

## Purpose

- Define shared TypeScript types
- Declare module augmentations
- Store enum definitions
- Maintain type consistency across the application

## Structure

```
types/
├── enums/          # Enum definitions
│   └── users/      # User-related enums
├── next-auth.d.ts  # NextAuth type extensions
└── stats.ts        # Statistics types
```

## Current Files

### `enums/`

Contains all enum definitions:

- **`users/enum.user-role.ts`**: User role enums (ADMIN, MANAGER, EMPLOYEE, etc.)
- Organize enums by feature/domain

### `next-auth.d.ts`

Type augmentation for NextAuth.js:

- Extends default Session and JWT types
- Adds custom user properties
- Ensures type safety with authentication

### `stats.ts`

Statistical data types:

- Dashboard metrics
- Analytics data structures
- KPI types

## Best Practices

1. **Naming Convention**:
   - Types: PascalCase (e.g., `UserProfile`)
   - Enums: UPPER_SNAKE_CASE (e.g., `USER_ROLE`)
   - Files: `enum.[name].ts` or descriptive names
2. **Organization**: Group related types by feature/domain
3. **Documentation**: Add JSDoc comments for complex types
4. **Reusability**: Create generic/utility types when applicable
5. **Avoid Any**: Never use `any` type, prefer `unknown` if type is uncertain

## Usage Example

```typescript
import { ENUM_USER_ROLE } from "@/types/enums/users/enum.user-role";
import type { UserProfile } from "@/types/users";

const role: ENUM_USER_ROLE = "ADMIN";
```

## When to Add New Types

- When defining data structures used across multiple files
- When creating shared interfaces for props or responses
- When defining enums for constant values
- When extending third-party library types
