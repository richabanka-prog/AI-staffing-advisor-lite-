# UNIEXP-4389 — Move PA tabs from page header into the sidebar

## Goal

When the user clicks "AI Staffing Advisor" (Predictive Analytics) in the side navigation panel, the sidebar should swap from the regular product nav (Overview + product sections + SMP CTA) to a focused list of **only** the PA tabs:

- Overview
- Analytics
- Insights and recommendations

The inline `<TabsContainer>` tab strip currently rendered at the top of the PA page must be **removed** — sidebar owns the tab navigation now. Other products (CRM, Career Sites, Reports, etc.) and the SMP CTA must be **hidden** from the sidebar while the user is on `/predictive-analytics/*`.

A "UA Dashboard" CTA must be pinned at the bottom of the PA sidebar so users can easily navigate back to `/`.

---

## Files originally touched (3 files, 1 commit)

1. `fe-unified-analytics/src/components/common/Sidebar/index.jsx` — modified
2. `fe-unified-analytics/src/pages/PredictiveAnalytics/components/SidePAOption.jsx` — **new file**
3. `fe-unified-analytics/src/pages/PredictiveAnalytics/index.jsx` — modified

---

## Change 1 — `src/components/common/Sidebar/index.jsx`

Add a route check and render a new sidebar component on PA route.

**Imports** — add at top with other component imports:
```jsx
import SidePAOption from "../../../pages/PredictiveAnalytics/components/SidePAOption";
```

**Inside the Sidebar component**, near the existing `isSalesMediaPlannerRoute` line:
```jsx
const isSalesMediaPlannerRoute = location.pathname.includes("/media-planner");
const isPredictiveAnalyticsRoute = location.pathname.includes("/predictive-analytics");
```

**In the JSX**, gate the existing nav blocks so they hide on PA route, and render `<SidePAOption>` instead.

The four conditional blocks to update (find them inside `<ContentContainer>`):

- Overview block: change `{!isSalesMediaPlannerRoute && shouldShowOverview && (` → `{!isSalesMediaPlannerRoute && !isPredictiveAnalyticsRoute && shouldShowOverview && (`
- Sections map: change `{!isSalesMediaPlannerRoute && sections?.map(...)}` → add `&& !isPredictiveAnalyticsRoute`
- After the SMP option line, insert a new line: `{isPredictiveAnalyticsRoute && <SidePAOption isExpanded={shouldSidebarExpand} />}`
- SMP CTA: change `{!isSalesMediaPlannerRoute && isSMPViewUser ? (` → `{!isSalesMediaPlannerRoute && !isPredictiveAnalyticsRoute && isSMPViewUser ? (`

**Decision (user-confirmed):** Even when client doesn't have PA access, keep this simple — render `<SidePAOption>` whenever on the PA route. Gating by access happens inside the page itself (release already shows `<Upgrade>` page in body when `!hasPredictiveAnalyticsEnabled`). Sidebar just mirrors the route.

---

## Change 2 — `src/pages/PredictiveAnalytics/components/SidePAOption.jsx` (new file)

A presentational sidebar component that renders 3 tab options + a pinned UA Dashboard CTA at the bottom. Uses the same `Option` component the regular sidebar uses.

