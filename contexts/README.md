# Contexts

## Overview

This directory contains React Context implementations for managing and sharing state across components without prop drilling.

## Purpose

- Share state across multiple components
- Avoid prop drilling
- Manage UI state (modals, drawers, sidebars)
- Provide global configurations
- Handle feature-specific state

## Current Contexts

### `DisplayProvider/context.display-format.tsx`

Manages display format preferences (list, grid, etc.).

### `Drawer/DrawerContext.tsx`

Controls drawer/side panel open/close state and content.

### `FullscreenContext/context.fullscreen.context.tsx`

Manages fullscreen mode state across the application.

### `Modal/ModalContext.tsx`

Handles modal visibility, content, and actions.

### `Overlay/LoadingContext.tsx`

Controls loading overlay state for async operations.

### `SidebarApp/SidebarContext.tsx`

Manages sidebar visibility and state.

## Structure

```
contexts/
├── [FeatureName]/
│   └── [FeatureName]Context.tsx
```

## Best Practices

1. **Naming Convention**:
   - Folder: PascalCase (e.g., `Modal/`)
   - File: `[Name]Context.tsx` or `context.[name].tsx`
2. **Custom Hook**: Always provide a custom hook for accessing context
3. **Error Handling**: Throw error if context is used outside provider
4. **Type Safety**: Properly type context values
5. **Default Values**: Provide sensible defaults
6. **Performance**: Use `useMemo` for context values when needed
7. **Separation**: One context per concern

## Context Pattern

### Basic Context Implementation

```typescript
"use client";

import { createContext, useContext, useState, ReactNode } from "react";

// 1. Define types
interface ModalState {
  isOpen: boolean;
  content: ReactNode | null;
}

interface ModalContextValue {
  isOpen: boolean;
  content: ReactNode | null;
  openModal: (content: ReactNode) => void;
  closeModal: () => void;
}

// 2. Create context with undefined default
const ModalContext = createContext<ModalContextValue | undefined>(undefined);

// 3. Create provider component
interface ModalProviderProps {
  children: ReactNode;
}

export function ModalProvider({ children }: ModalProviderProps) {
  const [state, setState] = useState<ModalState>({
    isOpen: false,
    content: null,
  });

  const openModal = (content: ReactNode) => {
    setState({ isOpen: true, content });
  };

  const closeModal = () => {
    setState({ isOpen: false, content: null });
  };

  const value: ModalContextValue = {
    ...state,
    openModal,
    closeModal,
  };

  return (
    <ModalContext.Provider value={value}>{children}</ModalContext.Provider>
  );
}

// 4. Create custom hook
export function useModal() {
  const context = useContext(ModalContext);
  if (!context) {
    throw new Error("useModal must be used within ModalProvider");
  }
  return context;
}
```

## Advanced Pattern with Reducer

```typescript
import { createContext, useContext, useReducer, ReactNode } from "react";

// Types
type State = {
  count: number;
  loading: boolean;
};

type Action =
  | { type: "INCREMENT" }
  | { type: "DECREMENT" }
  | { type: "SET_LOADING"; payload: boolean };

// Reducer
function reducer(state: State, action: Action): State {
  switch (action.type) {
    case "INCREMENT":
      return { ...state, count: state.count + 1 };
    case "DECREMENT":
      return { ...state, count: state.count - 1 };
    case "SET_LOADING":
      return { ...state, loading: action.payload };
    default:
      return state;
  }
}

// Context
const CounterContext = createContext<
  | {
      state: State;
      dispatch: React.Dispatch<Action>;
    }
  | undefined
>(undefined);

// Provider
export function CounterProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(reducer, {
    count: 0,
    loading: false,
  });

  return (
    <CounterContext.Provider value={{ state, dispatch }}>
      {children}
    </CounterContext.Provider>
  );
}

// Hook
export function useCounter() {
  const context = useContext(CounterContext);
  if (!context) {
    throw new Error("useCounter must be used within CounterProvider");
  }
  return context;
}
```

## Usage Example

### 1. Wrap App with Provider

```typescript
// app/layout.tsx
import { ModalProvider } from "@/contexts/Modal/ModalContext";

export default function RootLayout({ children }) {
  return (
    <html>
      <body>
        <ModalProvider>{children}</ModalProvider>
      </body>
    </html>
  );
}
```

### 2. Use Context in Components

```typescript
"use client";

import { useModal } from "@/contexts/Modal/ModalContext";

export function MyComponent() {
  const { openModal, closeModal } = useModal();

  return (
    <button onClick={() => openModal(<div>Modal Content</div>)}>
      Open Modal
    </button>
  );
}
```

## Performance Optimization

### Split Contexts for Better Performance

```typescript
// Separate state and actions into different contexts
const StateContext = createContext<State | undefined>(undefined);
const ActionsContext = createContext<Actions | undefined>(undefined);

export function Provider({ children }) {
  const [state, setState] = useState(initialState);

  const actions = useMemo(
    () => ({
      action1: () => {},
      action2: () => {},
    }),
    []
  );

  return (
    <StateContext.Provider value={state}>
      <ActionsContext.Provider value={actions}>
        {children}
      </ActionsContext.Provider>
    </StateContext.Provider>
  );
}
```

### Use useMemo for Complex Values

```typescript
const value = useMemo(
  () => ({
    state,
    actions,
  }),
  [state, actions]
);
```

## Common Context Types

### 1. UI State Contexts

- Modal state
- Drawer/Sidebar state
- Toast notifications
- Loading overlays

### 2. Feature Contexts

- Shopping cart
- Theme preferences
- User preferences
- Filters and search

### 3. Form Contexts

- Multi-step form state
- Form validation state

## Context vs Other State Management

**Use Context when**:

- State is needed by many components at different levels
- Prop drilling becomes cumbersome
- State updates are infrequent
- Managing UI state

**Use Store (Zustand/Redux) when**:

- Complex state logic
- Frequent updates
- Need middleware (persistence, logging)
- Need time-travel debugging

**Use React Query when**:

- Server state
- Data fetching and caching
- Synchronization with backend

## Testing Contexts

```typescript
import { render } from "@testing-library/react";
import { ModalProvider, useModal } from "./ModalContext";

function TestComponent() {
  const { openModal, isOpen } = useModal();
  return (
    <div>
      <button onClick={() => openModal("Test")}>Open</button>
      <div>{isOpen ? "Open" : "Closed"}</div>
    </div>
  );
}

test("should open modal", () => {
  const { getByText } = render(
    <ModalProvider>
      <TestComponent />
    </ModalProvider>
  );

  // Test logic
});
```

## When to Create a Context

- Need to share state across multiple unrelated components
- Avoiding prop drilling through many levels
- Managing global UI state (modals, notifications)
- Providing theme or configuration data
- Managing feature-specific state

## Difference: Contexts vs Providers

- **Contexts**: Custom application state (this directory)
- **Providers**: Third-party library wrappers (see `providers/` directory)
