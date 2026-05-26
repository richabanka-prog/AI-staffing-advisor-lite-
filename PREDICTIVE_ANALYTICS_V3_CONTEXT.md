# Predictive Analytics (AI Staffing Advisor) — v3.0 Context

**Current branch:** `jira/UNIEXP-4389`
**Base branch:** `release` (= shipped v2.1)
**Target release:** v3.0
**Document date:** 2026-05-05

This is the single source of truth for working on AI Staffing Advisor (Predictive Analytics) v3.0. It captures (1) what shipped in v2.1, (2) what's currently in-flight on this branch, and (3) the architecture you need to keep in mind for v3.0 work.

---

## 1. Quick Orientation

**Product names (used interchangeably):**
- Predictive Analytics (PA) — internal/legacy name, used in code, routes, widget identifiers
- AI Staffing Advisor (SA) — current product/marketing name, used in UI labels and release notes

**Repo path:** `fe-unified-analytics/` (monorepo wrapper) → app code lives in `fe-unified-analytics/fe-unified-analytics/`. Always include the inner `fe-unified-analytics/` segment when writing paths.

**Tabs (3):**
1. Overview — `/predictive-analytics/overview`
2. Analytics — `/predictive-analytics/analytics`
3. Insights & Recommendations — `/predictive-analytics/insights-recommendations`

Plus: Settings (`/settings`), insight detail wrapper (`/insight-details/:insightId`), and 3 demo-client-only tabs (Programmatic Intelligence, Demand Forecasting, Scenario Planner).

**Personas (3):**
- `ta_lead` — Leadership View (default; no persona dropdown selection needed when 3 perms granted)
- `manager` — Manager View
- `recruiter` — Recruiter View

Overview & Insights tabs render persona-specific views; Analytics has a single shared view.

**Permissions → persona map:**
- `predictive_analytics_ta_lead_access` → `ta_lead`
- `predictive_analytics_manager_access` → `manager`
- `predictive_analytics_recruiter_access` → `recruiter`
- `PREDICTIVE_ANALYTICS_SETTINGS` → settings tab access

**Demo client ID:** `8ee2d026-5a01-4b28-b9c4-bdcedf306918` (unlocks Programmatic Intelligence, Demand Forecasting, Scenario Planner + Trust Score badge + ModelTrust popup).

---

## 2. v2.1 Release Snapshot (already shipped on `release`)

Source: `fe-unified-analytics/v2.1-release-report.md` (44 files, 6,514 insertions, 23 commits, ~42.5 SP / ~340 hrs total).

### 2.1 Pillars
1. **Complete table redesign** (BreakdownTable in Analytics + ImpactedJobsTable in Detailed Insights) — server-side sort/pagination, debounced search, issues filter, new columns, redesigned funnel header.
2. **Detailed Insights revamp** — recruiter "Assigned To" section with sparklines + reallocation, Why Happened V2 with interactive plots, Order Highlights, no-insight mode.
3. **Navigation overhaul** — order title clickable, new `/insight-details/:insightId` route, context-aware back button.

### 2.2 New custom UI primitives (UAComponents, decoupled from shared lib)
Path: `src/pages/PredictiveAnalytics/UAComponents/`
- `SADataTable` — TanStack Table-based, pinned columns, server-side sort, loading skeleton, empty state
- `SATh` — header cell with sort indicators
- `SAColumnSelection` — column picker modal (max 2 pinned)
- `SAReorder` — `@hello-pangea/dnd` drag-and-drop within the column picker

