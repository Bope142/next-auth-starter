# Hooks

## Overview

This directory contains custom React hooks that encapsulate reusable logic and stateful behavior.

## Purpose

- Extract and share stateful logic between components
- Simplify complex component logic
- Provide clean APIs for common operations
- Improve code reusability and testability
- Follow React best practices

## Structure

```
hooks/
├── common/              # Shared hooks across features
│   ├── use-api-query/   # API query hooks
│   └── use-mutation/    # Mutation hooks
├── auth/                # Authentication hooks
├── users/               # User-related hooks
└── [feature]/           # Feature-specific hooks
```

## Current Hooks

### `common/use-api-query/hook.use-api-query.ts`

Custom hook for data fetching with React Query integration.

### `common/use-mutation/hook.use-mutation.ts`

Custom hook for data mutations (POST, PUT, DELETE) with optimistic updates and error handling.

## Best Practices

1. **Naming Convention**:
   - Files: `hook.use-[name].ts`
   - Functions: `use[Name]` (camelCase, must start with "use")
2. **Single Responsibility**: Each hook should do one thing well
3. **Composition**: Build complex hooks from simpler ones
4. **Type Safety**: Always type hook parameters and return values
5. **Documentation**: Add JSDoc comments with usage examples
6. **Error Handling**: Handle errors gracefully
7. **Cleanup**: Return cleanup functions when needed

## Hook Patterns

### Basic Custom Hook

```typescript
import { useState, useEffect } from "react";

export function useWindowSize() {
  const [size, setSize] = useState({
    width: window.innerWidth,
    height: window.innerHeight,
  });

  useEffect(() => {
    const handleResize = () => {
      setSize({
        width: window.innerWidth,
        height: window.innerHeight,
      });
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return size;
}
```

### Data Fetching Hook

```typescript
import { useQuery } from "@tanstack/react-query";
import { UserService } from "@/services/api/users.service";

export function useUser(id: string) {
  return useQuery({
    queryKey: ["user", id],
    queryFn: () => UserService.getUser(id),
    enabled: !!id,
  });
}
```

### Mutation Hook

```typescript
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { UserService } from "@/services/api/users.service";

export function useUpdateUser() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: Partial<User> }) =>
      UserService.updateUser(id, data),
    onSuccess: (_, { id }) => {
      queryClient.invalidateQueries(["user", id]);
    },
  });
}
```

### Local Storage Hook

```typescript
import { useState, useEffect } from "react";

export function useLocalStorage<T>(key: string, initialValue: T) {
  const [value, setValue] = useState<T>(() => {
    if (typeof window === "undefined") return initialValue;

    const item = window.localStorage.getItem(key);
    return item ? JSON.parse(item) : initialValue;
  });

  useEffect(() => {
    if (typeof window !== "undefined") {
      window.localStorage.setItem(key, JSON.stringify(value));
    }
  }, [key, value]);

  return [value, setValue] as const;
}
```

## Common Hook Categories

### 1. Data Hooks

- `useQuery`: Fetch data
- `useMutation`: Modify data
- `useApiQuery`: Custom API query wrapper

### 2. State Management Hooks

- `useLocalStorage`: Persist state in localStorage
- `useSessionStorage`: Persist state in sessionStorage
- `useDebounce`: Debounce values

### 3. UI Hooks

- `useToggle`: Toggle boolean state
- `useDisclosure`: Modal/drawer visibility
- `useMediaQuery`: Responsive design

### 4. Form Hooks

- `useForm`: Form state management
- `useFieldArray`: Dynamic form fields

### 5. Auth Hooks

- `useAuth`: Authentication state
- `useUser`: Current user data
- `usePermissions`: User permissions

### 6. Side Effect Hooks

- `useOnClickOutside`: Detect outside clicks
- `useKeyPress`: Keyboard shortcuts
- `useInterval`: Interval timer

## Hook Template

````typescript
import { useState, useEffect } from "react";

/**
 * [Hook description]
 *
 * @param param1 - Description
 * @returns Description
 *
 * @example
 * ```tsx
 * function MyComponent() {
 *   const result = useMyHook(param);
 *   return <div>{result}</div>;
 * }
 * ```
 */
export function useMyHook(param: string) {
  const [state, setState] = useState<string>(param);

  useEffect(() => {
    // Side effect logic
    return () => {
      // Cleanup
    };
  }, [param]);

  const handler = () => {
    // Handler logic
  };

  return { state, handler };
}
````

## Integration with Services

```typescript
// hooks/users/useUser.ts
import { useApiQuery } from "@/hooks/common/use-api-query";
import { UserService } from "@/services/api/users.service";

export function useUser(id: string) {
  return useApiQuery(["user", id], () => UserService.getUser(id), {
    enabled: !!id,
  });
}
```

## Testing Hooks

Use `@testing-library/react-hooks` for testing:

```typescript
import { renderHook, act } from "@testing-library/react-hooks";
import { useCounter } from "./useCounter";

test("should increment counter", () => {
  const { result } = renderHook(() => useCounter());

  act(() => {
    result.current.increment();
  });

  expect(result.current.count).toBe(1);
});
```

## Rules of Hooks

✅ **DO**:

- Call hooks at the top level
- Call hooks from React functions
- Start hook names with "use"
- Return consistent values

❌ **DON'T**:

- Call hooks inside loops, conditions, or nested functions
- Call hooks from regular JavaScript functions
- Modify hook parameters directly

## When to Create a Custom Hook

- Extracting component logic that uses built-in hooks
- Sharing stateful logic between components
- Simplifying complex useEffect logic
- Creating reusable data fetching patterns
- Abstracting third-party library usage
