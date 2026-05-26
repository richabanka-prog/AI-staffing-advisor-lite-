# Predictive Analytics (AI Staffing Advisor) - Frontend

## Product Overview

Predictive Analytics (AI Staffing Advisor) is a staffing analytics product with 3 tabs and 3 persona-based views.

### Tabs
1. **Overview** (`/predictive-analytics/overview`) — Dashboard widgets, persona-specific views
2. **Analytics** (`/predictive-analytics/analytics`) — Single table-based view for all personas, advanced filters
3. **Insights & Recommendations** (`/predictive-analytics/insights-recommendations`) — Insight cards list, persona-specific

### Personas
- **ta_lead** — Leadership/Portfolio view (no persona selection needed)
- **manager** — Manager view (selected via persona dropdown or email match)
- **recruiter** — Recruiter view (selected via persona dropdown or email match)

Overview & Insights tabs have different views per persona. Analytics tab has one view for all.

### Permissions
- `predictive_analytics_ta_lead_access` → ta_lead
- `predictive_analytics_manager_access` → manager
- `predictive_analytics_recruiter_access` → recruiter
- `PREDICTIVE_ANALYTICS_SETTINGS` → settings tab access

---

## Key Navigation Flows

### 1. Insights List → Detailed Insights
- User clicks an insight card on Insights & Recommendations tab
- Opens DetailedInsights component (persona-specific view)

### 2. Analytics Jobs Table → Recruiter Detailed Insights
- User clicks a row in Analytics tab's BreakdownTable
- Navigates to `/insight-details/:insightId?view=recruiter`
- Forces recruiter persona view via `?view=recruiter` query param

### 3. DetailedInsights Jobs Table → Recruiter Detailed Insights
- In ta_lead/manager DetailedInsights, clicking a job row in ImpactedJobs table
- Navigates to `/insight-details/:insightId?view=recruiter`
- Same recruiter view override pattern

### 4. Overview Focus Area → Insights Tab
- Clicking focus area insights in Overview navigates to Insights tab with `?focus_area=` or `?tag=` params

### 5. InsightDetailsWrapper Route
- Route: `/predictive-analytics/insight-details/:insightId`
- Detects `?view=recruiter` param to override persona type
- Fetches full insights list, finds matching insight by ID, renders DetailedInsights

---

## Directory Structure

```
src/pages/PredictiveAnalytics/
├── index.jsx                    # Main router, persona detection, tab navigation
├── helpers.jsx                  # TABS config
├── constants.js                 # Tag colors, health/risk/priority labels
├── pages/
│   ├── Overview/
│   │   ├── index.jsx            # Renders persona-specific view
│   │   ├── helpers.js           # Widget configs, filters, payload builders
│   │   ├── apiBuilders/         # Query payload builders per widget
│   │   └── views/
│   │       ├── TALeadView/      # Portfolio-level widgets
│   │       ├── ManagerView/     # Manager-specific widgets
│   │       └── RecruiterView/   # Recruiter-specific widgets
│   ├── Analytics/
│   │   ├── index.jsx            # Table-based analytics, onOrderClick redirect
│   │   ├── helpers.jsx          # Filter options, widget configs
│   │   └── apiBuilders/         # Analytics widget payload builders
│   ├── InsightsRecommendations/
│   │   ├── index.jsx            # Insight cards list, tag tabs, filters
│   │   ├── InsightsCard.jsx     # Single insight card
│   │   ├── helpers.js           # Filter/search/sort logic
│   │   └── apiBuilders/         # Insights payload builders
│   ├── DetailedInsights/
│   │   ├── index.jsx            # Detailed view: header, overview, jobs table, funnel
│   │   ├── helpers.js           # Widget ID getters, payload builders
│   │   ├── Overview/            # Overview section with analytics widgets
│   │   └── WhyHappened/         # Root cause analysis section
│   └── InsightDetailsWrapper/
│       └── index.jsx            # Route wrapper for /insight-details/:insightId
└── components/
    ├── AdvancedFilters/         # Shared filter UI
    └── ...                      # EmptyState, Tooltips, Icons
```