### 2.3 Table feature set (both BreakdownTable + ImpactedJobsTable)
- Server-side sort on: Days Open, Time to Fill, Fill Probability, Spend, Total Hires, Risk Level
- Server-side pagination (page sizes 5/10/20/50)
- Debounced search (400ms)
- Issues multi-select filter (5 categories: Client Communication, Order Management, Recruiter Management, Sourcing, Funnel Bottleneck)
- New columns: Issues, Recruiter Assigned (name+email+copy), Country, Total Hires
- Removed columns: Order Category, Order Status, Job Group, Withdrawals, Risk Explanation
- Order title is now a clickable link to insight detail
- Copy-to-clipboard for Order ID and Recruiter Email
- Funnel header: switch → dropdown selector
- Funnel chart: 140px → 40px (compact)
- Download endpoint changed: `/widgets/{widgetId}/reports?format=` → `/reports/{widgetId}/downloads?format=`
- Download payload only includes columns currently selected (via `getFieldsFromSelections` + `COLUMN_TO_FIELDS_MAP`)
- Reports widget resolution decoupled from main table widget (separate `reportsWidgetId`)
- `EmptyStateWithSVG` when no data
- Max pinned columns: 4 → 2

### 2.4 DetailedInsights revamp specifics
- **Assigned To** (recruiter view, redirected from table): performance overview widget — recruiter name + email + bandwidth chip; Avg TTF + benchmark + sparkline; Fill Prob + benchmark + sparkline. Two layouts: split (50/50) when reallocation data exists, full-width otherwise.
- **Reallocation Recommendations**: API-fetched suggestions with chip list of alternative recruiters + gradient-bordered "Predicted Impact" banner.
- **Order Highlights** (no-insight mode): gradient container with `MagicAiIcon` + AI-generated `highlight_text`.
- **Why Happened V2**: new `WhyHappenedSection` renders interactive Highcharts plots based on `why_happened_v2` API data. Chart types per `why_key`:
  - TA Lead/Manager: `low_pipeline_density` → scatter; `missing_salaries` → pie; `stale_orders` → scatter; `low_salaries` → scatter; `untouched_orders` → stacked bar
  - Recruiter-specific: `high_withdrawal` → bar; `low_salary` → scatter; `low_pipeline` → scatter; `untouched_order` → scatter
  - Falls back to old What/Why text layout when V2 data is empty
- **No-insight mode**: navigation from a table row without `insight_id`. Constructs minimal order data from row fields, disables overview/funnel/table widget calls, shows only header + assigned-to + highlights. Reload redirects to Analytics (state lost).
- **Source-aware back button**: `?source=analytics` → "Back to Analytics", else "Back to insights list".
- **Tags & focus areas**: moved below order header. Priority chip hidden in no-insight mode.

### 2.5 InsightDetailsWrapper (new route)
- Route: `/predictive-analytics/insight-details/:insightId`
- Reads `?view=recruiter` to override persona type.
- Reads `?source=analytics` for back button context.
- `insightId` flows into `combinedFilters` → `buildInsightsWidgetPayload` → API request body. Registered in `ADDITIONAL_FILTERS` of `InsightsRecommendations` apiBuilder so it lands in both `buildPayload` and `buildQueryKey` (each insight = its own React Query cache entry).
- `insightId === "no-insight"` → reads `location.state.rowData`; redirects to Analytics if state is lost.
- `onOrderClick` re-navigates within the wrapper using `{ replace: true }`.

### 2.6 Key v2.1 bug fixes
- `buildFilterProps` null guard for filters
- `getWidgetConfigBasedOnDate` null guard for `clientDateRange`/`date`
- `getOrderedWidgets` filters out widgets with `row/column = -1` (reports widgets)
- BreakdownTable widget skipped from batch API calls (manages its own paginated calls); always mounted with `isLoading=false`
- Recruiter Email null check
- `Total hires` key fix
- `getDetailedInsightsTableWidgetId` excludes reports widget by `widgetId.startsWith(REPORTS_IDENTIFIER)` to avoid collision
- Removed `console.log("nishantMishra", widgetList)` from RecruiterView

### 2.7 v2.1 new widget identifiers
- `predictive_analytics_table_nested_reports`
- `predictive_analytics_recruiter_performance_overview`
- `predictive_analytics_time_n_probability_trend`
- `predictive_analytics_manager_reallocation_recommendations`
- `predictive_analytics_job_performance_table_reports` (BreakdownTable downloads)
- Per-`why_key` plot widgets

### 2.8 v2.1 new files (16) and modified files (28)
See `v2.1-release-report.md` sections "New Files Added" and "Modified Files" for the full table.

---

