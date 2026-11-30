---
name: nextjs
description: "Implement, debug, or review Next.js routes, rendering, server/client boundaries, data access, caching, metadata, and deployment behavior. Use when a task depends on Next.js conventions."
---
# Next.js

## Instructions

Activate when the requested work depends on Next.js routing, rendering, server/client execution, data access, caching, metadata, or deployment. This skill builds conceptually on React component guidance but does not require another skill to load; apply its own instructions independently. For UI details, local React guidance may complement this skill when available. Do not treat a plain React application as Next.js.

### Establish the version and router

- Before recommending APIs or cache behavior, inspect the target project's installed `next` version in its manifest and lockfile or package manager output. Read the relevant local configuration and nearby routes. Consult version-matched project documentation when uncertainty remains; do not assume current defaults apply to older releases.
- Identify whether the feature uses the App Router (`app/`) or Pages Router (`pages/`). Preserve that router unless migration is explicitly in scope. Some projects use both; determine which route handles the requested behavior.
- Select APIs from that router: App Router route segments, Server/Client Components, and Route Handlers are not interchangeable with Pages Router page data functions (`getStaticProps`, `getServerSideProps`) and API routes. Do not introduce one router's APIs into the other.

### Routing and rendering boundaries

- For App Router work, use the existing route-segment conventions for layouts, pages, loading, error, and not-found behavior. Keep components server-rendered by default where appropriate; mark a boundary as Client Component only when it needs client-only APIs, state, effects, or event handlers. Keep the client boundary as narrow as the design allows.
- A `use client` boundary places that module and its imports in the client module graph. Keep server-only modules, credentials, and privileged data access out of that graph; use the project's supported server-only guard where useful. Check that values crossing Server/Client Component boundaries are serializable under the installed React/Next.js versions, and do not pass secrets or unnecessary server objects to client code. See the official [Server and Client Components guide](https://nextjs.org/docs/app/getting-started/server-and-client-components).
- Keep secrets, privileged data access, and server-only dependencies on the server side. Pass only data needed by the client, and validate inputs crossing route or client/server boundaries. Never treat hidden UI as authorization.
- For Pages Router work, follow its page, API route, and data-fetching conventions for the installed version. Do not apply App Router Server/Client Component rules or APIs to Pages Router files.
- Use framework navigation and route parameters according to the identified router and version. Preserve URL semantics, loading behavior, and existing redirects. Route handlers and API routes should implement deliberate methods, status codes, input validation, and response contracts.

### Data, caching, auth, and metadata

- Place server-side data access at the narrowest appropriate server boundary and preserve existing service or repository layers. Handle errors and empty results deliberately. Avoid exposing credentials or privileged records in serialized props or client bundles.
- Determine caching and revalidation from the installed Next.js version, router, request/data API, configuration, and desired freshness. Make cache scope and invalidation explicit where the version supports it. Do not assume a universal default or recommend caching user-specific data without analyzing isolation and authorization.
- Verify the actual cache layer and behavior for the selected version: data/request caching, rendered route output, client router cache, and deployment/CDN caching can differ. Check version-matched caching and revalidation documentation plus relevant config; test the affected route after mutation/revalidation rather than extrapolating from another release. For example, current docs distinguish the Cache Components model from the previous model, and Next.js 14 documents different defaults; do not carry either model into a project without confirming its version and configuration. See [current caching guidance](https://nextjs.org/docs/app/guides/caching-without-cache-components) and [Next.js 14 caching](https://nextjs.org/docs/14/app/building-your-application/caching).
- Treat authenticated or user-specific data as private by default. Verify that cache keys and scopes cannot serve one user's result to another; avoid shared caching for request-dependent results unless the design proves isolation. Check response/CDN headers and any application or framework cache, not just the data fetch call.
- Enforce authentication and authorization on the server for every protected operation, including server actions, route handlers, and data access. Middleware or UI gating can supplement but does not replace checks at the resource boundary. Follow the application's auth provider and session model.
- Use the router's supported metadata conventions for titles, descriptions, canonical URLs, and social previews. Keep metadata accurate and avoid leaking private or request-specific data into shared output.

### Verification and completion

- Exercise the changed route's loading, error, not-found, unauthenticated/unauthorized, and success paths as applicable. Confirm route-specific files/handlers are actually selected by the router and that failures reach the intended boundary. Check server/client boundaries, hydration/serialization, cache isolation, and production build behavior when relevant, not only development rendering.
- For changed UI, inspect relevant rendered states after hydration when visual correctness matters; distinguish functional evidence from visual inspection and report browser automation failures.
- Keep checks version- and router-matched. Exercise authenticated and anonymous requests and, for user-specific cached output, compare two identities and verify neither receives the other's data. Inspect server/client imports and serialized props at the actual boundary. Report runtime behavior as verified only after executing an application-level test.
- Run project scripts for lint, type checking, tests, and build as proportionate. Verify the deployment target's runtime and environment configuration when deployment behavior is in scope. Report exactly which checks ran and any version or deployment assumptions.
- Completion means the correct router conventions were used, data and auth boundaries are safe, cache behavior matches the intended freshness for this version, and relevant route/build checks have observed results.
- For performance work, define the observed problem, reproduce a controlled workload, record a baseline, separate cold and warm runs, inspect available render profiles, network waterfalls, and bundle costs, then compare before/after measurements with variance and limitations. Preserve correctness, accessibility, authorization, and cache isolation; do not introduce caching, code splitting, or memoization without evidence.

Scope: this skill does not prescribe a hosting platform, auth vendor, data layer, or router migration. Follow project instructions and the installed version over generalized examples. For framework-independent component responsibilities and accessibility, React guidance may complement this skill but is not a prerequisite.
