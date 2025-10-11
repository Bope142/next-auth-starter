# Common Components

## Overview

This directory contains reusable UI components that are shared across the entire application. These are presentation components that can be used in any feature or page.

## Purpose

- Provide reusable UI building blocks
- Maintain consistent design language
- Reduce code duplication
- Speed up development with pre-built components
- Centralize common UI patterns

## Current Components

### Layout & Structure

- **`containers/`**: Layout containers and wrappers
  - `AppContainer.tsx`: Main app container
  - `ContentPage.tsx`: Page content wrapper
  - `ClientOnly.tsx`: Client-side only rendering wrapper
  - `ViewApp.tsx`: App view container
  - `ToastMain.tsx`: Toast notification container

### Data Display

- **`kpi-card/`**: Key Performance Indicator card
- **`kpi-cards/`**: Collection of KPI cards
- **`compact-kpi-card/`**: Compact version of KPI card
- **`metric-card/`**: Metric display card
- **`stats-card/`**: Statistics display card

### Navigation

- **`breadcrumb/`**: Breadcrumb navigation component
- **`responsive-sticky-tabs/`**: Responsive tab navigation

### Feedback

- **`loader/`**: Loading spinner and states
- **`animated-error-states/`**: Animated error state displays
- **`overlay/OverlayWaiting/`**: Loading overlay

### Modals & Dialogs

- **`modals/ModalConfirmation/`**: Confirmation modal
- **`modals/ModalNotification/`**: Notification modal

### Other

- **`PWAInstallPrompt.tsx`**: Progressive Web App install prompt
- **`UiLoadingData/`**: Data loading UI component

## Component Structure

Each component should follow this pattern:

```
component-name/
├── component-name.tsx    # Main component file
├── index.ts              # Export file (optional)
├── README.md            # Component documentation (optional)
└── style.css            # Component styles (if needed)
```

## Best Practices

### 1. Component Design

- **Reusability**: Design for multiple use cases
- **Composition**: Build complex components from simple ones
- **Props Interface**: Clearly define and type all props
- **Documentation**: Add JSDoc comments for complex components

### 2. Naming Conventions

- **Files**: kebab-case (e.g., `metric-card.tsx`)
- **Components**: PascalCase (e.g., `MetricCard`)
- **Props**: camelCase with interface suffix (e.g., `MetricCardProps`)

### 3. Component Template

```typescript
import React from "react";

/**
 * MetricCard component displays a metric with label and value
 *
 * @param label - The metric label
 * @param value - The metric value
 * @param trend - Optional trend indicator
 */
interface MetricCardProps {
  label: string;
  value: string | number;
  trend?: "up" | "down" | "neutral";
  icon?: React.ReactNode;
  className?: string;
}

export function MetricCard({
  label,
  value,
  trend = "neutral",
  icon,
  className,
}: MetricCardProps) {
  return (
    <div className={`metric-card ${className}`}>
      {icon && <div className="metric-icon">{icon}</div>}
      <div className="metric-label">{label}</div>
      <div className="metric-value">{value}</div>
      {trend && <div className={`metric-trend ${trend}`} />}
    </div>
  );
}
```

### 4. Prop Types

```typescript
// Basic props
interface ButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  variant?: "primary" | "secondary" | "ghost";
  size?: "sm" | "md" | "lg";
  disabled?: boolean;
  loading?: boolean;
  className?: string;
}

// Extending HTML props
interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  helperText?: string;
}

// Generic component props
interface DataCardProps<T> {
  data: T;
  renderContent: (data: T) => React.ReactNode;
}
```

### 5. Composition Pattern

```typescript
// Container component
export function Card({ children, className }: CardProps) {
  return <div className={`card ${className}`}>{children}</div>;
}

// Sub-components
Card.Header = function CardHeader({ children }: { children: React.ReactNode }) {
  return <div className="card-header">{children}</div>;
};

Card.Body = function CardBody({ children }: { children: React.ReactNode }) {
  return <div className="card-body">{children}</div>;
};

Card.Footer = function CardFooter({ children }: { children: React.ReactNode }) {
  return <div className="card-footer">{children}</div>;
};

// Usage
<Card>
  <Card.Header>Title</Card.Header>
  <Card.Body>Content</Card.Body>
  <Card.Footer>Actions</Card.Footer>
</Card>;
```

