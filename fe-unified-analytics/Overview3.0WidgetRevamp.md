# Predictive Analytics — Overview Tab v3.0 Widget Revamp

**Branch:** `jira/UNIEXP-4389`
**Document date:** 2026-05-06
**Scope:** Complete record of all v3.0 design changes across the **Overview tab** of Predictive Analytics (AI Staffing Advisor) covering all 3 personas: **TA Lead**, **Manager**, and **Recruiter**. Use this as the canonical reference for any future v3.0 work, integration with backend, or extension to other tabs (Analytics, Insights & Recommendations).

This file replaces and supersedes `managerview3.0Widgetrevamp.md`.

---

## 1. High-Level Outcome — Final Layout Per Persona

### 1.1 Manager view — Final Overview row order (top → bottom)

| # | Widget(s) | Layout | Backend widgetId(s) (base) |
|---|---|---|---|
| 1 | **V3 first row carousel** (Orders Overview / Performance Overview / Time & Probability) | horizontal scrollable carousel; widths 480 / 560 / 480 | `predictive_analytics_orders_overview` + `predictive_analytics_manager_overview` + `predictive_analytics_time_n_probability_trend` |
| 2 | Quick Insights | full width (force-repositioned to row 1) | `predictive_analytics_quick_insights` |
| 3 | Recruiter Bandwidth & Performance (v3 table) | full width | `predictive_analytics_manager_recruiters_performance_table` |
| 4 | Manager Insights | full width | `predictive_analytics_manager_insights` |
| 5 | **Recommended Reallocations + Redeployment Radar + Assignment End** | reallocations width 2, radar width 3 — same row, both forced to 700px | `predictive_analytics_manager_reallocation_recommendations` + `predictive_analytics_manager_redeployment_radar` (+ data-only `predictive_analytics_manager_assignment_end_tracker`) |
| 6 | Order Performance Breakdown (v3) | full width | `predictive_analytics_manager_order_breakdowns` |
| 7 | Hiring Funnel (v3 horizontal) | full width, content-sized height (no fixed height) | `predictive_analytics_manager_hiring_funnel` |

### 1.2 TA Lead view — Final Overview layout

| Position | Widget(s) | Notes |
|---|---|---|
| Top row | **V3 first row carousel** (Risky Orders Overview / Time & Probability / Performance Overview) — order **differs from Manager** | widths 480 / 480 / 560 |
| Quick Insights row | Quick Insights | unchanged |
| LeftColumn (rows 1+) | Insights & Recommendations, Recruiter Capacity (v3 with new CTA + per-row external-link), HealthTabsCard (Order Health Distribution / Region Health Distribution — both v3 with indigo palette + CTAs) | unchanged structurally; v3 styling applied |
| RightColumn (row 0 remainder) | Top Clients Health / Top Cost Centers Health (`predictive_analytics_top_clients_health`) | unchanged; capped at `maxHeight: 1100px` (height alignment with LeftColumn is **not perfect** — known issue, deferred per user) |

### 1.3 Recruiter view — Final Overview layout

| Position | Widget(s) | Notes |
|---|---|---|
| Top row | **V3 first row carousel** (Orders Overview / Time & Probability / Recruiter Overview) | widths 480 / 480 / 440 |
| Bottom row (NEW, full-width) | **Primary Orders Overview** — revamped from old Recruiter Orders Overview pie chart | `predictive_analytics_recruiter_primary_overview` |
| Below (existing) | Recruiter Insights, Hiring Funnel, All Orders + Priority Actions, Quick Insights | unchanged structurally |

**Removed from Recruiter view rendering** (legacy widgets no longer shown):
- `predictive_analytics_recruiter_orders_overview` (old pie chart) — replaced by Orders Overview V3 (segmented bar) in the carousel.
- `predictive_analytics_recruiter_performance_overview` (old vertical 3-section) — replaced by Recruiter Overview V3 card.

---

## 2. Cross-Persona Working Conventions (Locked Decisions — Do Not Re-Litigate)

### 2.1 Backend widgetId suffix handling

**Never manipulate suffixes manually.** Use whatever the BE response ships verbatim. The widget→component mapping happens via `WIDGETS_CONFIG_MAP` (in `pages/Overview/helpers.js`), keyed by **base IDs** (no `_pre_prod` etc.). Lookup is `widgetId.startsWith(baseId)` inside `getOrderedWidgets`.

- ❌ Don't `widgetId.replace(/_pre_prod$/, "")` in v3 code.
- ❌ Don't synthesize widgetIds like `${baseId}_pre_prod`.
- ✅ Find widgets in `*Dashboard` arrays via prefix match: `widgetId === baseId || widgetId.startsWith(baseId + "_")`.
- ✅ Pre-existing `_pre_prod` trims in `helpers.js` (notably `getDateRangeWidget`) stay untouched.

### 2.2 Cross-persona widget leakage protection

The BE response ships the same widgetId under multiple dashboard arrays (e.g. `predictive_analytics_orders_overview` appears in `overview[]`, `recruiterDashboard[]`, AND `managerDashboard[]`). Without defensive filters, persona-specific widget components leak into other views.

**Defense in `Overview/index.jsx` (parent fetching `overview[]` for TA Lead):**

```js
// `predictive_analytics_manager_overview` is Manager-only; even if BE accidentally ships it
// in overview[], it shouldn't render in TA Lead.
const TA_LEAD_EXCLUDED_PREFIXES = ["predictive_analytics_manager_overview"];
const filteredWidgetList = widgetList.filter(
  (w) => !TA_LEAD_EXCLUDED_PREFIXES.some(
    (id) => w.widgetId === id || w.widgetId?.startsWith(id + "_")
  )
);
```

`predictive_analytics_orders_overview` is **not** excluded — TA Lead and Recruiter both use it now.

**Within views**, additional id-based filters live in:
- `views/RecruiterView/index.jsx` — `V3_OWNED_IDS` (`orders_overview`, `time_n_probability_trend`, `recruiter_overview`, `recruiter_primary_overview`) and `REPLACED_LEGACY_WIDGET_IDS` (`recruiter_orders_overview`, `recruiter_performance_overview`) excluded from the regular grid.
- `views/ManagerView/index.jsx` — `V3_WIDGET_IDS` (`orders_overview`, `manager_overview`, `time_n_probability_trend`) and `REPLACED_LEGACY_WIDGET_IDS` (`manager_orders_overview`, `manager_performance_overview`) excluded.

When rolling out new v3 widgets to other tabs, mirror this defensive filter pattern at every parent fetcher.

### 2.3 Persona-shared API builders never get persona-specific filter keys… EXCEPT shared v3 widgets

Originally the rule was: don't add persona-specific keys to shared builders. **This was relaxed for `predictive_analytics_orders_overview`** (the shared v3 widget):

