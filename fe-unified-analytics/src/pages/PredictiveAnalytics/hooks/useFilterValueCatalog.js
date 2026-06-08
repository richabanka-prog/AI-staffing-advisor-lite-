import { useMemo } from "react";
import { useShallow } from "zustand/react/shallow";

import { useFetchWidgetsForDashboard } from "../../../api/common";
import { useFetchPredictiveAnalyticsSuggestionsV2 } from "../../../api/predictiveAnalytics";
import { useGlobalDataStore, useGlobalFiltersStore } from "../../../stores/global";
import {
  GLOBAL_FILTER_KEYS,
  PREDICTIVE_ANALYTICS_IDENTIFIERS,
} from "../../../constants/AppConstants";
import { getDashboardIdForProduct } from "../../../utils/helpers";

const CATALOG_PREFIX = "predictive_analytics_filter_value_catalog";

/**
 * Shared, PERSONA-SCOPED filter_value_catalog fetch.
 *
 * The catalog's values change per persona (Leadership sees the full set; Manager only their team;
 * Recruiter only their own), so the fetch must re-run whenever the persona changes — on ANY tab
 * (Overview / Analytics / Insights). React Query already keys
 * `useFetchPredictiveAnalyticsSuggestionsV2` on `{ payload, params }`, so encoding the persona id
 * into the payload gives us, for free:
 *   - a fresh fetch when the persona changes (different payload → cache miss), and
 *   - a shared cache entry across tab switches at the SAME persona (no refetch on plain tab nav).
 *
 * This is the single source of truth — every consumer (Analytics top bar, Orders "+ Add filters",
 * WFP recruiter dropdown, DetailedInsights issues, Overview persona views) should call THIS instead
 * of building its own catalog payload, so they all share one persona-scoped fetch per persona.
 *
 * Persona scoping (per the agreed contract):
 *   - ta_lead (Leadership): account/subAccount/client only (no persona id).
 *   - manager: + managerId = selectedPersona.id
 *   - recruiter: + recruiter = selectedPersona.email  (recruiter scope keyed on email)
 *
 * @param {object} args
 * @param {"ta_lead"|"manager"|"recruiter"} args.selectedPersonaType
 * @param {{id?: string, email?: string}} args.selectedPersona
 * @returns {{ filterCatalog: object, parseCatalogValues: (key:string)=>string[], filterCatalogWidgetId: string|undefined, isLoading: boolean }}
 */
export const useFilterValueCatalog = ({ selectedPersonaType, selectedPersona } = {}) => {
  const { dashboards } = useGlobalDataStore(
    useShallow((state) => ({ dashboards: state.dashboards }))
  );
  const { globalFilters } = useGlobalFiltersStore(
    useShallow((state) => ({ globalFilters: state.globalFilters }))
  );

  // The catalog widget can live in any of the persona dashboard arrays, so search all three.
  const {
    data: {
      data: { main: widgetList = [], managerDashboard = [], recruiterDashboard = [] } = {},
    } = {},
  } = useFetchWidgetsForDashboard({
    productId: PREDICTIVE_ANALYTICS_IDENTIFIERS.productKey,
    dashboardId: getDashboardIdForProduct({
      dashboards,
      filters: globalFilters,
      productId: PREDICTIVE_ANALYTICS_IDENTIFIERS.productKey,
    }),
  });

  const filterCatalogWidgetId = useMemo(
    () =>
      [...widgetList, ...managerDashboard, ...recruiterDashboard]?.find((w) =>
        w.widgetId?.startsWith(CATALOG_PREFIX)
      )?.widgetId,
    [widgetList, managerDashboard, recruiterDashboard]
  );

  const filterCatalogPayload = useMemo(() => {
    if (!filterCatalogWidgetId || !globalFilters?.[GLOBAL_FILTER_KEYS.CLIENT_ID]) return null;
    const filters = {
      [GLOBAL_FILTER_KEYS.ACCOUNT_ID]: globalFilters?.[GLOBAL_FILTER_KEYS.ACCOUNT_ID],
      [GLOBAL_FILTER_KEYS.SUB_ACCOUNT_ID]: globalFilters?.[GLOBAL_FILTER_KEYS.SUB_ACCOUNT_ID],
      [GLOBAL_FILTER_KEYS.CLIENT_ID]: globalFilters?.[GLOBAL_FILTER_KEYS.CLIENT_ID],
    };
    // Persona scope — drives the per-persona value set. Leadership sends neither.
    if (selectedPersonaType === "manager" && selectedPersona?.id) {
      filters[GLOBAL_FILTER_KEYS.MANAGER_ID] = selectedPersona.id;
    } else if (selectedPersonaType === "recruiter" && selectedPersona?.email) {
      filters[GLOBAL_FILTER_KEYS.RECRUITER] = selectedPersona.email;
    }
    return { filters };
  }, [filterCatalogWidgetId, globalFilters, selectedPersonaType, selectedPersona]);

  const {
    data: { data: filterCatalog = {} } = {},
    isFetching,
    isPending,
  } = useFetchPredictiveAnalyticsSuggestionsV2(filterCatalogPayload, {
    widgetId: filterCatalogWidgetId,
  });

  // Parse a "<X> Values" key (data[0], JSON-stringified array of strings) into a string[].
  const parseCatalogValues = (key) => {
    const raw = filterCatalog?.data?.[0]?.[key];
    if (!raw) return [];
    try {
      const arr = typeof raw === "string" ? JSON.parse(raw) : raw;
      return Array.isArray(arr) ? arr.filter(Boolean) : [];
    } catch {
      return [];
    }
  };

  return {
    filterCatalog,
    parseCatalogValues,
    filterCatalogWidgetId,
    isLoading: !!(isFetching || isPending),
  };
};

export default useFilterValueCatalog;