### 6. Variants & States

```typescript
const buttonVariants = {
  primary: "bg-blue-500 text-white hover:bg-blue-600",
  secondary: "bg-gray-200 text-gray-800 hover:bg-gray-300",
  ghost: "bg-transparent hover:bg-gray-100",
} as const;

const buttonSizes = {
  sm: "px-2 py-1 text-sm",
  md: "px-4 py-2 text-base",
  lg: "px-6 py-3 text-lg",
} as const;

export function Button({
  variant = "primary",
  size = "md",
  ...props
}: ButtonProps) {
  const variantClass = buttonVariants[variant];
  const sizeClass = buttonSizes[size];

  return <button className={`${variantClass} ${sizeClass}`} {...props} />;
}
```

## Component Categories

### 1. Layout Components

Structural components for page layout:

- Containers
- Grids
- Flexbox wrappers
- Section dividers

### 2. Form Components

Input and form-related components:

- Input fields
- Select dropdowns
- Checkboxes
- Radio buttons
- Form groups

### 3. Data Display

Components for displaying data:

- Tables
- Cards
- Lists
- Stats
- Metrics

### 4. Navigation

Navigation-related components:

- Breadcrumbs
- Tabs
- Pagination
- Menu items

### 5. Feedback

User feedback components:

- Loaders
- Skeletons
- Error states
- Empty states
- Success messages

### 6. Overlays

Modal and overlay components:

- Modals
- Drawers
- Tooltips
- Popovers
- Alerts

## Accessibility Guidelines

1. **Semantic HTML**: Use appropriate HTML elements
2. **ARIA Labels**: Add ARIA attributes for screen readers
3. **Keyboard Navigation**: Ensure keyboard accessibility
4. **Focus States**: Visible focus indicators
5. **Color Contrast**: Meet WCAG standards

```typescript
export function Button({ children, ...props }: ButtonProps) {
  return (
    <button
      type="button"
      role="button"
      aria-label={props["aria-label"]}
      {...props}
    >
      {children}
    </button>
  );
}
```

## Testing Components

```typescript
import { render, screen, fireEvent } from "@testing-library/react";
import { Button } from "./Button";

describe("Button", () => {
  it("renders children correctly", () => {
    render(<Button>Click me</Button>);
    expect(screen.getByText("Click me")).toBeInTheDocument();
  });

  it("calls onClick when clicked", () => {
    const handleClick = jest.fn();
    render(<Button onClick={handleClick}>Click me</Button>);

    fireEvent.click(screen.getByText("Click me"));
    expect(handleClick).toHaveBeenCalledTimes(1);
  });
});
```

## Documentation

Each component should include:

1. **Description**: What the component does
2. **Props**: List of all props with types and descriptions
3. **Usage Examples**: Code examples showing how to use
4. **Variants**: Different visual/functional variants
5. **Accessibility**: A11y considerations

## When to Add to Common

✅ **DO ADD** when:

- Used in 3+ different features/pages
- Part of the core design system
- Reusable UI pattern
- Generic functionality

❌ **DON'T ADD** when:

- Feature-specific component
- One-off custom component
- Business logic embedded
- Tightly coupled to specific data

## Component vs Feature

- **Common Components**: Generic, reusable UI (this directory)
- **Feature Components**: Feature-specific logic and UI (in feature directories)

## Styling Approaches

1. **Tailwind CSS**: Utility-first classes (recommended)
2. **CSS Modules**: Scoped styles (`style.module.css`)
3. **Styled Components**: CSS-in-JS
4. **Plain CSS**: Traditional stylesheets (`style.css`)

## Exporting Components

```typescript
// components/common/index.ts
export { MetricCard } from "./metric-card/metric-card";
export { KPICard } from "./kpi-card/kpi-card";
export { StatsCard } from "./stats-card/stats-card";

// Usage
import { MetricCard, KPICard } from "@/components/common";
```