## 3. v3.0 In-Flight Work (current branch `jira/UNIEXP-4389`)

### 3.1 UNIEXP-4389 — Move PA tabs from in-page strip to sidebar
**Status:** in progress, partially implemented on this branch.

**Goal:** When the user is on `/predictive-analytics/*`, swap the regular product sidebar (Overview + product sections + SMP CTA) for a focused PA-only sidebar that shows the 3 PA tabs and pins a "UA Dashboard" CTA at the bottom. Remove the inline `<TabsContainer>` tab strip from the top of the PA page (sidebar owns tab nav now). Lift `<PersonaSelectionDropdown>` and the Settings `<Tab>` into a standalone `<SettingPersonaWrapper>` that floats below the page Subheader.

**Files touched:**
1. `fe-unified-analytics/src/components/common/Sidebar/index.jsx` — modified (adds `isPredictiveAnalyticsRoute` flag, gates the four existing nav blocks, renders `<SidePAOption>` when on PA route).
2. `fe-unified-analytics/src/pages/PredictiveAnalytics/components/SidePAOption.jsx` — **new file**, presentational sidebar with 3 standard tabs + UA Dashboard CTA. Already handles demo-client tabs (Programmatic Intelligence, Demand Forecasting, Scenario Planner) via `globalFilters[CLIENT_ID] === DEMO_CLIENT_ID` check (this is *more* than the original UNIEXP-4389 spec, which deferred demo tabs).
3. `fe-unified-analytics/src/pages/PredictiveAnalytics/index.jsx` — modified, deleted `<TabsContainer>...</TabsContainer>` block, lifted `<SettingPersonaWrapper>` out as a sibling of the Subheader row.

**Verified state on disk (as of this context build):**
- `Sidebar/index.jsx` line 31: `import SidePAOption from "../../../pages/PredictiveAnalytics/components/SidePAOption";`
- `Sidebar/index.jsx` line 126: `const isPredictiveAnalyticsRoute = location.pathname.includes("/predictive-analytics");`
- `Sidebar/index.jsx` lines 150, 165, 178, 179: gating logic in place; `<SidePAOption isExpanded={shouldSidebarExpand} />` rendered conditionally.
- `SidePAOption.jsx`: includes both `SIDEBAR_TABS` (3 standard) and `DEMO_SIDEBAR_TABS` (3 demo). `visibleTabs = isDemoClient ? [...SIDEBAR_TABS, ...DEMO_SIDEBAR_TABS] : SIDEBAR_TABS`.
- `PredictiveAnalytics/index.jsx`: TabsContainer block removed; `SettingPersonaWrapper` rendered as separate row at lines 466-504; Routes still include all demo routes.
- `helpers.jsx` still exports `TABS` and `DEMO_TABS` — still used by `useEffect` that maps URL → activeTab (line 272-279) and by `onDetailedInsights` callback in Overview route (line 529-531). Do **not** delete.

**Other untouched but related (must remain intact):**
- `hasPredictiveAnalyticsEnabled` memo and all consumers
- `<Subheader>` row with persona badge + last-updated date
- `isDemoClient` memo + `<ModelAccuracyBadge>` (Trust Score pill) + `<ModelTrust>` popup
- `<Body>` block: `{hasPredictiveAnalyticsEnabled && <Routes>...}` and `{!hasPredictiveAnalyticsEnabled && hierarchy !== null && <Upgrade .../>}` branches
- All `<Route>` entries inside `<Routes>` including demo-client routes
- Trailing `<Routes>` with Settings route + `<ModelTrust>` popup at the bottom

**Layout decision (user-confirmed):** `SettingPersonaWrapper` floats as a separate row below `<Subheader>`. Acceptable for now; can be inlined later if it looks off.

**Demo tabs:** original spec deferred demo entries; current `SidePAOption` includes them gated by `isDemoClient`. This is an enhancement over the original ticket scope.