```jsx
import React from "react";
import { useNavigate, useLocation, useSearchParams } from "react-router-dom";
import Option from "../../../components/common/Sidebar/Section/Option";
import { Box } from "@mui/material";
import {
  PREDICTIVE_ANALYTICS_ROUTE,
  PREDICTIVE_ANALYTICS_OVERVIEW_ROUTE_IDENTIFIER,
  PREDICTIVE_ANALYTICS_ANALYTICS_ROUTE_IDENTIFIER,
  PREDICTIVE_ANALYTICS_INSIGHTS_RECOMMENDATIONS_ROUTE_IDENTIFIER,
} from "../../../constants/AppRoutes";

const SIDEBAR_TABS = [
  {
    text: "Overview",
    route: `${PREDICTIVE_ANALYTICS_ROUTE}/${PREDICTIVE_ANALYTICS_OVERVIEW_ROUTE_IDENTIFIER}`,
    icon: "overview",
    hoverIcon: "overview-active",
  },
  {
    text: "Analytics",
    route: `${PREDICTIVE_ANALYTICS_ROUTE}/${PREDICTIVE_ANALYTICS_ANALYTICS_ROUTE_IDENTIFIER}`,
    icon: "predictive-analytics",
    hoverIcon: "predictive-analytics-active",
  },
  {
    text: "Insights",
    route: `${PREDICTIVE_ANALYTICS_ROUTE}/${PREDICTIVE_ANALYTICS_INSIGHTS_RECOMMENDATIONS_ROUTE_IDENTIFIER}`,
    icon: "market-insights",
    hoverIcon: "market-insights-active",
  },
];

const SidePAOption = ({ isExpanded }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const [searchParams] = useSearchParams();

  const handleOptionClick = (route) => {
    const params = Object.fromEntries([...searchParams]);
    // Clear insights-only params when navigating away from insights tab
    if (!route.includes("insights-recommendations")) {
      delete params.focus_area;
      delete params.tag;
    }
    const urlSearchParams = "?" + new URLSearchParams(params).toString();
    navigate({
      pathname: route,
      search: urlSearchParams,
    });
  };

  return (
    <Box
      className="sidePAOptionContainer"
      sx={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        height: "100%",
        zIndex: 1000,
        "& p": {
          fontFamily: "San Francisco !important",
          fontWeight: "500 !important",
          lineHeight: "1.42 !important",
          fontSize: "14px !important",
        },
      }}
    >
      <Box
        className="sidePAOptionContainerInner"
        sx={{ display: "flex", flexDirection: "column", gap: 1.5 }}
      >
        {SIDEBAR_TABS.map((tab) => (
          <Option
            key={tab.text}
            icon={tab.icon}
            hoverIcon={tab.hoverIcon}
            text={tab.text}
            active={location.pathname.includes(tab.route)}
            isExpanded={isExpanded}
            onClick={() => handleOptionClick(tab.route)}
          />
        ))}
      </Box>
      <Box
        sx={{
          border: "1px solid #E2E8F0",
          borderRadius: "8px",
          "& img": {
            height: "20px",
            width: "24px",
          },
        }}
      >
        <Option
          icon="ua"
          hoverIcon="programmatic-active"
          text="UA Dashboard"
          isExpanded={isExpanded}
          onClick={() => handleOptionClick("/")}
        />
      </Box>
    </Box>
  );
};

export default SidePAOption;
```

**Notes on icon names** (`overview`, `overview-active`, `predictive-analytics`, `predictive-analytics-active`, `market-insights`, `market-insights-active`, `ua`, `programmatic-active`) — these are existing icon identifiers that the shared `Option` component knows how to resolve. No new icons need to be added.

**The query-param clearing logic** (`focus_area` / `tag`) mirrors the original in-page TabsContainer's behaviour — when the user leaves the Insights tab, those URL params shouldn't leak.

---

## Change 3 — `src/pages/PredictiveAnalytics/index.jsx` — remove the inline tab strip

The page currently renders the tab strip via:

```jsx
{hasPredictiveAnalyticsEnabled && (
  <TabsContainer>
    <TabsWrapper>
      {visibleTabs.map((tab, index) => (<Tab ... />))}
    </TabsWrapper>
    <SettingPersonaWrapper>
      {hasPredictiveAnalyticsEnabled && showPersonaSelectionDropdown && (
        <PersonaSelectionDropdown ... />
      )}
      {!!permissions.includes(PERMISSIONS.PREDICTIVE_ANALYTICS_SETTINGS) && (
        <Tab isActive={isSettings} ...>Settings</Tab>
      )}
    </SettingPersonaWrapper>
  </TabsContainer>
)}
```

**This entire `<TabsContainer>...</TabsContainer>` block must be deleted.**

But the inner pieces — `<PersonaSelectionDropdown>` and the Settings `<Tab>` — must survive somewhere, because they belong with the page (not the sidebar). Lift them out as a standalone `<SettingPersonaWrapper>` block placed **immediately after** the deleted TabsContainer position, still gated by `hasPredictiveAnalyticsEnabled`:

```jsx
{hasPredictiveAnalyticsEnabled && (
  <SettingPersonaWrapper>
    {showPersonaSelectionDropdown && (
      <PersonaSelectionDropdown
        recruiters={recruiters}
        managers={managers}
        onSelect={handlePersonaSelect}
        selectedPersonaType={selectedPersonaType}
        selectedPersona={selectedPersona}
      />
    )}
    {!!permissions.includes(PERMISSIONS.PREDICTIVE_ANALYTICS_SETTINGS) && (
      <Tab
        isActive={isSettings}
        onClick={() => {
          const params = Object.fromEntries([...searchParams]);
          delete params.focus_area;
          delete params.tag;
          const urlSearchParams = "?" + new URLSearchParams(params).toString();
          navigate({
            pathname: PREDICTIVE_ANALYTICS_SETTINGS_ROUTE_IDENTIFIER,
            search: urlSearchParams,
          });
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
          <Icon name="settings-filled" height={16} width={16} />
          Settings
        </div>
      </Tab>
    )}
  </SettingPersonaWrapper>
)}
```

