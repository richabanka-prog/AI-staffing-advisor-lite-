import React, { useEffect, useState } from 'react';

import { ViewMoreContainer } from './styles'
import EmbeddedDashboard from '../EmbeddedDashboard';

import { LOOKER_FILTER_KEYS } from "../../constants/AppConstants";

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
    console.log('setting id for view more', dashboards?.[dbDetails.dashboardKey]?.id)
    if (!dbId) {
      setDbId(dashboards?.[dbDetails.dashboardKey]?.id)
    }
  }, [dashboards])

  useEffect(() => {
    setLookerFilters({
      [LOOKER_FILTER_KEYS.DASHBOARD_ID]: dbId
    })
  }, [dbId])

  useEffect(() => {
    window.onmessage = (event) => {
      if (event.data?.type === "config") {
        console.log("Filter change", event.data)
        setLookerFilters({
          ...lookerFilters,
          customConfig: JSON.stringify(event?.data?.payload),
        })
      }
    };
    return () => {
      window.onmessage = null;
    }
  }, []);

  if (!dbId) return null;

  console.log({ lookerFilters })

  return (
    <ViewMoreContainer>
      <EmbeddedDashboard
        id={dbId}
        embedURL={embedURL}
        lookerFilter={lookerFilters}
        localWidgetFilters={localWidgetFilters}
        isFilterUpdated={isFilterUpdated}
      />
    </ViewMoreContainer>
  );
}

export default ViewMore;