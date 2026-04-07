import React, { useMemo } from "react";
import { useParams, useNavigate, useSearchParams, useLocation, Navigate } from "react-router-dom";
import { useShallow } from "zustand/react/shallow";

import DetailedInsights from "../DetailedInsights";
import Loader from "../../../../components/common/Loader";
import { useGlobalFiltersStore, useGlobalDataStore } from "../../../../stores/global";
import { PREDICTIVE_ANALYTICS_IDENTIFIERS } from "../../../../constants/AppConstants";
import { useFetchWidgetData, useFetchWidgetsForDashboard } from "../../../../api/common";
import { getDashboardIdForProduct } from "../../../../utils/helpers";
import { getInsightsWidget, buildInsightsWidgetPayload } from "../InsightsRecommendations/helpers";
import { PREDICTIVE_ANALYTICS_ANALYTICS_ROUTE } from "../../../../constants/AppRoutes";

/**
 * Wrapper component that fetches a single insight by ID from the API
 * and renders the DetailedInsights page.
 * Used when navigating directly to an insight detail via URL route.
 * Also handles no-insight case (insightId === "no-insight") where row data
 * is passed via navigation state.
 */
const InsightDetailsWrapper = ({ personaType, selectedPersona }) => {
  const { insightId } = useParams();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const location = useLocation();

  // No-insight mode: row data is passed via navigation state
  const isNoInsight = insightId === "no-insight";
  const rowData = location.state?.rowData;

  // On reload, state is lost — redirect back to analytics
  if (isNoInsight && !rowData) {
    return <Navigate to={PREDICTIVE_ANALYTICS_ANALYTICS_ROUTE} replace />;
  }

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

  // ── No-insight mode: build data from row and render directly ──
  if (isNoInsight && rowData) {
    // Construct a minimal data object from table row fields
    const noInsightData = {
      ID: rowData["Order ID"],
      Title: rowData["Order Title"],
      "Order Ids": JSON.stringify([rowData["Order ID"]]),
      order_details: JSON.stringify({
        job_name: rowData["Order Title"],
        job_category: rowData["Order Category"],
        job_company: rowData["Order Company"],
        job_id: rowData["Order ID"],
        cost_center: rowData["Cost Center"],
        job_region: rowData["Region"],
        branch: rowData["Branch"],
        job_city: rowData["Order Location"]?.split(",")?.[0]?.trim() || "",
        job_state: rowData["Order Location"]?.split(",")?.[1]?.trim() || "",
        days_open: rowData["Days Open"],
        fill_probability: rowData["Fill Probability"],
        ttf: rowData["Average Time to Fill(in days)"],
        risk: rowData["Risk Group Label"],
      }),
      recruiter_name: rowData["recruiter_name"] || "",
      Recruiter: rowData["Recruiter"] || "",
      "Total Orders": 1,
    };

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
          key="no-insight"
          data={noInsightData}
          onClose={() => navigate(-1)}
          personaType={effectivePersonaType}
          selectedPersona={selectedPersona}
          isRedirectedFromTable={viewOverride === "recruiter"}
          isNoInsight={true}
          rowData={rowData}
          source={source}
        />
      </div>
    );
  }

  // ── Normal insight mode ──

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
          const params = Object.fromEntries([...searchParams]);
          const urlSearchParams = new URLSearchParams(params).toString();
          if (newInsightId) {
            navigate(
              {
                pathname: `../insight-details/${newInsightId}`,
                search: urlSearchParams ? `?${urlSearchParams}` : "",
              },
              { replace: true }
            );
          } else {
            navigate(
              {
                pathname: `../insight-details/no-insight`,
                search: urlSearchParams ? `?${urlSearchParams}` : "",
              },
              { replace: true, state: { rowData: row } }
            );
          }
        }}
      />
    </div>
  );
};

export default InsightDetailsWrapper;
