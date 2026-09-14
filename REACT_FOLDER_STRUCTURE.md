# React Folder Structure Guide

This project is a Vite React application. React Router owns URLs, while reusable UI, data, and domain features remain outside the route layer.

Path alias: `@/*` maps to the project root.

```
.
├── src/
│   ├── main.tsx          # Browser entry point and global CSS import
│   ├── app.tsx           # Providers, shell, and React Router configuration
│   └── pages.tsx         # Route-level page components
├── components/           # Shared shell, JSON-LD, motion, and UI primitives
├── context/              # App-wide React providers
├── features/             # Page sections and domain UI
├── data/                 # Static JSON content
├── lib/                  # Config, fetchers, schemas, and utilities
├── types/                # Data and component types
├── public/               # Static files served at the site root
├── index.html            # Vite HTML template
└── vite.config.ts        # Vite configuration and aliases
```

## Routing

Add a `<Route>` in `src/app.tsx` and keep the route-level composition in `src/pages.tsx`. Dynamic URLs use React Router parameters, for example:

```tsx
<Route path="/blogs/view-details/:slug" element={<BlogDetailPage />} />
```

Use `useParams()` inside the page to read the slug. A route that cannot find matching data should render the shared `NotFoundPage`.

## Layer Responsibilities

| Layer | Responsibility |
| --- | --- |
| `src/` | App startup, providers, routing, and page composition |
| `features/` | Page-specific sections and domain UI |
| `components/` | Shared shell and reusable primitives |
| `data/` | Content-only JSON files |
| `types/` | TypeScript shapes for content and props |
| `lib/` | Fetchers, configuration, schema builders, and utilities |
| `context/` | Cross-page React state such as theme |

## Metadata and Static Assets

Page components update the browser title and description after navigation. `SchemaOrg` renders JSON-LD in the client document. Put favicons, social images, `robots.txt`, and deployment-specific assets in `public/`.

For search-first or server-rendered SEO, use this starter as the client application behind an SSR or static-rendering host appropriate for your deployment.
