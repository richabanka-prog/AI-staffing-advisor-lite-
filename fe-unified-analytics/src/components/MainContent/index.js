import React, { useState, useMemo, useEffect } from "react";
import { Route, Routes, useSearchParams } from "react-router-dom";
import { useShallow } from "zustand/react/shallow";

import { MainContentContainer } from "./styles";

import Programmatic from "../../pages/Programmatic";
import JobQuality from "../../pages/JobQuality"
import ViewMoreFullPage from "../ViewMoreFullPage";
import Reports from "../../pages/Reports";
import CustomDashboards from "../../pages/CustomDashboards";

import { LOOKER_FILTER_KEYS } from "../../constants/AppConstants";
import { JOB_DIMENSION_OPTIONS_HOME } from "../../constants/ReportsConstants";
import { useFetchCIFFields } from "../../api/reports";
import JobLevelBreakdown from "../JobLevelBreakdown";
import {
  CUSTOM_DASHBOARDS_ROUTE_IDENTIFIER,
  DETAILED_INSIGHTS_ROUTE_IDENTIFIER,
  JOBS_BREAKDOWN_ROUTE,
  JOB_QUALITY_ROUTE_IDENTIFIER,
  DETAILED_INSIGHTS_ROUTE_IDENTIFIER,
  JOBS_BREAKDOWN_ROUTE,
  JOB_QUALITY_ROUTE_IDENTIFIER,
} from "../../constants/AppRoutes";
import { useGlobalDataStore, useGlobalFiltersStore } from "../../stores/global";

const getAdvancedFilterOptions = (showPublisherFilter) => [
  { id: 1, name: "Campaign name", enabled: true, field: "campaignName" },
  { id: 2, name: "Job group name", enabled: true, field: "jobgroupName" },
  {
    id: 3,
    name: "Publisher name",
    enabled: showPublisherFilter,
    field: "publisherName",
  },
  {
    id: 4,
    name: "Publisher type",
    enabled: showPublisherFilter,
    field: "publisherType",
  },
];

const COMPANY_FILTER = { name: "Job Company", enabled: true, field: "jobCompany" }

const getJobFields = () => [
  ...JOB_DIMENSION_OPTIONS_HOME.flatMap((item) => item.options).map((item) => ({
    ...item,
    id: JSON.stringify(item),
    name: item.name,
    enabled: true,
    field: item.key,
  })),
];

function MainContent({
  viewMoreDb,
  jobGroupDetails,
  setViewMoreDb,
  setJobGroupDetails,
  dbDetails,
  isCurrentDashboardUADashboard,
  viewMode,
  onAdvancedFilterChange
}) {
  const {globalFilters} = useGlobalFiltersStore(useShallow((state) => ({ globalFilters: state.globalFilters })));

  const {
    publisherFilter,
  } = useGlobalDataStore(useShallow((state) => ({
    publisherFilter: state.publisherFilter,
  })))

  const [advancedFilters, setAdvancedFilters] = useState([]);

  const { data: { data: { fields: cifFields } = {} } = {} } = useFetchCIFFields(
    globalFilters[LOOKER_FILTER_KEYS.CLIENT_ID]
  );

  const advancedFilterOptions = useMemo(() => {
    const params = globalFilters;
    const { [LOOKER_FILTER_KEYS.CLIENT_ID]: campaignId = "" } = params || {};
    if (!campaignId) {
      return getAdvancedFilterOptions(publisherFilter).map((item) => ({
        ...item,
        key: item.name,
        filter: item.field,
      }));
    }
    const cifs = Object.entries(cifFields || {});

    let jobFilters = [
      ...getAdvancedFilterOptions(publisherFilter).map((item) => ({
        ...item,
        key: item.name,
        filter: item.field,
      })),
      ...getJobFields().map((item) => ({
        ...item,
        key: item.name,
        filter: item.field,
        suggestionsEnabled: true,
      })),
      {
        ...COMPANY_FILTER,
        key: COMPANY_FILTER.name,
        filter: COMPANY_FILTER.field,
        suggestionsEnabled: false
      }
    ];
    if (!!cifs?.length) {
      const cif = cifs.map(([key, value]) => ({
        id: key,
        name: key,
        enabled: true,
        filter: value,
        key: key,
        suggestionsEnabled: true,
      }));
      jobFilters = [...jobFilters, ...cif];
    }
    return jobFilters;
  }, [publisherFilter, cifFields, globalFilters]);

  useEffect(() => {
    onAdvancedFilterChange(advancedFilters, advancedFilterOptions)
  }, [advancedFilters, advancedFilterOptions, onAdvancedFilterChange])

  return (
    <MainContentContainer>
      <Routes>
        <Route path="reports/*" element={<Reports
          viewMode={viewMode}
          onAdvancedFilterChange={onAdvancedFilterChange}
        />} />
        <Route
          path={DETAILED_INSIGHTS_ROUTE_IDENTIFIER}
          exact
          element={
            <ViewMoreFullPage
              dbDetails={dbDetails}
              uiConfig={{
                width: window.innerWidth,
              }}
              advancedFilters={advancedFilters}
              advancedFilterOptions={advancedFilterOptions}
            />
          }
        />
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
          path={JOBS_BREAKDOWN_ROUTE}
          element={
            <JobLevelBreakdown
              jobGroupDetails={jobGroupDetails}
              advancedFiltersFromParent={advancedFilters}
            />
          }
        />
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
              viewMoreDb={viewMoreDb}
              setViewMoreDb={setViewMoreDb}
              jobGroupDetails={jobGroupDetails}
              setJobGroupDetails={setJobGroupDetails}
              advancedFilters={advancedFilters}
              advancedFilterOptions={advancedFilterOptions}
              setAdvancedFilters={setAdvancedFilters}
              isCurrentDashboardUADashboard={isCurrentDashboardUADashboard}
              viewMode={viewMode}
            />
          }
        />
        {/* <Route path="*" element={<Navigate to="404" />} /> */}
      </Routes>
    </MainContentContainer>
  );
}

export default MainContent;
