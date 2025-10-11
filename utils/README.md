# Utils

## Overview

This directory contains reusable utility functions and helpers that are used throughout the application.

## Purpose

- Provide common functionality across the application
- Centralize reusable logic
- Maintain DRY (Don't Repeat Yourself) principle
- Simplify complex operations with helper functions

## Current Utilities

### `utils.ts`

General-purpose utility functions for common operations.

### `utils.token.ts`

Token-related utilities for authentication and authorization:

- Token parsing
- Token validation
- Token extraction from headers

### `utils.times.ts`

Date and time manipulation utilities:

- Date formatting
- Time calculations
- Timezone conversions
- Duration helpers

### `utils.toast.ts`

Toast notification helpers:

- Success, error, warning, info messages
- Custom toast configurations
- Notification management

### `animations.ts`

Animation utilities and configurations:

- Framer Motion variants
- Animation presets
- Transition configurations

## Best Practices

1. **Pure Functions**: Keep utilities pure and side-effect free
2. **Type Safety**: Always type your function parameters and return values
3. **Single Responsibility**: Each utility should have one clear purpose
4. **Documentation**: Add JSDoc comments explaining parameters and return values
5. **Testing**: Write unit tests for complex utilities

## Naming Convention

- File: `utils.[category].ts` or `utils.ts` for general utilities
- Function: Use camelCase (e.g., `formatDate`, `parseToken`)

## Usage Example

```typescript
import { formatDate } from "@/utils/utils.times";
import { showSuccessToast } from "@/utils/utils.toast";

const formattedDate = formatDate(new Date());
showSuccessToast("Operation successful!");
```

## When to Add New Utils

- When you need the same function in multiple places
- When a function doesn't belong to a specific component or service
- When you want to abstract complex logic for reusability
