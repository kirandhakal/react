# Universal React Starter

A frontend-first React starter built with Vite, TypeScript, React Router, Tailwind CSS v4, editable shadcn-style primitives, dark mode, and lightweight animation.

## Start

```bash
cp .env.example .env
npm install
npm run dev
```

Open `http://localhost:5173`. Replace the values in `.env` and `lib/site-config.ts` before deployment.

## Structure

- `src/`: Vite entry point, application shell, and React Router routes
- `features/`: page-level sections and domain UI
- `components/`: shared shell, motion helpers, and UI primitives
- `data/`: static content separated from React
- `types/`: domain models for content and API data
- `lib/`: configuration, schema helpers, fetchers, and utilities
- `context/`: app-wide providers such as theme

See `REACT_FOLDER_STRUCTURE.md` for the full architecture guide.

## Add shadcn components

The included `components.json` is configured for the current aliases and CSS tokens:

```bash
npx shadcn@latest add dialog dropdown-menu form
```

Existing primitives are intentionally local and may be edited directly.

## Dynamic route examples

The starter includes complete list/detail flows backed by dummy JSON:

- `/blogs` and `/blogs/view-details/:slug`
- `/case-studies` and `/case-studies/view-details/:slug`
- `/patterns` — interactive component and interaction lab

Each detail route demonstrates React Router params, client-side document metadata, 404 handling, breadcrumbs, and JSON-LD. Replace the JSON-backed helpers in `lib/fetchers` with a CMS or API without changing page composition.

## Motion primitives

Import animation wrappers from one entry point:

```tsx
import {
  BlurIn,
  FadeIn,
  HoverLift,
  ScaleIn,
  SlideIn,
  Stagger,
  StaggerItem,
} from "@/components/motion";

<SlideIn direction="up" delay={120}>
  <YourSection />
</SlideIn>
```

Animations are CSS-first and respect `prefers-reduced-motion`. Available directional values are `up`, `down`, `left`, and `right`.

## Feedback primitives

`components/ui` includes alerts for info, success, warning, and failure states, plus `Spinner`, `Progress`, `Skeleton`, and `EmptyState` components.

The same barrel also exports navigation (`MegaMenu`, `SidebarNav`, `DrawerPanel`, `Pagination`, `Stepper`, `DropdownMenu`, `ContextMenu`, `Tooltip`, `Popover`), overlays (`Modal`, `PreviewModal`, `Drawer`, `ConfirmationDialog`, `ToastProvider`), display patterns (`Table`, `Accordion`, `Carousel`, `Avatar`, `Timeline`, `Stat`, `ProgressCircle`), and advanced controls (`SearchBar`, `OtpInput`, `FileDropzone`, `DateTimeInput`, `CalendarView`, `KanbanBoard`, `CommandPalette`, `CookieConsent`, `ChatWidget`, `BackToTop`).

## Project checklist

1. Set `VITE_SITE_URL` and `VITE_SITE_NAME`.
2. Update description, links, locale, and keywords in `lib/site-config.ts`.
3. Add public static assets in `public/` as needed.
4. Add routes in `src/app.tsx` and route components in `src/pages.tsx`.
5. Add per-route document metadata and structured data with `SchemaOrg`.
6. Replace the showcase feature with project features while keeping primitives reusable.