**Imports** — drop `TabsContainer` and `TabsWrapper` from the `./styles` destructure. Keep `PredictiveAnalyticsContainer`, `Tab`, `Body`, `SettingPersonaWrapper`, `ModelAccuracyBadge`.

The `TABS` / `visibleTabs` / `DEMO_TABS` imports become unused in `index.jsx` after the deletion. **Remove them** if no other code in `index.jsx` references them. (Safe check: grep for `TABS` / `visibleTabs` after edit; if `activeTab` setter still uses TABS to find the active tab from URL, leave that import in place.)

**Do NOT touch any of the following — they are release behaviour and must remain intact:**

- `hasPredictiveAnalyticsEnabled` memo (line ~287) and all its consumers.
- The `<Subheader>` row with persona badge + last-updated date (renders above the deleted TabsContainer).
- `isDemoClient` memo + `<ModelAccuracyBadge>` (Trust Score pill) + `<ModelTrust>` popup.
- The `<Body>` block: both the `{hasPredictiveAnalyticsEnabled && <Routes>...}` branch and the `{!hasPredictiveAnalyticsEnabled && hierarchy !== null && <Upgrade .../>}` branch.
- All `<Route>` entries inside `<Routes>`, including the demo-client-only ones (Programmatic Intelligence, Demand Forecasting, Scenario Planner).
- The trailing `<Routes>` with the Settings route + `<ModelTrust>` popup at the bottom.

---

## Layout decision (user-confirmed)

After removing TabsContainer, the lifted `<SettingPersonaWrapper>` floats as a separate row below the `<Subheader>` row. That's fine for now — `SettingPersonaWrapper` already has its own styling. If it visually looks off (e.g. the Settings tab shouldn't be a floating pill), we can later inline it into the Subheader flex row, but start with the simpler placement first.

---

## Demo tabs caveat

Release introduces 3 demo-client-only tabs via `DEMO_TABS` (Programmatic Intelligence, Demand Forecasting, Scenario Planner) shown when `globalFilters[CLIENT_ID] === DEMO_CLIENT_ID = "8ee2d026-5a01-4b28-b9c4-bdcedf306918"`.

**For this iteration: do not add demo tabs to the sidebar.** The demo client is a niche internal/preview client; the sidebar refactor ships with the 3 standard tabs only. Demo tabs lose their navigation entry point but the routes still resolve if entered via URL. A follow-up ticket can extend SidePAOption to read `globalFilters` and append DEMO_TABS for demo client.

If, during testing, the demo client truly needs sidebar entries: pass `clientId` (or just `isDemoClient`) into SidePAOption from the Sidebar (which can read `globalFilters` from `useGlobalFiltersStore`) and conditionally append demo entries to `SIDEBAR_TABS`.

---

## Verification

1. `npm run lint` and `npm run build` — must pass with no unused-import warnings.
2. Browser test as a PA-enabled client (e.g. Adecco / AMS / Kelly):
   - Land on `/predictive-analytics/overview`.
   - Sidebar shows: Overview, Analytics, Insights tabs + UA Dashboard CTA at bottom. Other product sections + SMP CTA are hidden.
   - Click each sidebar tab → URL updates, body switches to that route, active state highlights the right tab.
   - Click "UA Dashboard" → navigates to `/` and full product sidebar reappears.
   - On Insights tab with `?focus_area=…` or `?tag=…` in the URL, click Overview/Analytics → those params are cleared.
3. Browser test as a non-PA client:
   - Land on `/predictive-analytics/overview` directly (typed URL).
   - Body shows the `<Upgrade>` upsell page (release behaviour).
   - Sidebar shows the PA tabs (3 entries + UA Dashboard) — clicking them navigates between PA routes, but body keeps showing Upgrade. UA Dashboard CTA still works to leave PA.
4. Browser test as the demo client:
   - Demo tabs (Programmatic Intelligence / Demand Forecasting / Scenario Planner) **do not** appear in the sidebar (acknowledged limitation).
   - The 3 standard tabs work as above.
   - Trust Score badge + ModelTrust popup still work (release behaviour preserved).
5. Confirm release-only features still work: status filter, filter revamp, exhaustive issues filter, frozen table columns, Upgrade page rendering. None should regress (no overlapping file edits).

---

## Commit message

```
UNIEXP-4389: Move PA tab navigation from in-page strip to sidebar

When on /predictive-analytics, swap the sidebar to a focused list of
the PA tabs (Overview, Analytics, Insights) plus a UA Dashboard CTA.
Hide the regular product sections + SMP CTA. Remove the inline
TabsContainer at the top of the PA page; lift Settings tab + persona
dropdown into a standalone SettingPersonaWrapper that still floats
below the page Subheader.
```