```js
// ManagerOrdersOverviewV3.js
const ADDITIONAL_FILTERS = [
  { globalKey: "managerId", localKey: "managerId" },
  { globalKey: "recruiterId", localKey: "recruiterId" },  // ← added for Recruiter view
  { globalKey: "entity", localKey: "entity" },
  { globalKey: "useOldNewTable", localKey: "useOldNewTable" },
];
```

This is safe because **the conditional `if (filters[item.globalKey])`** in the builder only includes a key when present in `combinedFilters` — Manager's `combinedFilters` doesn't have `recruiterId`; Recruiter's doesn't have `managerId`. Each persona's payload contains only the keys relevant to it.

**For NON-shared builders** (e.g. `TimeProbability.js` used by TA Lead AND v3): never add persona-specific keys. v3 widgets that need persona keys override at the consumer level (post-process the chart options inside the v3 widget).

### 2.4 Don't touch shared chart helpers

`OrderFunnelAnalysis/helpers.jsx`, `JobHealthDistribution/helpers.jsx` (now uses indigo palette), `RegionHealthDistribution/helpers.jsx`, and `TimeProbabilityWidget/trendHelpers.jsx` are shared across views. When the v3 design needs a tweak (e.g. removing the bottom axis line for Time & Probability sparkline), **post-process the returned chartOptions inside the v3 widget**, don't edit the helper.

### 2.5 Pre-existing component reuse pattern

When the v3 design happens to match an existing component already in use elsewhere, **reuse it directly**:
- Manager Hiring Funnel uses chart helpers from `OrderFunnelAnalysis` (DetailedInsights).
- Manager Order Performance Breakdown mirrors the `JobHealthDistribution` pattern.
- Manager + Recruiter Time & Probability use `parseTrendStatList` from the shared TimeProbabilityWidget.
- TA Lead + Recruiter v3 first row reuses **all 3 Manager v3 cards** (`OrdersOverviewV3`, `PerformanceOverviewV3`, `TimeProbabilityV3`) verbatim.

---

## 3. Detailed Widget-by-Widget Spec

### 3.1 V3 First Row Carousel (Manager + TA Lead + Recruiter)

The carousel is **per-persona** (separate file) but shares all card components. Each view defines its own ORDER, COMPONENT_PROPS, and CARD_WIDTHS.