## API Layer

- **API hooks:** `src/api/predictiveAnalytics.js` — React Query hooks (useFetchInsightsAndRecommendations, etc.)
- **API handlers:** `src/apihandlers/predictiveAnalytics.js` — HTTP endpoint functions
- **Key endpoints:**
  - `POST /predictive-analytics/insights-and-recommendations`
  - `POST /predictive-analytics/suggestions/v2`
  - `POST /predictive-analytics/date-range`
  - `POST /predictive-analytics/widgets/{widgetId}`
  - `GET/POST /predictive-analytics/clients/{clientId}/settings`

## Routes

Defined in `src/constants/AppRoutes.js`:
- `/predictive-analytics` — base route
- `/predictive-analytics/overview`
- `/predictive-analytics/analytics`
- `/predictive-analytics/insights-recommendations`
- `/predictive-analytics/settings`
- `/predictive-analytics/insight-details/:insightId`

## State Management
- **Global store:** `useGlobalDataStore()`, `useGlobalFiltersStore()` (Zustand)
- **Widget data:** `useFetchWidgetData()`, `useFetchWidgetsData()`, `useFetchWidgetsForDashboard()`

## Insight Data Model
Key fields: `ID`, `insight_id`, `Title`, `Entity`, `Category`, `Priority`, `tag`, `Insight Group`, `Insight Group Value`, `Order Ids`, `Total Orders`, `What Happened`, `Why Happened`, `Recommendations`, `actions`, `expected_outcome`, `focus_areas`, `recruiter_name`, `recruiter_email`, `recruiter_bandwidth`, `order_details`, `reallocation_candidates`, `predicted_impact_text`

## Insight Tags
`Quick Win`, `Risk`, `Funnel Bottleneck`, `Withdrawal`, `Recruiter Overload`, `Focus Area`

## Whitelisted Clients
Product renders only for specific account/client IDs (Adecco, AMS, Kelly, InnerGroup, VitaliaHealth, AvionteDummy, Demo).

## Global Filters
`ACCOUNT_ID`, `SUB_ACCOUNT_ID`, `CLIENT_ID`, `DATE`, `CURRENCY_RATE`, `EXCHANGE_VISIBILITY`, `DATE_PROJECTED_SPEND`

## Analytics Advanced Filters
Client, Cost center, Order category, Order type, Campaign, Job group, Source type, Source name, Region, Branch, Recruiter, Risk level

---

## Bug Fixes & Implementation Notes

### Insight Details via Table Row Click (Fixed)
**Problem:** When clicking a table row in Analytics tab or ta_lead/manager DetailedInsights ImpactedJobs table, the Detailed Insights page was not loading the correct insight. The `InsightDetailsWrapper` was fetching the entire insights list and searching client-side, which was unreliable and showed stale/wrong data.

**Fix applied:**
1. **`InsightsAndRecommendations` apiBuilder** (`pages/InsightsRecommendations/apiBuilders/InsightsAndRecommendations.js`):
   - Added `insightId` to `ADDITIONAL_FILTERS` so it flows into both `buildPayload` (API request body) and `buildQueryKey` (React Query cache key)

2. **`InsightDetailsWrapper`** (`pages/InsightDetailsWrapper/index.jsx`):
   - `insightId` from URL params is injected into `combinedFilters` before building the widget payload
   - The API now receives `insightId` in the payload and returns only the 1 matching insight
   - Since `insightId` is part of the query key, each insight gets its own cache entry — navigating to a different row always triggers a fresh API call
   - Removed the incorrect `data[0]` fallback that showed wrong data when the match failed

**Key insight_id sources:**
- Analytics BreakdownTable rows: `row.insight_id`
- DetailedInsights ImpactedJobs table rows: `row.insight_id`
- All navigation uses: `row?.insight_id || row?.insightId || row?.ID`
