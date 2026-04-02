import React, { useMemo } from "react";
import { useParams, useNavigate, useSearchParams } from "react-router-dom";
import { useShallow } from "zustand/react/shallow";

import DetailedInsights from "../DetailedInsights";
import Loader from "../../../../components/common/Loader";
import { useGlobalFiltersStore, useGlobalDataStore } from "../../../../stores/global";
import { PREDICTIVE_ANALYTICS_IDENTIFIERS } from "../../../../constants/AppConstants";
import { useFetchWidgetData, useFetchWidgetsForDashboard } from "../../../../api/common";
import { getDashboardIdForProduct } from "../../../../utils/helpers";
import { getInsightsWidget, buildInsightsWidgetPayload } from "../InsightsRecommendations/helpers";

/**
 * Wrapper component that fetches a single insight by ID from the API
 * and renders the DetailedInsights page.
 * Used when navigating directly to an insight detail via URL route.
 */
const InsightDetailsWrapper = ({ personaType, selectedPersona }) => {
  const { insightId } = useParams();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  // When navigated from Analytics table or TA Lead/Manager ImpactedJobsTable,
  // the URL contains ?view=recruiter to force the recruiter detailed view.
  const viewOverride = searchParams.get("view");
  const source = searchParams.get("source");
  const effectivePersonaType = viewOverride === "recruiter" ? "recruiter" : personaType;

  const { globalFilters } = useGlobalFiltersStore(
    useShallow((state) => ({
      globalFilters: state.globalFilters,
    }))
  );

  const { dashboards } = useGlobalDataStore(
    useShallow((state) => ({
      dashboards: state.dashboards,
    }))
  );

  // Get dashboard widgets (same as InsightsRecommendations page)
  const { data: { data: { insights: widgetList = [] } = {} } = {}, isPending: isWidgetsLoading } =
    useFetchWidgetsForDashboard({
      productId: PREDICTIVE_ANALYTICS_IDENTIFIERS.productKey,
      dashboardId: getDashboardIdForProduct({
        dashboards,
        filters: globalFilters,
        productId: PREDICTIVE_ANALYTICS_IDENTIFIERS.productKey,
      }),
    });

  // Get the insights widget config to resolve the widgetId (with env suffix)
  const insightsWidget = useMemo(() => {
    return getInsightsWidget({ dashboards: widgetList });
  }, [widgetList]);

  // Build combined filters with persona info and insightId for single-insight fetch
  const combinedFilters = useMemo(() => {
    const filters = { ...globalFilters };

    if (effectivePersonaType === "manager" && selectedPersona?.id) {
      filters.managerId = selectedPersona.id;
    }
    if (effectivePersonaType === "recruiter" && selectedPersona?.id) {
      filters.recruiterId = selectedPersona.id;
    }

    // Pass insightId so the API returns only the matching insight
    if (insightId) {
      filters.insightId = insightId;
    }

    return filters;
  }, [globalFilters, effectivePersonaType, selectedPersona, insightId]);

  // Build payload with insightId included — API will return only the matching insight
  const widgetPayload = useMemo(() => {
    return buildInsightsWidgetPayload({
      filters: combinedFilters,
      widget: insightsWidget,
      enabled: !!insightsWidget,
    });
  }, [combinedFilters, insightsWidget]);

  // Fetch the insight data — insightId is part of queryKey via filters so
  // navigating to a different insight always triggers a fresh fetch
  const { data: insightsResponse, isLoading } = useFetchWidgetData(widgetPayload);

  // The API returns a filtered list with the matching insight
  const insightData = useMemo(() => {
    const data = insightsResponse?.data?.data || [];
    return (
      data.find(
        (i) => i?.ID === insightId || i?.insight_id === insightId || i?.insightId === insightId
      ) || null
    );
  }, [insightsResponse, insightId]);

  const loading = isWidgetsLoading || isLoading;

  if (loading) {
    return <Loader />;
  }

  if (!insightData) {
    return null;
  }

  return (
    <div
      style={{
        height: "calc(100% - 1rem)",
        minHeight: 0,
        overflow: "auto",
        flex: 1,
        paddingBottom: "3rem",
      }}
    >
      <DetailedInsights
        key={insightId}
        data={insightData}
        onClose={() => navigate(-1)}
        personaType={effectivePersonaType}
        selectedPersona={selectedPersona}
        isRedirectedFromTable={viewOverride === "recruiter"}
        source={source}
        onOrderClick={(row) => {
          const newInsightId = row?.insight_id || row?.insightId || row?.ID;
          if (newInsightId) {
            const params = Object.fromEntries([...searchParams]);
            const urlSearchParams = new URLSearchParams(params).toString();
            navigate(
              {
                pathname: `../insight-details/${newInsightId}`,
                search: urlSearchParams ? `?${urlSearchParams}` : "",
              },
              { replace: true }
            );
          }
        }}
      />
    </div>
  );
};

export default InsightDetailsWrapper;
