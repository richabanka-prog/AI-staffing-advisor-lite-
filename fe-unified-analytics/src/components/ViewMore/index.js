import React, { useEffect, useState } from 'react';

import { ViewMoreContainer } from './styles'

import { LOOKER_FILTER_KEYS } from "../../constants/AppConstants";
import { LookerEmbedSDK } from '@looker/embed-sdk';

const getLookerFilteWithoutDashboardId = (lookerFilter) => {
  if (!lookerFilter) return {};
  const lookerFilterCopy = { ...lookerFilter };
  delete lookerFilterCopy[LOOKER_FILTER_KEYS.DASHBOARD_ID];
  return lookerFilterCopy;
};

const ViewMore = ({
  dashboards,
  dbDetails,
  lookerFilter
}) => {
  const [dashboard, setDashboard] = useState(null);
  const [lookerFilters, setLookerFilters] = useState(null);
  const [dbId, setDbId] = useState("")

  const setupDashboard = (d) => {
    console.log('view more dashboard setup done')
    setDashboard(d);
  }

  useEffect(() => {
    console.log('setting id for view more', dashboards?.[dbDetails.dashboardKey]?.id, dbDetails, dashboards)
    if (!dbId) {
      setDbId(dashboards?.[dbDetails.dashboardKey]?.id)
    }
  }, [dashboards, dbId])

  useEffect(() => {
    if (!!dbId && !!lookerFilter) {
      const initFilters = {
        ...getLookerFilteWithoutDashboardId(lookerFilter),
        [LOOKER_FILTER_KEYS.DASHBOARD_ID]: dbId
      }
      setLookerFilters(initFilters)
      let lookerUrl = window.__RUNTIME_CONFIG__ ? window.__RUNTIME_CONFIG__.LOOKER_URL : "";
      lookerUrl = lookerUrl.startsWith("https") ? lookerUrl : `https://${lookerUrl}`
      console.log("initialising view more dashboard", lookerUrl, dbId, lookerFilter)
      LookerEmbedSDK.init(lookerUrl);
      LookerEmbedSDK.createDashboardWithId(dbId)
        .appendTo(document.getElementById("view-more-db"))
        .withClassName("embeddedDashboard-1")
        .withFilters(getLookerFilteWithoutDashboardId(initFilters))
        .build()
        .connect()
        .then(setupDashboard)
        .catch((error) => {
          console.error("An unexpected error occurred", error);
        });
    }
  }, [dbId, lookerFilter])

  useEffect(() => {
    console.log('looker filters', lookerFilters);
    console.log('dashboard', dashboard);
    if (!!lookerFilters && !!dashboard) {
      dashboard.updateFilters({
        ...lookerFilters
      })
      dashboard.run()
    }
  }, [lookerFilters])

  useEffect(() => {
    function listener(event) {
      console.log("evn", event)
      if (event.data?.type === "config") {
        console.log("Filter change", event.data)
        setLookerFilters({
          ...lookerFilters,
          customConfig: JSON.stringify(event?.data?.payload),
        })
      }
      if (event.data?.type === "config&filter") {
        console.log("Filter and config change", event.data)
        setLookerFilters({
          ...lookerFilters,
          customConfig: JSON.stringify(event?.data?.payload.custom),
          ...event?.data?.payload.filters
        })
      }
    }
    window.addEventListener("message", listener);
    return () => {
      window.removeEventListener("message", listener);
    }
  }, []);

  if (!dbId) return null;

  return (
    <ViewMoreContainer>
      <div id="view-more-db" />
    </ViewMoreContainer>
  );
}

export default ViewMore;