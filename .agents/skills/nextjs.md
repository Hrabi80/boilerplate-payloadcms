# Next.js Best Practices

## Rendering Strategy

Default to Server Components.

Only use Client Components when:

* Interactivity is required.
* Browser APIs are required.
* Local state is required.

Avoid unnecessary "use client".

## Separation of Concerns

Always follow:

Page (Server)
↓
PageClient (Client)
↓
Sections
↓
Reusable Components

Example:

app/blog/[slug]/page.tsx

* Data fetching
* Metadata generation
* SEO
* Route handling

app/blog/[slug]/page_client.tsx

* Client interactions
* UI composition

components/sections/

* Presentational sections

## Data Fetching

* Fetch data on the server whenever possible.
* Avoid client-side fetching for SEO-critical content.
* Use server actions when appropriate.
* Cache intentionally.

## Metadata

Every page must provide:

* title
* description
* canonical URL
* Open Graph metadata
* Twitter metadata

Use generateMetadata.

## Routing

* Use App Router.
* Use route groups when beneficial.
* Keep route structure intuitive.

## Images

Always use Next Image.

* Provide width and height.
* Use responsive sizes.
* Avoid layout shift.

## Fonts

Use next/font.

Never load Google Fonts manually.

## Security

* Validate all user input.
* Never trust client data.
* Sanitize user-generated content.
* Keep secrets on the server.

## Code Splitting

Use dynamic imports when beneficial.

Avoid shipping unnecessary JavaScript.