**Verification checklist (for this iteration):**
1. `npm run lint` and `npm run build` pass without unused-import warnings.
2. PA-enabled client (Adecco/AMS/Kelly): land on `/predictive-analytics/overview`, sidebar shows Overview/Analytics/Insights + UA Dashboard CTA only; clicking each tab updates URL + active state; UA Dashboard returns to `/`; `?focus_area=`/`?tag=` are cleared when leaving Insights.
3. Non-PA client: typed URL → body shows `<Upgrade>`, sidebar still shows PA tabs + UA Dashboard.
4. Demo client: 3 demo tabs appear in sidebar (current implementation goes beyond original spec).
5. Release-only features still work: status filter, filter revamp, exhaustive issues filter, frozen table columns.

---

## 4. Architecture Reference

### 4.1 Directory Map

```
fe-unified-analytics/src/pages/PredictiveAnalytics/
├── index.jsx                        # Main router, persona detection, route definitions
├── helpers.jsx                      # TABS + DEMO_TABS config (still in use)
├── constants.js                     # Tag colors, health/risk/priority labels, CurrenciesMap (15 currencies)
├── styles.js                        # PredictiveAnalyticsContainer, Tab, Body, SettingPersonaWrapper, ModelAccuracyBadge
├── UAComponents/                    # v2.1 — decoupled custom table primitives
│   ├── SADataTable/{index.jsx,styles.js}
│   ├── SATh/{index.jsx,styles.js}
│   └── SAColumnSelection/
│       ├── {index.jsx,styles.js}
│       └── SAReorder/{index.jsx,styles.js}
├── components/
│   ├── AdvancedFilters/             # Shared filter UI
│   ├── EmptyStateWithSVG/
│   ├── FocusAreaTooltip/
│   ├── LightTooltip/
│   ├── MagicAiIcon/
│   ├── PredictedImpactIcon/
│   └── SidePAOption.jsx             # v3.0 — PA-only sidebar (UNIEXP-4389)
├── Images/                          # Carousel + upsell SVGs
└── pages/
    ├── Overview/
    │   ├── index.jsx                # Persona-specific view dispatcher
    │   ├── helpers.js               # WIDGETS_CONFIG_MAP, buildPayload, buildDateRangeWidgetPayload, getDateRangeWidget
    │   ├── apiBuilders/             # Per-widget query payload builders
    │   └── views/
    │       ├── TALeadView/          # Portfolio widgets
    │       ├── ManagerView/         # Manager widgets
    │       └── RecruiterView/       # Recruiter widgets
    ├── Analytics/
    │   ├── index.jsx                # Single shared view; reportsWidgetId, onOrderClick
    │   ├── helpers.jsx              # Filter options, getOrderedWidgets, getWidgetConfigBasedOnDate, getAdvancedFilterOptions, buildSuggestionsPayload, buildDateRangePayload
    │   └── apiBuilders/
    │       └── BreakdownTable.js    # buildFilterProps with null guard
    ├── InsightsRecommendations/
    │   ├── index.jsx                # Cards + tag tabs + filters
    │   ├── InsightsCard.jsx
    │   ├── helpers.js               # Filter/search/sort
    │   └── apiBuilders/
    │       └── InsightsAndRecommendations.js  # ADDITIONAL_FILTERS includes insightId
    ├── DetailedInsights/
    │   ├── index.jsx                # Header, Overview, jobs table, funnel, Why Happened V2, Assigned To
    │   ├── helpers.js               # Widget ID resolvers, payload builders, WHY_KEY_WIDGET_MAP, RECRUITER_WHY_KEY_WIDGET_MAP, resolveWhyKeyWidgetId, buildWhyKeyPlotPayload
    │   ├── styles.js
    │   ├── Overview/                # Overview section inside detailed insight
    │   └── WhyHappened/
    │       ├── index.jsx            # WhyHappenedSection
    │       ├── WhyHappenedPlot.jsx  # Chart renderer dispatcher
    │       ├── chartHelpers.jsx     # 10 chart constructors (~1235 lines)
    │       └── styles.js
    ├── InsightDetailsWrapper/
    │   └── index.jsx                # Route wrapper for /insight-details/:insightId
    ├── DemandForecasting/           # Demo-only
    ├── ProgrammaticIntelligence/    # Demo-only
    ├── ScenarioPlanner/             # Demo-only
    ├── ModelTrust/                  # Trust Score popup (demo client)
    └── Settings/

fe-unified-analytics/src/widgets/PredictiveAnalytics/
├── BreakdownTable/                  # Analytics tab table
│   ├── index.jsx, helpers.jsx, styles.js
│   ├── DownloadReport/, Funnel/, FunnelHeader/
│   └── IssuesFilter/                # v2.1 — multi-select issue dropdown
└── ImpactedJobsTable/               # DetailedInsights table (mirrors BreakdownTable)
    ├── index.jsx, helpers.jsx, styles.js
    ├── DownloadReport/, Funnel/, FunnelHeader/
    └── IssuesFilter/                # v2.1 — separate copy with formatIssueLabel
```

