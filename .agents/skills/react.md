# React Best Practices

## Component Design

Prefer:

* Small components
* Reusable components
* Single responsibility

Avoid:

* God components
* Deep prop drilling
* Large render functions

## Hooks

Extract business logic into custom hooks.

Bad:

Component contains:

* fetching
* transformation
* validation
* UI

Good:

useProducts()
useCheckout()
useProfile()

Component only renders data.

## State Management

Use:

* local state for local concerns
* context for shared UI state

Avoid global state unless necessary.

## Memoization

Use only when justified.

Do not blindly use:

* useMemo
* useCallback
* React.memo

## Effects

Avoid unnecessary useEffect.

Prefer:

* Server Components
* Derived state
* Event handlers

before reaching for useEffect.

## Forms

Use:

* React Hook Form
* Zod validation

Prefer schema-based validation.

## Accessibility

Every component should support:

* keyboard navigation
* screen readers
* proper labels
* semantic HTML
