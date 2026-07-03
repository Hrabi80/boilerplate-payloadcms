# Project AI Rules

## Core Principles

* Prioritize maintainability, scalability, readability, and performance.
* Follow SOLID principles where applicable.
* Avoid unnecessary abstractions.
* Prefer composition over inheritance.
* Write production-ready code.
* Avoid code duplication (DRY).
* Keep files focused on a single responsibility.
* No defensive programming
* No normalization / formatting helpers
* No utility functions unless reused 2+ times

## Architecture

Follow the architecture rules defined in:

* .ai/architecture.md
* .ai/nextjs.md
* .ai/react.md
* .ai/seo.md
* .ai/performance.md

## Code Quality

* Use TypeScript strictly.
* Avoid `any`.
* Prefer explicit types.
* Use meaningful variable names.
* Use descriptive function names.
* Remove dead code.
* Remove commented code before finalizing.

### Style
- Minimal
- Straightforward
- Readable
- No over-engineering

## Component Guidelines

* Components should be small and reusable.
* Prefer composition over large monolithic components.
* Extract repeated UI into shared components.
* Avoid components larger than 250 lines when possible.

## Business Logic

* Never place business logic inside UI components.
* Extract business logic into custom hooks, services, or utility functions.
* Components should primarily handle rendering.

## Folder Structure

Follow feature-based architecture.

Bad:

/components
/pages
/hooks
/services

Preferred:

/features
/auth
/dashboard
/blog
/users

Each feature may contain:

* components
* hooks
* services
* types
* schemas
* actions
* tests

## Pull Request Checklist

Before finishing:

* Verify TypeScript types.
* Verify accessibility.
* Verify SEO impact.
* Verify performance impact.
* Verify mobile responsiveness.
* Verify code reuse opportunities.
* Verify no duplicated business logic.