### 4.2 API Layer

- **API hooks (React Query):** `src/api/predictiveAnalytics.js`
  - `useFetchInsightsAndRecommendations`, `useFetchPredictiveAnalyticsDateRange`, `useFetchPredictiveAnalyticsSuggestions`
  - Common: `useFetchWidgetData`, `useFetchWidgetsData`, `useFetchWidgetsForDashboard` from `src/api/common.js`
- **HTTP handlers:** `src/apihandlers/predictiveAnalytics.js`
- **Endpoints:**
  - `POST /predictive-analytics/insights-and-recommendations`
  - `POST /predictive-analytics/suggestions/v2`
  - `POST /predictive-analytics/date-range`
  - `POST /predictive-analytics/widgets/{widgetId}` — single widget data
  - `POST /predictive-analytics/{productId}/reports/{widgetId}/downloads?format=` — table report download (v2.1 endpoint change)
  - `GET/POST /predictive-analytics/clients/{clientId}/settings`

### 4.3 State Management
- **Global stores (Zustand):** `useGlobalDataStore()`, `useGlobalFiltersStore()`
- **Widget data:** `useFetchWidgetData` (single), `useFetchWidgetsData` (batch), `useFetchWidgetsForDashboard` (whole dashboard)
- **Persona state:** local to `PredictiveAnalytics/index.jsx` — `selectedPersonaType`, `selectedPersona`, `PersonalLabel`, `showPersonaSelectionDropdown`. Initialized once via `hasInitializedPersonaRef` based on permissions + email match.

### 4.4 Insight Data Model

Key fields on every insight object:
- IDs: `ID`, `insight_id` (always handle both — row click handlers use `row?.insight_id || row?.insightId || row?.ID`)
- Display: `Title`, `Entity`, `Category`, `Priority`, `tag`
- Group: `Insight Group`, `Insight Group Value` (e.g., `focus_area`/`tag`)
- Orders: `Order Ids`, `Total Orders`, `order_details`
- Narrative: `What Happened`, `Why Happened`, `why_happened_v2`, `Recommendations`, `actions`, `expected_outcome`
- Focus: `focus_areas`
- Recruiter (when applicable): `recruiter_name`, `recruiter_email`, `recruiter_bandwidth`
- Reallocation: `reallocation_candidates`, `predicted_impact_text`

JSON fields requiring parse (use `safeJsonParse` helper): `Order Ids`, `Why Happened`, `Recommendations`, `why_happened_v2`, `order_details`, `reallocation_candidates`.

**Insight Tags:** `Quick Win`, `Risk`, `Funnel Bottleneck`, `Withdrawal`, `Recruiter Overload`, `Focus Area`.

### 4.5 Global Filters
`ACCOUNT_ID`, `SUB_ACCOUNT_ID`, `CLIENT_ID`, `DATE`, `CURRENCY_RATE`, `EXCHANGE_VISIBILITY`, `DATE_PROJECTED_SPEND`, `FILTER_ID`.

### 4.6 Analytics Advanced Filters (suggestions-driven dropdowns)
Client, Cost center, Order category, Order type, Campaign, Job group, Source type, Source name, Region, Branch, Recruiter, Risk level.

