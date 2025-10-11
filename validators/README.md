# Validators

## Overview

This directory contains all validation schemas and types using **Zod**. These validators ensure data integrity and type safety across the application.

## Purpose

- Define data validation schemas for API requests/responses
- Ensure type safety with TypeScript inference
- Validate user inputs before processing
- Provide clear error messages for invalid data

## Structure

```
validators/
├── auth/           # Authentication-related validations
├── users/          # User data validations
└── [feature]/      # Feature-specific validations
```

## Best Practices

1. **Naming Convention**: Use `validator.[entity-name].ts` for validator files
2. **Export Types**: Always export both schema and inferred type
   ```typescript
   export const schemaUser = z.object({ ... });
   export type User = z.infer<typeof schemaUser>;
   ```
3. **Reusability**: Create base schemas for shared validations
4. **Error Messages**: Provide clear, user-friendly error messages
5. **Documentation**: Add JSDoc comments for complex schemas

## Usage Example

```typescript
import { schemaUserSession } from "@/validators/users/validator.user-session";

// Validate data
const result = schemaUserSession.safeParse(data);
if (!result.success) {
  console.error(result.error);
}
```

## Common Patterns

- **Email validation**: `z.email("Invalid email format")`
- **Required fields**: `z.string().min(1, "Field is required")`
- **Nested objects**: Use composed schemas
- **Enums**: Import from `types/enums/`
