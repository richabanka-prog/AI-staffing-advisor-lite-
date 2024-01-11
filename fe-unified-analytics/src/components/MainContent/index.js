import React, { useState, useMemo } from "react";
import { Navigate, Route, Routes, useSearchParams } from "react-router-dom";

import { MainContentContainer } from "./styles";

import Analytics from "../../pages/Analytics";
import ViewMoreFullPage from "../ViewMoreFullPage";

import {
  DASHBOARD_MAP,
  JOB_COMPENSATION_CONFIG_HOME,
  LOOKER_FILTER_KEYS,
} from "../../constants/AppConstants";
import { JOB_DIMENSION_OPTIONS_HOME } from "../../constants/ReportsConstants";
import { useFetchCIFFields } from "../../api/reports";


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
  embedURL,
  lookerFilter,
  localWidgetFilters,
  username,
  entityCountData,
  hierarchyData,
  showPublisherFilter,
  viewMoreDb,
  dashboards,
  jobGroupDetails,
  setViewMoreDb,
  setJobGroupDetails,
}) {
  let [searchParams] = useSearchParams();
  const [advancedFilters, setAdvancedFilters] = useState([]);

  const { data: { data: { fields: cifFields } = {} } = {} } = useFetchCIFFields(
    Object.fromEntries([...searchParams])[LOOKER_FILTER_KEYS.CLIENT_ID]
  );

  const advancedFilterOptions = useMemo(() => {
    const params = Object.fromEntries([...searchParams]);
    const { [LOOKER_FILTER_KEYS.CLIENT_ID]: campaignId = "" } = params || {};
    if (!campaignId) {
      return getAdvancedFilterOptions(showPublisherFilter).map((item) => ({
        ...item,
        key: item.name,
        filter: item.field,
      }));
    }
    const cifs = Object.entries(cifFields || {});

    let jobFilters = [
      ...getAdvancedFilterOptions(showPublisherFilter).map((item) => ({
        ...item,
        key: item.name,
        filter: item.field,
      })),
      ...getJobFields().map((item) => ({
        ...item,
        key: item.name,
        filter: item.field,
        suggestionsEnabled: true
      })),
    ];
    if (!!cifs?.length) {
      const cif = cifs.map(([key, value]) => ({
        id: key,
        name: key,
        enabled: true,
        filter: value,
        key: key,
        suggestionsEnabled: true
      }));
      jobFilters = [...jobFilters, ...cif];
    }
    return jobFilters;
  }, [showPublisherFilter, cifFields, searchParams]);

  return (
    <MainContentContainer>
      <Routes>
        <Route
          path="/detailed-insights"
          element={
            <ViewMoreFullPage
              lookerFilter={lookerFilter}
              dashboards={dashboards}
              dbDetails={
                DASHBOARD_MAP[JOB_COMPENSATION_CONFIG_HOME.viewMoreDbKey]
              }
              pixelConfig={{
                width: window.innerWidth,
              }}
              advancedFilters={advancedFilters}
              advancedFilterOptions={advancedFilterOptions}
            />
          }
        />
        <Route
          path="/"
          exact
          element={
            <Analytics
              embedURL={embedURL}
              lookerFilter={lookerFilter}
              localWidgetFilters={localWidgetFilters}
              username={username}
              entityCountData={entityCountData}
              hierarchyData={hierarchyData}
              showPublisherFilter={showPublisherFilter}
              viewMoreDb={viewMoreDb}
              setViewMoreDb={setViewMoreDb}
              dashboards={dashboards}
              jobGroupDetails={jobGroupDetails}
              setJobGroupDetails={setJobGroupDetails}
              advancedFilters={advancedFilters}
              advancedFilterOptions={advancedFilterOptions}
              setAdvancedFilters={setAdvancedFilters}
            />
          }
        />
        <Route path="*" element={<Navigate to="404" />} />
      </Routes>
    </MainContentContainer>
  );
}

export default MainContent;
