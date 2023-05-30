import React, { useEffect, useState } from 'react';

import { ViewMoreContainer } from './styles'
import EmbeddedDashboard from '../EmbeddedDashboard';

import { LOOKER_FILTER_KEYS } from "../../constants/AppConstants";
import { LookerEmbedSDK } from '@looker/embed-sdk';

const ViewMore = ({
  dashboards,
  dbDetails,
  embedURL,
}) => {
  const [isFilterUpdated, toggleFilterUpdate] = useState(false);
  const [localWidgetFilters, setLocalWidgetFilters] = useState(null);
  const [lookerFilters, setLookerFilters] = useState(null);
  const [dbId, setDbId] = useState("")

  useEffect(() => {
    console.log('setting id for view more', dashboards?.[dbDetails.dashboardKey]?.id, dbDetails, dashboards)
    if (!dbId) {
      setDbId(dashboards?.[dbDetails.dashboardKey]?.id)
    }
  }, [dashboards, dbId])

  useEffect(() => {
    setLookerFilters({
      [LOOKER_FILTER_KEYS.DASHBOARD_ID]: dbId
    })

    // Change dashboard id accordingly
    LookerEmbedSDK.init("https://looker.analytics.joveo.com");
    LookerEmbedSDK.createDashboardWithId("ui_client_dashboard_prod::view_more_hiring_funnel_pre_prod")
    .appendTo(document.getElementById("view-more-1"))
    .withClassName("embeddedDashboard-1")
    // .withFilters(getLookerFilteWithoutDashboardId(lookerFilter))
    .build()
    .connect()
    .then(setupDashboard)
    .catch((error) => {
      console.error("An unexpected error occurred", error);
    });
  }, [dbId])


  const setupDashboard = (d) => {
    console.log('view more dashboard setup done')
  }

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
    }
    window.addEventListener("message", listener);
    return () => {
      window.removeEventListener("message", listener);
    }
  }, []);

  if (!dbId) return null;

  return (
    <ViewMoreContainer>
      {/* <EmbeddedDashboard
        id={dbId}
        embedURL={embedURL}
        lookerFilter={lookerFilters}
        localWidgetFilters={localWidgetFilters}
        isFilterUpdated={isFilterUpdated}
      /> */}

      <div id="view-more-1"></div>
    </ViewMoreContainer>
  );
}

export default ViewMore;