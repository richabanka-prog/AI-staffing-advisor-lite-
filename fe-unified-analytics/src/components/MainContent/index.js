import React, { useState } from "react";
import { Navigate, Route, Routes } from "react-router-dom";

import { MainContentContainer } from "./styles";

import {
  DASHBOARD_MAP,
  JOB_COMPENSATION_CONFIG_HOME,
} from "../../constants/AppConstants";
import Analytics from "../../pages/Analytics";
import ViewMoreFullPage from "../ViewMoreFullPage";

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
  setLookerFilter,
  setViewMoreDb,
  setJobGroupDetails,
}) {
  const [advancedFilters, setAdvancedFilters] = useState([]);

  return (
    <MainContentContainer>
      <Routes>
        <Route
          path="/job-compensation"
          element={
            <ViewMoreFullPage
              lookerFilter={lookerFilter}
              dashboards={dashboards}
              dbDetails={
                DASHBOARD_MAP[JOB_COMPENSATION_CONFIG_HOME.viewMoreDbKey]
              }
              advancedFilters={advancedFilters}
            />
          }
        />
        <Route
          path="/*"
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
              setLookerFilter={setLookerFilter}
              advancedFilters={advancedFilters}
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