**Carousel files:**
- Manager: `views/ManagerView/components/v3/V3FirstRow/{index.jsx, styles.js}`
- TA Lead: `views/TALeadView/components/V3FirstRow/index.jsx` (reuses Manager's styles.js)
- Recruiter: `views/RecruiterView/components/v3/V3FirstRow/index.jsx` (reuses Manager's styles.js)

**Carousel mechanics:**
- `RowContainer` → `<CarouselViewport>` (`overflow: hidden`) → `<CarouselTrack>` (`transform: translateX`).
- Step size = avg card width + gap.
- Prev/Next round indigo `#303f9f` buttons appear conditionally on overflow.
- Widget→data lookup: `findKeyForBaseId` matches `widgetId === baseId || widgetId.startsWith(baseId + "_")`. Disambiguates overlapping prefixes (e.g. `predictive_analytics_overview` vs `predictive_analytics_orders_overview`) by sorting base IDs longest-first.

**Per-persona ORDER:**

| View | Card 1 | Card 2 | Card 3 | Widths |
|---|---|---|---|---|
| Manager | `orders_overview` (title "Orders overview") | `manager_overview` | `time_n_probability_trend` | 480 / 560 / 480 |
| TA Lead | `orders_overview` (title "Risky Orders overview") | `time_n_probability_trend` | `predictive_analytics_overview` | 480 / 480 / 560 |
| Recruiter | `orders_overview` (`showStatus={true}`) | `time_n_probability_trend` | `recruiter_overview` (RecruiterOverviewCardV3) | 480 / 480 / 440 |

#### 3.1.1 Orders Overview V3

**File:** `views/ManagerView/components/v3/OrdersOverviewV3/{index.jsx, styles.js}`
**Identifier:** `predictive_analytics_orders_overview`
**API filters:** `managerId` (Manager), `recruiterId` (Recruiter), `entity`, `useOldNewTable` + globals.
**API response shape:** array of risk groups, each with `{ risk_group_label, risk_group_value, risk_group_pct, total_active_orders, avg_fill_probability, avg_time_to_fill, avg_job_age, risk_score, bandwidth_status, ... }`.

**Props:**
- `data` (required)
- `title` (optional, default "Orders overview"; TA Lead overrides to "Risky Orders overview")
- `showStatus` (optional, default `false`; Recruiter passes `true`)

**Layout:**
- Card title + chevron CTA top-right.
- Subtitle: `Total Active Orders : {value}` — read **max** `total_active_orders` across rows (defensive).
- Segmented horizontal bar with 5 risk groups proportional by `risk_group_pct`, normalized to sum to 100%. Skips groups with `risk_group_pct === 0`. `min-width: 8px` per segment so tiny percentages still render.
- Tick strip below bar (`1px dashed #cbd5e0` between segments).
- Legend row: "Very Low Risk" / "Very High Risk".
- **Dashed divider** (`border-top: 1px dashed #e2e8f0`, `padding-top: 12px`) between bar and Risk Score row.
- Risk Score row: amber circle-info icon + dotted-underline "Risk Score" label (with definition tooltip) + bold score-out-of-10 value (`Math.round(risk_score * 10)`).
- **Status block (Recruiter only)** — appears on the right of the Risk Score row when `showStatus={true}`:
  - "Status" label (no underline)
  - Bandwidth chip with capitalized `bandwidth_status` value
  - Chip styling: `padding: 2px 6px`, `border-radius: 8px`, body2Medium typography, color palette matches the canonical BandwidthChip:
    ```js
    const STATUS_BG = { Overloaded: "#FFEBEE", Underutilized: "#EFF3F8", Optimal: "#D1FAE5", Stretched: "#FFF3E0" };
    const STATUS_FG = { Overloaded: "#D32F2F", Underutilized: "#718096", Optimal: "#388E3C", Stretched: "#F57C00" };
    ```

**Color palette (final):**
```js
const RISK_COLORS = {
  VERY_LOW_RISK:  "#388E3C",
  LOW_RISK:       "#C5E08C",
  MEDIUM_RISK:    "#EAD485",
  HIGH_RISK:      "#EF9A9A",
  VERY_HIGH_RISK: "#D32F2F",
};
```

**Segment hover tooltip** (white bg with arrow, `border: 1px solid #e2e8f0`, soft shadow):
- Color square + `{Risk Label} - {risk_group_value}({pct}%)` heading.
- 3 rows: "Time to fill {round}d" / "Fill probability {round}%" / "Avg. days open {round}d".
- Null-safe: shows `—` when fields are null.

**Click on segment / chevron:** `console.log("redirect to analytics page", { riskFilter })`.

#### 3.1.2 Performance Overview V3 (Manager + TA Lead)

**File:** `views/ManagerView/components/v3/PerformanceOverviewV3/{index.jsx, styles.js}`
**Identifiers:** `predictive_analytics_manager_overview` (Manager) and `predictive_analytics_overview` (TA Lead — same component, different builder).
**API filters:** persona-specific (`managerId` for Manager, `entity` from local storage for TA Lead).

**API response shape (both Manager and TA Lead — verified):**
```json
{
  "active_recruiters_latest": 10,
  "active_recruiters_last_month": 9,
  "avg_orders_per_recruiter_latest": 15,
  "avg_orders_per_recruiter_last_month": 8.4,
  "overloaded_recruiters_latest": 3,
  "overloaded_recruiters_last_month": 0,
  // TA Lead also has uppercase variants for backward-compat:
  "Total Active Recruiters Latest": 54,
  "Total Active Recruiters Last Month": 53
}
```

**Field reading logic (handles both cases):**
```js
const activeRecruitersLatest = row.active_recruiters_latest ?? row["Total Active Recruiters Latest"];
const activeRecruitersLastMonth = row.active_recruiters_last_month ?? row["Total Active Recruiters Last Month"];
```

**Layout:** `CardContainerBar` → `CardHeaderBar` ("Performance overview" + chevron) → `CardBody` with 3 metric columns separated by `<SectionDivider>`.

**Each column:** icon + dotted-underline label (with `<InfoTooltip>`) + bold value (22px) + change indicator.

**Icons (final mapping):**

| Metric | Icon (from `components/common/icons`) | Color |
|---|---|---|
| Active recruiters | `FileUserIcon` | `#C62828` |
| Avg orders per recruiter | `WorkOutlineIcon` | `#388E3C` |
| Overloaded recruiters | `WorkOutlineIcon` | `#D32F2F` |

**Recoloring trick:** Wrap in `<ColoredIconWrapper $color="...">`:
```js
export const ColoredIconWrapper = styled.span`
  display: inline-flex; line-height: 0;
  svg path { fill: ${({ $color }) => $color} !important; }
`;
```

**Tooltips per metric:**
- Active recruiters → "The number of recruiters who have at least one active assignment in the selected time frame"
- Avg orders per recruiter → "Avg number of orders handled by a recruiter in the selected time frame"
- Overloaded recruiters → "The number of recruiters whose bandwidth is Overloaded in the selected time frame"

**Layout note:** `LabelText` has `white-space: nowrap`. Card width `560px` to accommodate the wider 3-column layout.

#### 3.1.3 Time & Probability V3

**File:** `views/ManagerView/components/v3/TimeProbabilityV3/{index.jsx, styles.js}`
**Identifier:** `predictive_analytics_time_n_probability_trend` (shared across Manager, TA Lead, Recruiter — DO NOT modify the `apiBuilders/TimeProbability.js` builder).
**API response:** array of trend rows `[{ "Prev Current": "Current", "Event Date": "2025-07-01", "Average Time to Fill(in days)": 37.85, "Fill Probability": 0.255 }, ...]`.

**Reuses:** `parseTrendStatList` from `widgets/PredictiveAnalytics/StatListWidgetPredAnalysis/TimeProbabilityWidget/trendHelpers.jsx`.

**Local config (inside TimeProbabilityV3):**
```js
const TIME_PROB_CONFIG = {
  useTrendData: true,
  parseFromPrevCurrent: true,
  prevCurrentKey: "Prev Current",
  dateKey: "Event Date",
  metrics: [
    { title: "Avg time to Fill", icon: "calendar-filled", key: "Average Time to Fill(in days)", type: "days", diffType: "reverse" },
    { title: "Fill probability", icon: "target", key: "Fill Probability", type: "percentage", diffType: "normal" },
  ],
};
```

**Critical post-processing** (don't touch shared helper) — strip the bottom axis line:
```js
const parsed = parseTrendStatList({ data, config: TIME_PROB_CONFIG });
return parsed.map(m => m.chartOptions
  ? { ...m, chartOptions: { ...m.chartOptions, xAxis: { ...m.chartOptions.xAxis, lineWidth: 0, tickLength: 0, visible: false } } }
  : m);
```

**Tooltips per metric:**
- Avg time to Fill → body: "Avg of the predicted number of days to get the next hire for the orders" / footer: "Sum of (Filled Date – Open Date) / Number of Filled Jobs"
- Fill probability → body: "The predicted probability of getting the next hire for the orders within the next 30 days" / footer: "Order model output based on historical trends, job attributes, and market data"

#### 3.1.4 Recruiter Overview Card V3 (Recruiter view only)

**File:** `views/RecruiterView/components/v3/RecruiterOverviewCardV3/{index.jsx, styles.js}`
**Identifier:** `predictive_analytics_recruiter_overview`
**API filters:** `recruiterId`, `useOldNewTable` + globals.

**API response shape (verified):**
```json
[{
  "Company Avg Hires": 4.33,
  "Company Avg Withdrawal Rate": 0.4706,
  "Total Hires": 3,
  "Withdrawal Rate": 0.3655
}]
```

**Layout:** `CardContainerBar` → `CardHeaderBar` ("Recruiter Overview" + chevron) → `CardBody` with 2 metric columns separated by `<SectionDivider>`.

**Each column:** WorkOutlineIcon (`#388E3C` for both) + dotted-underline label (with `<InfoTooltip>`) + bold value + "Benchmark : N" subtitle.

**Field mapping:**
- Total Hires: `row["Total Hires"]` rendered as integer; benchmark `row["Company Avg Hires"]` as integer.
- Withdrawal rate: `row["Withdrawal Rate"]` × 100 rendered as `5.1%`; benchmark `row["Company Avg Withdrawal Rate"]` × 100 as percentage.

**Tooltip body (placeholder text — same on both metrics, per user instruction):**
"The total number of job openings that are currently open and active for the recruiter during the selected time period"

### 3.2 Primary Orders Overview V3 (Recruiter view only — full-width row)

**File:** `views/RecruiterView/components/v3/PrimaryOrdersOverviewV3/{index.jsx, styles.js}`
**Identifier:** `predictive_analytics_recruiter_primary_overview`
**API filters:** `recruiterId`, `useOldNewTable` + globals.

**API response shape (verified):**
```json
[{
  "Primary Client": "Crimson Technologies",
  "Primary Job Category": "Procurement"
}]
```

**Layout (full-width horizontal bar):**
- Section 1: WorkOutlineIcon (gray `#94A3B8`) + dotted-underline "Primary clients:" label (with tooltip) + bold underlined client name (clickable) + optional "(N orders)" suffix when API returns counts.
- Section 2: WorkOutlineIcon + dotted-underline "Primary order category:" label (with tooltip) + bold underlined category (clickable) + optional "(N orders)" suffix.
- Right: "Benchmark analytics →" link (`#303F9F`).

**MOCK DATA REFERENCE** *(replace when BE provides):*
- `(N orders)` suffixes — currently **only renders if API returns** `Primary Client Orders`/`Primary Client Order Count` or `Primary Job Category Orders`/`Primary Job Category Order Count`. **Currently the API does NOT return these counts**, so the suffix is hidden. The Figma showed "(45 orders)" / "(14 orders)" as a mock — leave the conditional rendering until BE adds the count fields.

**Click handlers:**
- Primary client value click → `console.log("redirect to analytics page", { filter: { client: "..." } })`
- Primary category value click → `console.log("redirect to analytics page", { filter: { jobCategory: "..." } })`
- Benchmark analytics → `console.log("redirect to analytics page", { source: "primary-overview-benchmark" })`

**Tooltips (placeholder copy, same body on both):**
"The total number of job openings that are currently open and active for the recruiter during the selected time period"

### 3.3 Recruiter Bandwidth & Performance V3 (Manager view only)

**Files:** `views/ManagerView/components/v3/RecruiterBandwidthV3/{index.jsx, styles.js}`
**Identifier:** `predictive_analytics_manager_recruiters_performance_table` (note the `_table` suffix — BE ships 3 variants, only `_table` matches).

**Pagination contract (server-side):**
- API filters: `managerId`, `entity`, `useOldNewTable`, **`pageNumber`** (default `"1"`), **`pageSize`** (default `"10"`) + globals.
- Stored in parent `localFilters` as `recruiterTablePage` / `recruiterTablePageSize`.
- Builder maps them via `ADDITIONAL_FILTERS` with defaults.
- Widget reads via `buildFilterProps` → `props.filters.pageNumber/pageSize`.
- Widget emits via `onFilterChange({ field: "recruiterTablePage", value: String(N) })`.

**Header:** "Recruiter bandwidth & performance" + subtitle + "Recruiter analytics →" right link. **No bottom border** between header and table.

**Columns:** Recruiter | Actions | Bandwidth | Risky Orders | Active Orders | Avg fill probability | Avg time to fill | Total hires.

**Header typography:** body2Regular (14px / 400 / `#718096`).
**Sort icon:** lucide `<ArrowUpDown size={14} color="#94A3B8">`.

**Per-row action buttons (3):**
1. **Insights chip** — `border: 1px solid #E2E8F0`, white bg. `MagicAiIcon` + gradient "Insights" text via `background-clip: text`. Gradient: `linear-gradient(115.64deg, #1976D2 -35.94%, #283593 30.57%, #EC407A 168.42%)`.
2. **External-link icon** — lucide `<ExternalLink>` `#303F9F`, square button, **bg `#F4F5FB`**, no border.
3. **Repeat badge** — lucide `<Repeat>` `#303F9F` + numeric count from `reallocation_recommendations`, **bg `#F4F5FB`**, no border.

All 3 → `console.log("recruiter action: <name>", { recruiter_id })` on click.

**Action-button tooltips:** white bg with arrow, `#e2e8f0` border, soft shadow.

**Bandwidth chip** (canonical — match `BandwidthChip` from `InsightsRecommendations/styles.js`):
```js
const BANDWIDTH_BG = { Overloaded: "#FFEBEE", Underutilized: "#EFF3F8", Optimal: "#D1FAE5", Stretched: "#FFF3E0" };
const BANDWIDTH_FG = { Overloaded: "#D32F2F", Underutilized: "#718096", Optimal: "#388E3C", Stretched: "#F57C00" };
```
- `padding: 4px 8px`, `border-radius: 8px`.
- API ships lowercase; `capitalizeBandwidth(status)` before color lookup.
- Inner text wrapped in `<Typography variant="body2Medium" component="span">`.

**Risky Orders styling:** rendered red `#dc2626` when `high_risk_orders / active_orders >= 0.5`, else `#1a202c`.

**Pagination footer:** "Items per page: {select} | rangeStart-rangeEnd of total | ‹ ›". Page sizes `[10, 20, 50]`. Total uses `recruiters[0].total_count` if BE provides, else `recruiters.length`.

### 3.4 Recommended Reallocations V3 (Manager view only)

**Files:** `views/ManagerView/components/RecommendedReallocationWidget/{index.jsx, styles.js}` (rewrote in place).
**Identifier:** unchanged — `predictive_analytics_manager_reallocation_recommendations`.

**Container:** white card, 12px radius, `border: 1px solid #e2e8f0`, internal scroll. Height controlled by parent (`height: 100%`).

**Top-right link:** "Workforce planner →" (lucide `<ArrowRight>`, `#303F9F`). Always visible. Click → `console.log("redirect to workforce planner", ...)`.

**Header:** "Recommended reallocations" + subtitle "Orders that could be reassigned to improve team performance".

**Per-recommendation card layout:**

1. **Recruiter row:** `<from_recruiter_name>` bold + helper "can be reallocated to ↔" with lucide `<ArrowLeftRight>` icon.
2. **Recipient pills:** all `to_recruiters` formatted via `formatNameFromEmail`, max 4 pills, then "+N" overflow pill (non-clickable). Pill style: `padding: 6px 12px`, `border: 1px solid #E2E8F0`, `border-radius: 8px`, `background: #F7FAFC`, text via `<Typography variant="body1Regular" color="text.dark">`.
3. **Predicted Impact box (gradient border):**
   - Outer: `padding: 1px`, `background: linear-gradient(115.64deg, #1976D2, #283593, #EC407A)`, `border-radius: 8px`.
   - Inner (`padding: 12px 14px`, **`background: rgb(247, 250, 252)`**, `border-radius: 7px`): row layout with `align-items: center` — `MagicAiIcon` + 2-line text block (`flex-direction: column`):
     - Line 1: "You need to **{actionEmphasis}**" — verb derived from `type` via `formatActionFromType` (see below).
     - Line 2: "**Predicted Impact:** **{number}** {text}" — number extracted from `expected_improvement` via regex `findNumberAndTextFromString`.
4. **Affected orders accordion:** "{N} affected Orders to Reallocate ▾" indigo toggle. Expands to a small table.

**Action verb derivation:**
```js
const formatActionFromType = (type, fallbackAction) => {
  switch (type) {
    case "general_workload_balance": return "Balance workload across team";
    case "high_risk_reallocation": return "Get top performer attention";
    case "category_specialization": return "Specialize by category";
    default: return fallbackAction || "Reallocate workload";
  }
};
```

**MOCK DATA REFERENCE** *(replace when BE provides):*
- The accordion order list is **mocked locally** as `MOCK_ORDERS`:
  ```js
  const MOCK_ORDERS = [
    { name: "Summit_Cruiser_45_2026_productiotion", risk: "Very high risk" },
    { name: "Summit Voyager 45_45_2026_productiotion_26_jan_20...", risk: "low risk" },
    { name: "Summit Voyager 45_45_2026_productiotion", risk: "High risk" },
  ];
  ```
- Render up to 3 mock orders in the accordion table.
- Overflow link: `+{totalOrders - visibleOrders.length} more orders →` consoles `{ from_recruiter, type, order_ids }` on click. `totalOrders` comes from `recommendation.num_orders` (from API), `order_ids` from `recommendation.order_ids` (from API).
- **When BE provides per-order details**, swap `MOCK_ORDERS` for actual order data from a new endpoint (or extend the existing reallocation API to include `order_details`). Render real order names + risk labels.

**Empty state:** preserved — check-circle icon + "No reallocation recommendations".

**Internal scroll preserved** — `WidgetContainer` is `height: 100%` (filled by parent's `fixedHeight={700}`) with `RecommendationsContainer` `overflow-y: auto`.

### 3.5 Order Performance Breakdown V3 (Manager view only)

**Files:** `views/ManagerView/components/OrderPerformanceBreakdownWidget/{index.jsx, styles.js}` (rewrote in place).
**Identifier:** unchanged — `predictive_analytics_manager_order_breakdowns`.

> ⚠️ **SUPERSEDED 2026-06-08 — see `PREDICTIVE_ANALYTICS_V3_CONTEXT.md` §10.4 #7/#13/#14.** The widget now sends BOTH
> `breakdownBy` (client/jobCategory/costCenter) AND `breakdownValueParam` (risk/timeToFill/fillProbability) to the BE, and
> the BE returns rows **bucketed by `breakdown_label`** (multiple rows per `breakdown_value`) for ALL THREE metrics. The
> `buildBuckets(row)` mock + the 2-segment `RISK_HIGH/RISK_OTHER` risk path are GONE. Current behavior below.

**Layout:**
- Title: "Order performance breakdown"; Subtitle: "A detailed overview of orders under risk".
- Search box (placeholder per dimension: "Search clients" / "Search order categories" / "Search cost centers") + Dimension
  dropdown + Metric dropdown (**Risk / Time to Fill / Fill Probability** — all three drive the BE via `breakdownValueParam`).
- "Order analytics →" top-right link (real redirect via `buildOrdersTabUrl`).
- Body: Highcharts horizontal stacked-percent bar — **one bar per `breakdown_value`, segmented by `breakdown_label` bucket**
  (job_count-weighted), for every metric. Same shape as the TA-Lead Job/Region health distribution.

**Dimensions:** Order Category (display; key `category`→BE `jobCategory`) / Client / Cost Center.
**Metric → buckets** (`BUCKET_ORDER_BY_METRIC`, best→worst, colored light→dark from `LEGEND_COLORS`):
- risk → Very low / Low / Medium / High / Very high risk
- ttf → 1 Week / 2 Weeks / 1 Month / 2 Months / More than 2 Months
- fillProbability → Extremely / Highly / Possible / Slightly possible / Doubtful

**Metric + dimension selection is DERIVED FROM `filters`** (`orderBreakdownMetric`/`orderBreakdownDimension`, exposed by the
apiBuilder's `buildFilterProps`), NOT local `useState` — because ManagerView swaps the widget for a loader during refetch
(unmount), so local state would reset to Risk (§10.4 #14).

**Tooltip:** `{breakdown_value}` / `▣ {bucket} Orders {count}({pct}%)` — white bg, SF font, 12px.
**Footer legend:** one labeled swatch per bucket present (best→worst).
**Click on segment:** real redirect — `buildOrdersTabUrlFromBreakdownSegment` (seeds the dimension as the TOP-bar
client/costCenter chip + `riskLabel` for the risk metric only).

### 3.6 Hiring Funnel V3 (Manager view, applicable to Recruiter view too)

**Files:** `widgets/PredictiveAnalytics/overview/HiringFunnelWrapper/{index.jsx, styles.js}` (modified in place).
**Identifier (Manager):** unchanged — `predictive_analytics_manager_hiring_funnel`.
**Identifier (Recruiter):** `predictive_analytics_recruiter_hiring_funnel` (would need same treatment if applied — currently still vertical).

**Layout:** Header (existing dropdowns + "Show missed events" checkbox) + new subtitle + horizontal areaspline body + new bottom legend.

**Body change:** swapped vertical `<HiringFunnelWidget>` for horizontal areaspline pattern from `OrderFunnelAnalysis` (DetailedInsights). Reuses `constructStats` and `constructChart` from `widgets/PredictiveAnalytics/detailedInsights/OrderFunnelAnalysis/helpers.jsx`.

**Adapter config (inside HiringFunnelWrapper):**
```js
const horizontalFunnelConfig = {
  labelKey: config?.titleKey || "Funnel Stage",
  valueKey: config?.statKey || "Original Values",
  dropKey: config?.dropKey || "Original Drop From Prev State",
  totalValueKey: showBackfill ? config?.backfillStatKey || "Total Values" : null,
};
```

**Subtitle:** "The funnel shows the cumulative performance at each stage for the full lifecycle of your orders."

**Top-right link:** "Workforce planner →" added beside the existing checkbox.

**Stats row** above chart: stage name + value + red drop arrow (when drop > 0). Each stat has a vertical divider.

**Chart:** 280px tall (`ChartContainer height: 280px` matching Highcharts `chart.height: 280`).

**Bottom legend row:** ▣ Original (`#525DC2`) and ▣ Missed events (`#D9D9D9`, only when `showBackfill` is on).

**Height in ManagerView grid:** `fixedHeight: null`, `noMinHeight: true` — sizes to content (drops the 700px lock that was clipping the new horizontal layout).

### 3.7 Recruiter Capacity By V3 (TA Lead view only)

**Files:** `widgets/PredictiveAnalytics/overview/RecruiterCapacity/{index.jsx, styles.js}` (modified in place).
**Identifier:** unchanged.

**Header CTA added:** "Recruiter analytics →" link (lucide `<ArrowRight>`, `#303F9F`) inside `<HeaderRight>` block. Click → `console.log("redirect to analytics page", { source: "recruiter-capacity" })`.

**External-link column added:** new `<ActionsColumn>` after the Bandwidth column. Each row renders a square `<ExternalLinkButton>` (lucide `<ExternalLink>` `#303F9F`, `bg #F4F5FB`), wrapped in the shared `LightTooltip` titled **"Order analytics"** (top, arrow) (2026-06-05).

**Row alignment fix (critical):** `<ActionsCell>` and `<ActionsHeader>` use exact `height: 48px` (NOT `min-height`) with `box-sizing: border-box` so the 28px button + padding doesn't push cells to 52px and accumulate misalignment row-by-row.

```js
export const ActionsCell = styled.div`
  align-self: stretch;
  height: 48px;
  box-sizing: border-box;
  padding: 0 12px;
  background: white;
  border-bottom: 1px #e2e8f0 solid;
  display: flex;
  align-items: center;
  justify-content: center;
`;
```

**Click on external-link** → `console.log("redirect to analytics page", { source: "recruiter-capacity-row", groupBy, row })`.

### 3.8 Order Health Distribution + Region Health Distribution V3 (TA Lead view)

**Files:**
- `widgets/PredictiveAnalytics/overview/JobHealthDistribution/{index.jsx, styles.js, helpers.jsx}`
- `widgets/PredictiveAnalytics/overview/RegionHealthDistribution/{index.jsx, styles.js, helpers.jsx}`

**Identifiers:** unchanged.

**Color palette (indigo, replaces orange/yellow/green):**
```js
const COLORS = ["#5C6BC0", "#7986CB", "#9FA8DA", "#C5CAE9", "#E8EAF6"];
// Mapping: [...COLORS].reverse()[indexOf(label)] — Very Low Risk = lightest #E8EAF6, Very High Risk = darkest #5C6BC0.
```

**Legend gradient updated** to the indigo palette with darker text (`#1a202c`, font-weight 500).

**CTAs added:**
- JobHealthDistribution: "Order analytics →" right-aligned via new `<HeaderRight>` block.
- RegionHealthDistribution: "Region analytics →" same pattern.
- Both → `console.log("redirect to analytics page", { source: ... })`.

### 3.9 Row Pairing & Heights — ManagerView/index.jsx

```js
const isHiringFunnel = widget.widgetId?.includes("hiring_funnel");
const isRedeploymentRadar = widget.widgetId?.includes("redeployment_radar");
const isReallocation = widget.widgetId?.includes("reallocation_recommendations");
const isQuickInsights = widget.widgetId?.includes("quick_insights");
// Reallocations + Redeployment radar share a row — match heights at 700px.
const fixedHeight = isRedeploymentRadar || isReallocation ? 700 : null;
// Hiring funnel + Quick insights size to content.
const noMinHeight = isQuickInsights || isHiringFunnel;
```

**Reallocations widget's internal `WidgetContainer`** is `height: 100%` so it fills the parent's 700px.

---

## 4. Files Touched (All Persona Views)

### New files

**Manager view:**
- `views/ManagerView/components/v3/shared/styles.js`
- `views/ManagerView/components/v3/shared/InfoTooltip.jsx`
- `views/ManagerView/components/v3/shared/ChangeIndicator.jsx`
- `views/ManagerView/components/v3/V3FirstRow/{index.jsx, styles.js}`
- `views/ManagerView/components/v3/OrdersOverviewV3/{index.jsx, styles.js}`
- `views/ManagerView/components/v3/PerformanceOverviewV3/{index.jsx, styles.js}`
- `views/ManagerView/components/v3/TimeProbabilityV3/{index.jsx, styles.js}`
- `views/ManagerView/components/v3/RecruiterBandwidthV3/{index.jsx, styles.js}`
- `apiBuilders/ManagerBuilders/ManagerOrdersOverviewV3.js`

**TA Lead view:**
- `views/TALeadView/components/V3FirstRow/index.jsx`

**Recruiter view:**
- `views/RecruiterView/components/v3/V3FirstRow/index.jsx`
- `views/RecruiterView/components/v3/RecruiterOverviewCardV3/{index.jsx, styles.js}`
- `views/RecruiterView/components/v3/PrimaryOrdersOverviewV3/{index.jsx, styles.js}`

### Modified files

**Manager view:**
- `views/ManagerView/index.jsx` — V3 first row extraction, row repositioning (Manager Insights → Reallocations+Radar → Order Breakdown → Hiring Funnel), fixedHeight/noMinHeight rules, legacy widget exclusion.
- `views/ManagerView/components/RecommendedReallocationWidget/{index.jsx, styles.js}` — full UI rewrite (same identifier).
- `views/ManagerView/components/OrderPerformanceBreakdownWidget/{index.jsx, styles.js}` — full UI rewrite (same identifier).
- `apiBuilders/ManagerBuilders/ManagerOverview.js` — Component swapped to `PerformanceOverviewV3`.
- `apiBuilders/ManagerBuilders/ManagerRecruitersPerformance.js` — Component swapped to `RecruiterBandwidthV3`, `pageNumber`/`pageSize` added.
- `apiBuilders/ManagerBuilders/ManagerOrdersOverviewV3.js` — `recruiterId` added to ADDITIONAL_FILTERS (for Recruiter view reuse).

**TA Lead view:**
- `apiBuilders/Overview.js` — Component swapped from `StatListWidget` to `PerformanceOverviewV3`.
- `views/TALeadView/index.jsx` — `<TALeadV3FirstRow>` added at top, ID-based widget lookups (replaced positional indexing), `isV3FirstRowWidget` filter for RightColumn rendering.
- `widgets/PredictiveAnalytics/overview/RecruiterCapacity/{index.jsx, styles.js}` — added "Recruiter analytics →" CTA + per-row external-link column with exact 48px row height.
- `widgets/PredictiveAnalytics/overview/JobHealthDistribution/{index.jsx, styles.js, helpers.jsx}` — indigo palette + "Order analytics →" CTA.
- `widgets/PredictiveAnalytics/overview/RegionHealthDistribution/{index.jsx, styles.js, helpers.jsx}` — indigo palette + "Region analytics →" CTA.
- `widgets/PredictiveAnalytics/overview/HiringFunnelWrapper/{index.jsx, styles.js}` — horizontal funnel + Workforce planner link + subtitle + legend (used by Manager + Recruiter via shared wrapper).

**Recruiter view:**
- `views/RecruiterView/index.jsx` — `<RecruiterV3FirstRow>` + Primary Orders Overview row at top, V3-owned + replaced-legacy widget exclusion from grid.
- `apiBuilders/RecruiterBuilder/RecruiterOverview.js` — Component swapped to `RecruiterOverviewCardV3`.
- `apiBuilders/RecruiterBuilder/RecruiterClientCategory.js` — Component swapped to `PrimaryOrdersOverviewV3`.

**Cross-cutting:**
- `apiBuilders/index.js` — re-exports `MANAGER_ORDERS_OVERVIEW_V3_CONFIG_MAP`.
- `pages/Overview/helpers.js` — registers `MANAGER_ORDERS_OVERVIEW_V3_CONFIG_MAP` in `WIDGETS_CONFIG_MAP`.
- `pages/Overview/index.jsx` — `TA_LEAD_EXCLUDED_PREFIXES` filter (only `predictive_analytics_manager_overview` excluded — `orders_overview` allowed for TA Lead).

### Untouched (deliberately)

- All shared chart helpers (`OrderFunnelAnalysis/helpers.jsx`, `TimeProbabilityWidget/trendHelpers.jsx`, `analytics/HiringFunnel/helpers.jsx`).
- Old vertical hiring funnel (`analytics/HiringFunnel`) — still used by Analytics tab.
- Old `OrdersOverviewWidget` / `RecruiterOverviewWidget` / `PerformanceOverviewWidget` (Manager) / `RecruiterBandwidthWidget` (Manager) / `RecruiterOverviewWidget` (Recruiter) / `PerformanceOverviewWidget` (Recruiter) / `OrdersOverviewWidget` (Recruiter pie chart) / `ClientCategoryWidget` (Recruiter old layout) — orphaned but kept as dead files in case referenced elsewhere.
- All shared API builders (notably `TimeProbability.js`).

---

## 5. Mock Data Reference (Awaiting BE Integration)

These are the only places where v3 components use synthesized/local data instead of API responses. **All must be removed when BE provides the real data.**

### 5.1 Recommended Reallocations — Accordion order list

**File:** `views/ManagerView/components/RecommendedReallocationWidget/index.jsx`
**Variable:** `MOCK_ORDERS`
```js
const MOCK_ORDERS = [
  { name: "Summit_Cruiser_45_2026_productiotion", risk: "Very high risk" },
  { name: "Summit Voyager 45_45_2026_productiotion_26_jan_20...", risk: "low risk" },
  { name: "Summit Voyager 45_45_2026_productiotion", risk: "High risk" },
];
```
**Replace with:** real per-order details from BE. The current API (`predictive_analytics_manager_reallocation_recommendations`) returns `recommendation.order_ids[]` — BE either needs to extend this response with order details, or expose a new endpoint to fetch order details by IDs.
**Render logic:** show top 3 from the real list; "+N more orders →" link computes from `recommendation.num_orders - 3`.

### 5.2 Order Performance Breakdown — Per-bucket risk counts ✅ RESOLVED (2026-06-08)

> **No longer a mock.** The BE now returns real per-`breakdown_label` buckets (multiple rows per `breakdown_value`) for all
> three metrics, and the widget renders them directly (group-by-value, sum `job_count` per bucket). `buildBuckets(row)` was
> DELETED. See `PREDICTIVE_ANALYTICS_V3_CONTEXT.md` §10.4 #13. The historical mock is kept below for reference only.

**File:** `views/ManagerView/components/OrderPerformanceBreakdownWidget/index.jsx`
**Function:** `buildBuckets(row)` — REMOVED
```js
const buildBuckets = (row) => {
  const total = row.job_count || 0;
  const highPct = row.high_risk_pct || 0;
  const highCount = Math.round(total * highPct);
  const remaining = Math.max(0, total - highCount);
  return {
    "Very low risk": Math.round(remaining * 0.4),
    "Low risk": Math.round(remaining * 0.3),
    "Medium risk": Math.max(0, remaining - 40% - 30%),
    "High risk": Math.round(highCount * 0.4),
    "Very high risk": highCount - 40%,
  };
};
```
**Replace with:** direct field reads when BE adds per-bucket count fields (e.g. `very_low_risk_count`, `low_risk_count`, `medium_risk_count`, `high_risk_count`, `very_high_risk_count`) to the `predictive_analytics_manager_order_breakdowns` response. The chart code itself doesn't change — just swap the bucket-fill logic.

### 5.3 Primary Orders Overview — Order counts in suffix

**File:** `views/RecruiterView/components/v3/PrimaryOrdersOverviewV3/index.jsx`
**Logic:** the `(N orders)` suffix renders **only when** the API includes `Primary Client Orders` / `Primary Job Category Orders` (or the `_Order Count` variants). Currently the API does **not** include these fields, so the suffix is hidden.
**Replace with:** when BE adds these fields, the existing conditional rendering will automatically pick them up — no code change needed.

### 5.4 Recruiter Bandwidth & Performance — Total count for pagination

**File:** `views/ManagerView/components/v3/RecruiterBandwidthV3/index.jsx`
**Logic:**
```js
const totalFromApi = recruiters[0]?.total_count ?? recruiters[0]?.["Total Count"] ?? null;
const total = typeof totalFromApi === "number" ? totalFromApi : recruiters.length;
```
**Currently:** BE doesn't return a `total_count` field, so the "1-10 of N" footer falls back to the rendered page's length (always shows current page count, not the true total). Pagination next/prev still work because `canNext = recruiters.length === pageSize` (full page = more available).
**Replace with:** when BE adds `total_count` to the response, the conditional automatically picks it up.

### 5.5 Sort state in Recruiter Bandwidth & Performance

**File:** `views/ManagerView/components/v3/RecruiterBandwidthV3/index.jsx`
**State:** `[sortKey, setSortKey]` and `[sortDir, setSortDir]`
**Currently:** sort UI works (icon flips, header click toggles direction), but the state is **local-only**. Not wired to API.
**Replace with:** when BE supports server-side sort, add `sortBy` / `sortOrder` to `localFilters` via `onFilterChange`, mirror the pagination pattern in `ManagerRecruitersPerformance.js`'s `ADDITIONAL_FILTERS`.

### 5.6 Tooltip body text placeholders (Recruiter Overview + Primary Orders Overview)

**Files:**
- `views/RecruiterView/components/v3/RecruiterOverviewCardV3/index.jsx` — `TooltipBody` constant
- `views/RecruiterView/components/v3/PrimaryOrdersOverviewV3/index.jsx` — `PRIMARY_CLIENT_TOOLTIP` and `PRIMARY_CATEGORY_TOOLTIP` constants

All currently use the same placeholder text:
> "The total number of job openings that are currently open and active for the recruiter during the selected time period"

**User confirmed this is the placeholder text "as given right now"** — replace with real product copy when finalized.

### 5.7 Console-log redirects (all CTAs)

Every chevron, "→" link, segment click, and accordion overflow link currently uses `console.log("redirect to analytics page", { ... })` instead of real router navigation.

**CTAs to wire up when target routes are available:**
- Orders Overview chevron + segment clicks (Manager / TA Lead / Recruiter)
- Performance Overview chevron (Manager / TA Lead)
- Time & Probability chevron (Manager / TA Lead / Recruiter)
- Recruiter Overview chevron (Recruiter)
- Recruiter Bandwidth & Performance: "Recruiter analytics →" + per-row Insights/External-link/Repeat buttons (Manager)
- Recommended Reallocations: "Workforce planner →" + accordion overflow "+N more orders →" (Manager)
- Order Performance Breakdown: "Order analytics →" + segment clicks (Manager)
- Hiring Funnel: "Workforce planner →" (Manager)
- Recruiter Capacity By: "Recruiter analytics →" + per-row external-link (TA Lead)
- Order Health Distribution: "Order analytics →" (TA Lead)
- Region Health Distribution: "Region analytics →" (TA Lead)
- Primary Orders Overview: client value + category value + "Benchmark analytics →" (Recruiter)

---

## 6. Reusability Checklist for Other Tabs (Analytics, Insights & Recommendations)

When applying this v3 pattern to other tabs:

1. **Shared primitives location** — `v3/shared/` lives inside `ManagerView/components/`. When other tabs need them, promote to a higher-level dir:
   ```
   src/pages/PredictiveAnalytics/_v3Shared/
     CardContainerBar.js
     CardHeaderBar.js
     CardBody.js
     SectionDivider.js
     InfoTooltip.jsx
     ChangeIndicator.jsx
     ColoredIconWrapper.jsx
   ```
   Then update import paths across all v3 files.

2. **Bandwidth/Risk/Status chip color palettes** — single source of truth is `BandwidthChip` from `pages/InsightsRecommendations/styles.js`. Mirror the palette in any new chip:
   ```js
   Overloaded: bg #FFEBEE, fg #D32F2F
   Stretched: bg #FFF3E0, fg #F57C00
   Optimal: bg #D1FAE5, fg #388E3C
   Underutilized: bg #EFF3F8, fg #718096
   ```

3. **Indigo gradient color palette** for any new stacked-bar chart:
   ```js
   ["#E8EAF6", "#C5CAE9", "#9FA8DA", "#7986CB", "#5C6BC0"]  // light → dark
   ```

4. **Defensive cross-view filter** — for any new persona-specific widgetId, add to the appropriate `*_EXCLUDED_PREFIXES` list in the parent fetcher.

5. **Shared API builders** — never modify them with persona-specific filter keys unless the widget itself is shared (then the conditional inclusion pattern applies).

6. **Heights** — apply per-widget `fixedHeight`/`noMinHeight` rules in the persona view's `index.jsx`. Sibling widgets in the same row need matching heights.

7. **Action buttons / icon buttons** consistent styling:
   - External-link / Repeat / etc. buttons → `28×28px`, `bg #F4F5FB`, no border, lucide icon `#303F9F`
   - "Recruiter analytics →" / "Order analytics →" / etc. links → `color: #303f9f`, `font-size: 13px`, `font-weight: 600`, `gap: 4px`, lucide `<ArrowRight size={14}>`
   - Tooltips on action buttons → white bg with arrow, `#e2e8f0` border, soft shadow, body color `#1a202c`

8. **Underline-dotted info tooltips** → use shared `InfoTooltip` (white bg, San Francisco font, title + body + optional blue-link footer). Label style: `text-decoration: underline dotted #cbd5e0; text-underline-offset: 4px; cursor: help;`.

9. **Magic AI Icon** — for any "AI insight" CTA, use `MagicAiIcon` from `pages/PredictiveAnalytics/components/MagicAiIcon` with the `linear-gradient(115.64deg, #1976D2 -35.94%, #283593 30.57%, #EC407A 168.42%)` for surrounding text via `background-clip: text`.

---

## 7. Outstanding / Known Gaps

- **Sort headers in Recruiter Bandwidth V3** — ✅ RESOLVED: server-side sort wired to BE `sortBy`/`sortOrder`
  (camelCase enums); red Risky-Orders color removed; reallocation tooltip → "Reallocate to {n} other recruiters".
  See `PREDICTIVE_ANALYTICS_V3_CONTEXT.md` §10.4.
- **All console-log redirects** — ✅ mostly RESOLVED: Overview CTAs now navigate via `build*Url` helpers (OrdersOverviewV3
  segment carries the Hiring/Sourcing chip as `orderPurpose`; RecruiterBandwidthV3 "Open recruiter" → Orders sub-tab;
  RecruiterCapacity/PrimaryClient → Orders with the relevant filter). AllOrdersAndPriorityActions My-Order card now shows
  an "Order Purpose" chip after Risk Level. Order Performance Breakdown sends `breakdownBy`+`breakdownValueParam` to BE.
  See `PREDICTIVE_ANALYTICS_V3_CONTEXT.md` §10.4 / §11.
- **TA Lead Right Column height** — TopClientsHealth widget caps at `maxHeight: 1100px` and may end short of LeftColumn's bottom (Recruiter Capacity + Insights + HealthTabsCard stack). User flagged this; deferred for a separate look.
- **`predictive_analytics_manager_recruiters_performance_table`** — only the `..._table` variant matches our config-map key. The duplicate `..._v2_pre_prod` and base `..._pre_prod` variants in BE response are silently dropped (good — defensive).
- **Manager Insights widget** — kept as-is, no v3 design provided yet. May get a refresh in a future iteration.
- **Redeployment Radar widget** — kept as-is, no v3 design provided yet.

---

## 8. Decisions Locked During the Build (Do Not Re-Litigate)

- BE widget IDs are used **verbatim** — no FE suffix manipulation.
- Same widgetId across multiple dashboard arrays = BE config bug; FE adds defensive filters but doesn't try to "fix" it.
- Shared API builders are never modified for persona-specific filters **unless the widget is shared across views** (then the conditional inclusion pattern handles it — see §2.3).
- Performance Overview reads `*_latest` / `*_last_month` keys (with fallback to TA Lead's uppercase keys).
- Insights chip text uses `background-clip: text` for gradient — not solid indigo.
- Bandwidth chip / Risk / Status chip color palette mirrors `BandwidthChip` from `InsightsRecommendations/styles.js`.
- Action button tooltips are white bg with arrow.
- Empty states reuse `EmptyStateWithSVG` from `pages/PredictiveAnalytics/components/`.
- Mock data is acknowledged in §5 — never introduce *new* mocks without recording them there.
- Console-log CTAs are placeholders — never ship to production without confirming routes.

---

## 9. Skill / Slash Command Reference

To start a v3.0 work session, use the `/getPredicitveAnalyticsContext` slash command (loads the v3 context doc + this file + module CLAUDE.md + UNIEXP-4389 spec).

Memory entry: `project_pa_v3_context_bootstrap` in `~/.claude/projects/.../memory/MEMORY.md`.

---

End of Overview Tab v3.0 widget revamp context. Ready to apply the same patterns to the **Analytics tab** next.