### 4.7 Whitelisted Clients
PA renders only for specific account/client IDs (Adecco, AMS, Kelly, InnerGroup, VitaliaHealth, AvionteDummy, Demo). Gated via `hasPredictiveAnalyticsEnabled` memo that walks `hierarchy["PREDICTIVE_ANALYTICS"]` looking for current `clientId`.

### 4.8 Routes (`src/constants/AppRoutes.js`)
```
PREDICTIVE_ANALYTICS_ROUTE_IDENTIFIER                          = "predictive-analytics"
PREDICTIVE_ANALYTICS_ROUTE                                     = "/predictive-analytics"
PREDICTIVE_ANALYTICS_OVERVIEW_ROUTE_IDENTIFIER                 = "overview"
PREDICTIVE_ANALYTICS_ANALYTICS_ROUTE_IDENTIFIER                = "analytics"
PREDICTIVE_ANALYTICS_INSIGHTS_RECOMMENDATIONS_ROUTE_IDENTIFIER = "insights-recommendations"
PREDICTIVE_ANALYTICS_SETTINGS_ROUTE_IDENTIFIER                 = "settings"
PREDICTIVE_ANALYTICS_INSIGHT_DETAILS_ROUTE_IDENTIFIER          = "insight-details"
PREDICTIVE_ANALYTICS_PROGRAMMATIC_INTELLIGENCE_ROUTE_IDENTIFIER = "programmatic-intelligence"
PREDICTIVE_ANALYTICS_DEMAND_FORECASTING_ROUTE_IDENTIFIER       = "demand-forecasting"
PREDICTIVE_ANALYTICS_SCENARIO_PLANNER_ROUTE_IDENTIFIER         = "scenario-planner"
```

### 4.9 Navigation Flow Cheat Sheet

| From | Trigger | Navigates to | Notes |
|------|---------|--------------|-------|
| Overview focus area card | click | `/predictive-analytics/insights-recommendations?focus_area=…` or `?tag=…` | persona-specific view in Insights tab |
| Insights tab card | click | opens `<DetailedInsights>` modal in current persona | uses `toggleDetailedInsights(true)` + `setInsightSelected` |
| Analytics BreakdownTable row | click order title | `/predictive-analytics/insight-details/:insightId?view=recruiter&source=analytics` | force recruiter view, triggers Assigned To section |
| Analytics row w/o `insight_id` | click order title | `/predictive-analytics/insight-details/no-insight?view=recruiter&source=analytics` + `state.rowData` | no-insight mode |
| DetailedInsights ImpactedJobs row | click order title | `/predictive-analytics/insight-details/:insightId?view=recruiter` | force recruiter view (closes modal first) |
| Within InsightDetailsWrapper | click another row | re-navigate with `{ replace: true }` | preserves search params |
| Sidebar (v3.0) tab | click | sets pathname; clears `focus_area`/`tag` when leaving Insights | new behavior owned by `SidePAOption` |
| Sidebar (v3.0) UA Dashboard | click | `/` | exits PA, regular sidebar reappears |

---

## 5. Working Conventions in This Module

1. **Always handle dual ID fields** — every row click extracts `row?.insight_id || row?.insightId || row?.ID`.
2. **Persona dispatch is local state** — don't read persona from URL except in `InsightDetailsWrapper` where `?view=recruiter` overrides.
3. **Widget IDs are prefix-matched** — backend may suffix with `_pre_prod`. Code does `widgetId.replace(/_pre_prod$/, "")` for config lookup and `widgetId.startsWith(IDENTIFIER)` for resolution.
4. **`getDetailedInsightsTableWidgetId` must exclude reports widget** — it shares a prefix with the table widget; without `!item?.widgetId.startsWith(REPORTS_IDENTIFIER)` you get the wrong widget.
5. **BreakdownTable widget is excluded from batch dashboard fetch** — it manages its own paginated calls. Set `isLoading=false` in the widget loaders reducer for it.
6. **`reports` widgets have `row=-1, column=-1`** — `getOrderedWidgets` filters them out so they don't appear as visible widgets.
7. **API payload builders live alongside widgets** in `apiBuilders/` directories. They split into `buildPayload` (request body) + `buildQueryKey` (React Query cache key) — anything that should invalidate cache must appear in both.
8. **Issues filter** is two implementations (BreakdownTable + ImpactedJobsTable) — `BreakdownTable` uses raw labels, `ImpactedJobsTable` uses `formatIssueLabel` (underscores → spaces, capitalized). Don't unify casually.
9. **`safeJsonParse(value, fallback)`** is the standard for parsing potentially-stringified JSON fields on insight data.
10. **`formatNameFromEmail`** lives in `DetailedInsights/index.jsx` — extracts name from `name@…`, replaces dots/underscores with spaces, capitalizes words. Reused in reallocation chips.

