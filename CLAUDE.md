# CLAUDE.md

Carvo: a car rental company admin app (UI was converted from a generic CRM template; leftover CRM wording remains only in internal names, e.g. `top-deals.tsx`, `PipelineStageChart`, `top-performing-reps.tsx`). Front-end-only (landing page, auth screens, admin app), built from the shadcn/ui TanStack Start monorepo template. There is no backend: all data is mock data in `*-data.ts` files and state lives in React hooks.

## Commands

Run from the repo root (npm workspaces + Turborepo, Node >=20, `packageManager: npm@10.9.3`):

- `npm run dev` — Vite dev server for `apps/web` on http://localhost:3000/carvo/
- `npm run build` / `lint` / `typecheck` / `format` — all via `turbo`
- Single workspace: `npm run typecheck -w web`, `npm run lint -w web`
- No test runner is configured.
- Add shadcn components: `npx shadcn@latest add <name> -c apps/web` (lands in `packages/ui/src/components`; the README says `pnpm`, but the repo uses npm).

## Layout

- `apps/web` — the app (TanStack Start in **SPA mode**, Vite 8, React 19, Tailwind 4)
  - `src/routes/` — TanStack Router file-based routes. `routeTree.gen.ts` is generated; never edit it.
  - `src/components/<feature>/` — one folder per feature: auth, bookings, calendar, contacts (shown as "Customers"), dashboard, fleet (route `/cars`), landing, leads, reports, settings, team; plus shared shell components (`app-sidebar`, `app-header`, `nav-*`, `header-*`, `team-switcher`).
  - `src/config/navigation.ts` (sidebar tree) and `site.ts` (site config).
- `packages/ui` — `@workspace/ui`: shadcn components (built on `@base-ui/react`, style `base-nova`), `lib/utils` (`cn`), `hooks/use-mobile`, and `styles/globals.css` (Tailwind theme tokens, dark variant).

## Conventions

- **Domain model:** `fleet` (cars) → `bookings` (a booking references a car) → `leads` (a lead converts to a booking via `leads/lead-booking.ts`, which writes through `saveBooking`). Customers (`contacts`) are the people. Dashboard numbers come from `dashboard/dashboard-stats.ts`. Car photos live in `apps/web/public/cars/`.
- **Theme and shared UI:** the palette is violet (hue 295) via tokens in `globals.css`; category charts use `var(--chart-N)`, status colors (Reserved/Active/Overdue...) stay semantic. Icon tiles are neutral (`bg-foreground/10 text-foreground`), not colored. `bookings-data.ts` exports `avatarFor(name)` (stable, gender-matched randomuser.me portrait) used for every person avatar. `components/chart-compare.ts` (`previousOf`, `PREVIOUS_COLOR`) derives the mock "last month" series; every chart shows this month vs last month (donuts are two separate donuts). `components/empty-state.tsx` is the shared empty table state.
- **Routing:** `base` in `vite.config.ts` and `basepath` in `router.tsx` are both `/carvo`; keep them in sync. Static assets use `import.meta.env.BASE_URL`.
- Route layouts: `_admin.tsx` is the pathless layout (sidebar + header + `<Outlet/>`); admin pages are `_admin.<name>.tsx` / `_admin.<name>.index.tsx` / `_admin.<name>.$id.tsx`. Auth pages are `auth.*.tsx`; `index.tsx` is the landing page (hero, booking search, fleet, features, how-it-works, locations, pricing, testimonials, FAQs, CTA; FAQs are a landing section, not a route).
- Route files stay thin: they compose feature components and call the feature's hook. Add new pages by creating the route file and a sidebar entry in `config/navigation.ts`.
- **Feature pattern** (bookings, fleet, contacts, leads; team is list-style): `<x>-data.ts` (types, status style maps, mock rows) → `use-<x>-table.ts` (state, filtering, delete flow, TanStack Table v9 instance) → `<x>-columns.tsx`, `<x>-table.tsx`, `<x>-toolbar.tsx`, `<x>-header.tsx`, `<x>-delete-dialog.tsx`, `<x>-stats.tsx` (bookings, fleet), add/edit sheet, `*-details-dialog.tsx`. Contacts also has a detail route (`details/`). Leads also has a kanban board in `pipeline/` and a create form in `new-leads/`. Fleet can render as a table or card grid (`car-card.tsx`). Follow this when adding an entity.
- File names are kebab-case; components are PascalCase named exports.
- **Imports:** `@/` → `apps/web/src`; `@workspace/ui/components/<name>`, `@workspace/ui/lib/utils`, `@workspace/ui/globals.css`. Don't copy shadcn primitives into the app; use the ones from `packages/ui`.
- **Styling:** Tailwind 4 with CSS variable tokens (`bg-background`, `text-muted-foreground`, …). Merge classes with `cn`. Dark mode is class-based (`.dark`), set by an inline script in `__root.tsx` from `localStorage["theme"]` and managed by `ThemeProvider`.
- Icons: `lucide-react` (also `react-icons` in places). Charts: `recharts` via `packages/ui` `chart.tsx`. Animation: `motion`. Forms: `@tanstack/react-form` + `zod`.
- **Formatting:** Prettier — no semicolons, double quotes, 2 spaces, trailing commas `es5`, 80 cols, Tailwind class sorting (`cn`, `cva`). Run `npm run format`.
- **TypeScript:** strict, `verbatimModuleSyntax` (use `import type` / inline `type`), `noUnusedLocals`/`noUnusedParameters` are errors.
- ESLint uses `@tanstack/eslint-config` with import-order/cycle rules turned off.

