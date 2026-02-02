import React, { useMemo, useEffect, useState } from "react";
import { Route, Routes, useSearchParams } from "react-router-dom";
import { useShallow } from "zustand/react/shallow";

import { MainContentContainer } from "./styles";

import Programmatic from "../../pages/Programmatic";
import JobQuality from "../../pages/JobQuality"
import Reports from "../../pages/Reports";
import CustomDashboards from "../../pages/CustomDashboards";
import JobCompensation from "../../pages/JobCompensation";

import { LOOKER_FILTER_KEYS } from "../../constants/AppConstants";
import { useFetchCIFFields } from "../../api/reports";
// import JobLevelBreakdown from "../JobLevelBreakdown";
import {
  CUSTOM_DASHBOARDS_ROUTE_IDENTIFIER,
  DETAILED_INSIGHTS_ROUTE_IDENTIFIER,
  HIRING_ANALYTICS_ROUTE_IDENTIFIER,
  JOBS_BREAKDOWN_ROUTE,
  JOB_COMPENSATION_ROUTE_IDENTIFIER,
  JOB_QUALITY_ROUTE_IDENTIFIER,
  PUBLISHER_ANALYTICS_ROUTE_IDENTIFIER,
} from "../../constants/AppRoutes";
import { useGlobalDataStore, useGlobalFiltersStore } from "../../stores/global";
import { buildAdvancedFilterOptions } from "./helpers";
import PublisherAnalyticsDetailedInsights from "../../pages/PublisherAnalyticsDetailedInsights";
import HiringAnalytics from "../../pages/HiringAnalytics";

function MainContent({
  isCurrentDashboardUADashboard,
  onAdvancedFilterChange,
  onCopilotOpen
}) {
  const {
    globalFilters,
  } = useGlobalFiltersStore(useShallow((state) => ({
    globalFilters: state.globalFilters,
  })));

  const {
    publisherFilter,
  } = useGlobalDataStore(useShallow((state) => ({
    publisherFilter: state.publisherFilter,
  })))

  const [advancedFilters, setAdvancedFilters] = useState([])
  const [jobGroupDetails, setJobGroupDetails] = useState(null)

  const { data: { data: { fields: cifFields } = {} } = {} } = useFetchCIFFields({
    clientId: globalFilters[LOOKER_FILTER_KEYS.CLIENT_ID],
    enabled: !!globalFilters[LOOKER_FILTER_KEYS.CLIENT_ID]
  });

  const advancedFilterOptions = useMemo(() => {
    return buildAdvancedFilterOptions({
      globalFilters,
      publisherFilter,
      cifFields
    })
  }, [publisherFilter, cifFields, globalFilters])

  return (
    <MainContentContainer>
      <Routes>
        {/* <Route path="reports/*" element={<Reports
          onAdvancedFilterChange={onAdvancedFilterChange}
        />} /> */}
        <Route
          path={JOB_QUALITY_ROUTE_IDENTIFIER}
          element={
            <JobQuality
              advancedFilters={advancedFilters}
              advancedFilterOptions={advancedFilterOptions}
            />
          }
        />
        <Route
          path={HIRING_ANALYTICS_ROUTE_IDENTIFIER}
          element={<HiringAnalytics />}
        />
        <Route
          path={PUBLISHER_ANALYTICS_ROUTE_IDENTIFIER}
          element={<PublisherAnalyticsDetailedInsights />}
        />
        <Route
          path={JOB_COMPENSATION_ROUTE_IDENTIFIER}
          element={<JobCompensation />}
        />
        {/* <Route
          path={JOBS_BREAKDOWN_ROUTE}
          element={
            <JobLevelBreakdown
              jobGroupDetails={jobGroupDetails}
              advancedFiltersFromParent={advancedFilters}
            />
          }
        /> */}
        <Route
          path={CUSTOM_DASHBOARDS_ROUTE_IDENTIFIER}
          element={
            <CustomDashboards />
          }
        />
        <Route
          path="/"
          exact
          element={
            <Programmatic
              advancedFilters={advancedFilters}
              advancedFilterOptions={advancedFilterOptions}
              setAdvancedFilters={(advFilters) => {
                setAdvancedFilters(advFilters)
                onAdvancedFilterChange(advFilters, advancedFilterOptions)
              }}
              isCurrentDashboardUADashboard={isCurrentDashboardUADashboard}
              onCopilotOpen={onCopilotOpen}
            />
          }
        />
        {/* <Route path="*" element={<Navigate to="404" />} /> */}
      </Routes>
    </MainContentContainer>
  );
}

export default MainContent;