---

## 6. Where to Look First (by task type)

| Task | Start at |
|------|----------|
| Adding a new tab / changing tab nav | `src/pages/PredictiveAnalytics/components/SidePAOption.jsx` (v3.0) and `src/pages/PredictiveAnalytics/index.jsx` (Routes block) |
| Adding a new chart in Why Happened | `WhyHappened/chartHelpers.jsx` (constructor) + `WHY_KEY_WIDGET_MAP`/`WHY_KEY_CHART_TYPE` in `DetailedInsights/helpers.js` + `CHART_TITLE_MAP`/`CHART_DESCRIPTION_MAP` in `WhyHappenedPlot.jsx` |
| Changing a table column | `BreakdownTable/helpers.jsx` and/or `ImpactedJobsTable/helpers.jsx` — update `COLUMNS`, `*_TABLE_COLUMN_DEFAULTS`, `*_TABLE_DEFAULT_SELECTIONS`, `COLUMN_TO_FIELDS_MAP`, `SORTABLE_COLUMNS` (all of them in lockstep) |
| Adding/changing an insight field rendered in detail | `DetailedInsights/index.jsx` (`ORDER_DETAIL_FIELDS` array + value resolution chain) |
| Persona logic change | `src/pages/PredictiveAnalytics/index.jsx` initialization `useEffect` (line ~342) and `USER_PERSONA_PERMISSION_MAP` |
| Adding a new global filter | `src/constants/AppConstants.js` (`GLOBAL_FILTER_KEYS`) + payload builders that include filters |
| Whitelisting a client for PA | not in code — server-driven via `hierarchy["PREDICTIVE_ANALYTICS"]` |

---

## 7. Pre-existing User Memory (relevant)

From `~/.claude/projects/-Users-nishantmishra-Desktop-staffing-advisor-fe-unified-analytics/memory/`:
- **Insights & Recommendations System** — full architecture: 3 personas, navigation flow, tag→widget mapping, data structure, API identifiers, filtering logic.
- **UNIEXP-4389 — PA tabs to sidebar refactor** — original implementation approach for the ticket described in §3.1.

---

## 8. Companion Documents in Repo

- `fe-unified-analytics/v2.1-release-report.md` — full task-level breakdown of v2.1 (44 files, 8 epics, ~340 hrs, granular sub-tasks with effort estimates).
- `fe-unified-analytics/v2.1-leadership-demo.md` — demo script for leadership review.
- `fe-unified-analytics/v2.1-demo-qa.md` — demo Q&A.
- `UNIEXP-4389-CONTEXT.md` (repo root) — original implementation approach for the sidebar refactor.
- `fe-unified-analytics/.claude/CLAUDE.md` — module-scoped CLAUDE doc (architectural overview + InsightDetailsWrapper fix notes).
- `fe-unified-analytics/.claude/skills/predictive-analytics.md` — auto-loaded skill triggered on edits inside PA module.

---

## 9. v3.0 Open Questions / What We Don't Know Yet

The full v3.0 scope hasn't been articulated. What we know is currently in-flight: **UNIEXP-4389 sidebar refactor** (§3.1). Beyond that, when starting a new piece of v3.0 work:

1. Confirm the JIRA ticket ID and add it to the §3 in-flight section.
2. Identify which of the §6 task-type entry points apply.
3. Check whether the change affects any of the v2.1 invariants in §5 (especially #1, #4, #5 — these have caused regressions before).
4. Update this context file as v3.0 features land so the next session inherits the picture.