## Two state patterns

- **Table pages** (bookings, fleet, contacts, leads): `useTable` from TanStack Table **v9** (`key`, `features: tableFeatures({...})` defined in `*-columns.tsx`, `createColumnHelper`, `getRowId`, `autoResetPageIndex: false`). The hook owns search (`table.setGlobalFilter`), status filter (`table.getColumn("status").setFilterValue`), bulk delete, and a `useEffect` that clamps the page index after deletes. It returns `{ table, totalCount, selectedCount, search, handleSearch, status, requestBulkDelete, dialog }`. Pagination state is read via `table.atoms.pagination.get()` (v9 API, not v8).
- **List/board pages** (calendar, team, leads pipeline): plain `useState` + `useMemo` filtering. Dialogs/sheets that hold a form use a `{ open, key, draft }` state; bump `key` on open to remount a fresh form. 
- Forms: only `leads/new-leads/use-lead-form.ts` uses `@tanstack/react-form` + a zod schema (submit just `console.log`s). Other sheets use local state. The new-lead form does not add to the leads table yet.
- **Edit pattern:** each entity has an edit sheet (`EditContactSheet`, `LeadEditSheet`; bookings and fleet reuse their create sheet, `BookingSheet` / `AddCarSheet`, via a `booking`/`car` + `onSave` prop). The list hook holds `{ open, key, <entity> }` state (kept after close so the sheet animates out), and calls `save<Entity>()` from `*-data.ts`, which updates the shared mock array so list, pipeline, dialogs and details pages stay in sync until reload.
- Heavy pages (`dashboard`, `reports`) lazy-load their cards with `React.lazy` + `Suspense`. Reports puts `MetricsGrid` and `KpiCards` (both return fragments) in one two-column grid; Bookings Completed uses `md:row-span-2` so the seven cards tile with no gap. On the dashboard, Cars Overview + Bookings by Category share a row (chart stretches), Revenue by Channel + Car Status share a half-width row, Revenue Overview has its own full-width row, then Top Pickup Locations + Today's Schedule at equal height. The calendar route renders client-only (mounted flag) to avoid hydration mismatch on local dates.
- Detail pages: contacts (`/contacts/$contactId`) look up in the component and render an inline "not found" state. Bookings, cars and leads use details dialogs instead of routes.
- Settings is one route with an internal `activeSection` state (`settings-sidebar` → `settings-content`); appearance preferences persist in `localStorage`.

## Gotchas

- `routeTree.gen.ts` regenerates when the dev server or build runs; commit it with route changes.
- No persistence: reloading resets deletions/edits to the mock data.
- The root `package.json` lists some app dependencies (`recharts`, `motion`, `@tanstack/react-table`, `react-icons`, and `web` itself); prefer adding new dependencies to the workspace that uses them.
- `navigation.ts` also lists the `/auth/*` pages in the sidebar for demo; auth screens only link to each other and have no real submit logic.
- `public/manifest.json` is Carvo-branded (favicon only); `public/screenshots/` holds light/dark marketing images used by the landing page.
- `Nexora-CRM-Documentation.pdf` in the root holds product documentation.
