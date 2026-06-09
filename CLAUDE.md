# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Repository layout (important)

The git root is `fe-unified-analytics/`, but the actual Vite app — `package.json`, `src/`, configs — lives one level down in `fe-unified-analytics/fe-unified-analytics/`. **Run all npm/build/lint commands from that nested directory.** Paths in this file are relative to the nested app dir unless noted.

The root dir holds repo-meta files only: `CODEOWNERS`, `README.md`, `.husky/` (the installed git hooks), and several large `*.md` context/design docs (e.g. `PREDICTIVE_ANALYTICS_V3_CONTEXT.md`, `UNIEXP-4389-CONTEXT.md`).

## Commands

```bash
# from fe-unified-analytics/fe-unified-analytics/
npm run start          # vite dev server on :3000 (proxies /…/v1 to prod backends — see vite.config.js)
npm run build          # vite build -> build/ (chunked: react/highcharts split into a vendor chunk)
npm run preview        # serve the production build
npm run lint           # eslint, --max-warnings 0 (CI-strict; warnings fail)
npm run format         # prettier --write src/
npm run format:check   # prettier --check src/ (CI gate; recent commits are "Added format check")
```

There is **no test runner** configured — `npm test` is absent. Note the `.husky/pre-commit` hook runs `npm test`, which currently no-ops/fails depending on environment; there is no test suite to add to. `lint-staged` runs prettier on staged `js/jsx/css/json`.

Env vars are read via Vite with the **`UA_` prefix** (`import.meta.env.UA_*`); see `src/constants/Environment.js`. The `.npmrc` pulls `@joveo/*` packages from GitHub Packages and needs `CMS_NPM_TOKEN` set to install.

## Big-picture architecture

This is **fe-unified-analytics** — a multi-product analytics frontend (React 18 + Vite, Zustand, TanStack Query, MUI + Radix + Tailwind, Highcharts/Recharts, styled-components). Each top-level analytics product is a folder under `src/pages/` (PredictiveAnalytics, Programmatic, SocialAnalytics, CRM, MarketInsights, Reports, CustomDashboards, …). Routing is centralized: `src/App.jsx` → `src/pages/index.jsx`/`routes.jsx`, route constants in `src/constants/AppRoutes.js`.

### Three layers you'll touch constantly

1. **`src/apiHandlers/<feature>.js`** — thin HTTP functions. Each calls a preconfigured axios client from `src/helpers/axiosClient.js`. There is one axios client per backend service (`unifiedServiceClient`, `userClient`, `campaignManagementClient`, etc.), each with its own `baseURL` (e.g. `/unified-service/v1`) that the Vite dev proxy forwards to a prod host. Auth is header-based (`accessToken`/`refreshToken` from localStorage); a 401 interceptor triggers token refresh, other auth errors log out.

2. **`src/api/<feature>.js`** — TanStack Query hooks (`useFetchX`) wrapping the handlers. Queries are globally gated on the presence of an access token (see the `QueryClient` default in `App.jsx` and per-hook `enabled`). `queryKey`s encode the full filter payload so cache entries are per-filter-combination.

3. **`src/widgets/<Feature>/…` + per-page `apiBuilders/`** — the dashboard widget system. A widget is identified by a string `WIDGET_IDENTIFIER`; an **apiBuilder** module exports a config object pairing that identifier with a React `Component`, a display `config`, and `buildPayload`/`buildQueryKey` functions. Generic hooks (`useFetchWidgetData`, `useFetchWidgetsData`, `useFetchWidgetsForDashboard`) POST the built payload to `/.../widgets/{widgetId}` and route the response into the widget component. To add/modify a widget, edit its apiBuilder (payload + query key) and its widget component — the identifier ties them together.

### State

Global state is two Zustand stores in `src/stores/global.js`:
- `useGlobalDataStore` — session data: `userDetails`, `permissions`, `products`, `dashboards`, `hierarchy`, `metadata`, etc.
- `useGlobalFiltersStore` — `globalFilters` (account/client/date/currency, keyed by `GLOBAL_FILTER_KEYS`), `currentProduct`, `viewMode`. Filters are hydrated from URL search params (`setGlobalFilters(searchParams)`), so the URL is the source of truth for global filters.

### Access control

Feature/persona gating is permission-string based (`src/constants/Permissions.js`), checked against `permissions` in the global store. Several products additionally render only for whitelisted client/account IDs.

### Cross-cutting

Sentry (`@sentry/react`, wraps the router via `withSentryReactRouterV6Routing`), Mixpanel (`src/services/MixPanel.js`), MS Clarity, and an embedded analytics chatbot (`@joveo/fe-analytics-chatbot`). UI primitives come from `@joveo/react-iris` plus Radix; styling mixes Tailwind, styled-components, and MUI — match the surrounding file rather than introducing a new approach.

## PredictiveAnalytics (AI Staffing Advisor)

This is the most actively developed product and has its own deep documentation at
[fe-unified-analytics/.claude/CLAUDE.md](fe-unified-analytics/.claude/CLAUDE.md) — read it before working in `src/pages/PredictiveAnalytics/`. It covers the 3 tabs (Overview / Analytics / Insights & Recommendations), the 3 personas (ta_lead / manager / recruiter), navigation flows, the insight data model and tags, routes, and known bug-fix notes. The v3.0 redesign context lives in the root `PREDICTIVE_ANALYTICS_V3_CONTEXT.md`.

## Conventions

- Prettier (`.prettierrc`): double quotes, semicolons, 2-space indent, `printWidth` 100, `trailingComma: es5`, LF line endings, with `prettier-plugin-tailwindcss` (Tailwind classes get auto-sorted). Run `format:check` before pushing — it's a CI gate.
- ESLint extends react / react-hooks / prettier; `--max-warnings 0` means warnings break the build.
- PRs go through "Control Tower" for merging; `CODEOWNERS` auto-requests reviewers.
