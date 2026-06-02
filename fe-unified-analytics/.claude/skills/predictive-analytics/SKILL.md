---
name: predictive-analytics
description: Skill for working on the Predictive Analytics (AI Staffing Advisor) module. Use this when making changes to any files under src/pages/PredictiveAnalytics, src/api/predictiveAnalytics.js, src/apihandlers/predictiveAnalytics.js, or src/widgets/PredictiveAnalytics.
---

# Predictive Analytics Development Skill

You are working on the **Predictive Analytics (AI Staffing Advisor)** module. Before making any changes, review the CLAUDE.md in this project's `.claude/` folder for full architectural context.

## Key Context to Always Keep in Mind

### Persona System
- 3 personas: `ta_lead`, `manager`, `recruiter`
- Overview & Insights tabs render different views per persona
- Analytics tab has a single view for all personas
- Persona is detected via permissions + email matching in `src/pages/PredictiveAnalytics/index.jsx`

### Navigation Patterns
- **Table row clicks** (Analytics tab + DetailedInsights ImpactedJobs table) redirect to `/insight-details/:insightId?view=recruiter` — always forcing recruiter view
- **Insight card clicks** (Insights tab) open DetailedInsights in the current persona's view
- **Focus area clicks** (Overview) navigate to Insights tab with `?focus_area=` or `?tag=` params
- `InsightDetailsWrapper` at `/insight-details/:insightId` handles the `?view=recruiter` override

### File Locations
- **Main page router:** `src/pages/PredictiveAnalytics/index.jsx`
- **Tab pages:** `src/pages/PredictiveAnalytics/pages/{Overview,Analytics,InsightsRecommendations,DetailedInsights,InsightDetailsWrapper}/`
- **Persona views:** `src/pages/PredictiveAnalytics/pages/Overview/views/{TALeadView,ManagerView,RecruiterView}/`
- **API hooks:** `src/api/predictiveAnalytics.js`
- **API handlers:** `src/apihandlers/predictiveAnalytics.js`
- **Widget components:** `src/widgets/PredictiveAnalytics/`
- **Route constants:** `src/constants/AppRoutes.js`
- **Constants (tags, colors):** `src/pages/PredictiveAnalytics/constants.js`

### Before Making Changes
1. Identify which persona(s) are affected
2. Check if the change impacts navigation flows (especially the table→recruiter redirect pattern)
3. Review the relevant apiBuilders for payload structure
4. Check if widget IDs or filter keys need updating
5. Consider whitelisted client logic if adding feature flags

### Common Patterns
- API payloads are built in `apiBuilders/` directories per widget
- Filters use `useGlobalFiltersStore()` for global and local state for tab-specific
- Widget data fetching uses `useFetchWidgetData()` / `useFetchWidgetsData()`
- Insight data model has both `ID` and `insight_id` fields — always handle both
- JSON fields in insights (`Order Ids`, `Why Happened`, `Recommendations`, etc.) need parsing

### InsightDetailsWrapper — Single Insight Fetch Pattern
- `InsightDetailsWrapper` fetches a single insight by passing `insightId` (from URL params) in the API payload filters
- The `insightId` key is registered in `ADDITIONAL_FILTERS` of the `InsightsAndRecommendations` apiBuilder, so it flows into both `buildPayload` and `buildQueryKey`
- This means each insight ID gets its own React Query cache key — navigating between different table rows always triggers a fresh API call
- The `?view=recruiter` query param overrides persona to recruiter view (used by Analytics table + ta_lead/manager ImpactedJobs table redirects)
- When modifying the insight fetch flow, always ensure `insightId` is preserved in the filters chain: `combinedFilters` → `buildInsightsWidgetPayload` → `buildPayload` → API request
- Row click handlers extract insight ID as: `row?.insight_id || row?.insightId || row?.ID` — always support all 3 field names
