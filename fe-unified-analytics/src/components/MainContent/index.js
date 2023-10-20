import React, { useEffect, useState } from "react";
import { Navigate, Route, Routes, useNavigate, useSearchParams } from "react-router-dom";

import { MainContentContainer } from "./styles";

import ViewMore from "../ViewMore";

import {
  DASHBOARD_MAP,
  JOB_COMPENSATION_CONFIG_HOME,
} from "../../constants/AppConstants";
import Analytics from "../../pages/Analytics";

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

  let [searchParams, setSearchParams] = useSearchParams();

  let navigate = useNavigate();

  const [advancedFilters, setAdvancedFilters] = useState([]);

  useEffect(() => {
    window.onmessage = (event) => {
      if (event.data?.type === "viewMoreLink") {
        console.log("View more link", event.data);
        const params = Object.fromEntries([...searchParams]);
        const urlSearchParams = "?" + new URLSearchParams(params).toString();
        navigate({
          pathname: event.data?.route,
          search: urlSearchParams,
        });
      }
    };
    return () => {
      window.onmessage = null;
    };
  }, [navigate, searchParams]);

  return (
    <MainContentContainer>
      <Routes>
        <Route
          path="/job-compensation"
          element={
            <ViewMore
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
