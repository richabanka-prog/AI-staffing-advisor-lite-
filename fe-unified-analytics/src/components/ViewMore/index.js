import React, { useEffect, useState } from 'react';

import { ViewMoreContainer, FilterContainer, ViewMoreDBContainer, ViewMoreDb, ViewMoreFilterDb } from './styles'

import { DASHBOARD_MAP, LOOKER_FILTER_KEYS } from "../../constants/AppConstants";
import { LookerEmbedSDK } from '@looker/embed-sdk';
import { Loader } from '../common';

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
  const [filterDb, setFilterDb] = useState(null);
  const [lookerFilters, setLookerFilters] = useState(null);
  const [viewMoreDbId, setViewMoreDbId] = useState("")
  const [filterDbId, setFilterDbId] = useState("");
  const [isDbSetupDone, toggleDbSetup] = useState(false);

  const setupDashboard = (d) => {
    console.log('view more dashboard setup done')
    setDashboard(d);
  }

  const setupFilterDashboard = (d) => {
    console.log('view more filter dashboard setup done')
    setFilterDb(d);
  }

  useEffect(() => {
    console.log('setting id for view more', dashboards?.[dbDetails?.dashboardKey]?.id, dbDetails, dashboards)
    if (!viewMoreDbId && !!dashboards) {
      setViewMoreDbId(dashboards?.[dbDetails?.dashboardKey]?.id)
      setFilterDbId(dashboards[DASHBOARD_MAP.filter.dashboardKey]?.id)
    }
  }, [dashboards, viewMoreDbId])

  useEffect(() => {
    if (!!viewMoreDbId && !!lookerFilter) {
      const initFilters = {
        ...getLookerFilteWithoutDashboardId(lookerFilter),
        [LOOKER_FILTER_KEYS.DASHBOARD_ID]: viewMoreDbId
      }
      setLookerFilters(initFilters)
      let lookerUrl = window.__RUNTIME_CONFIG__ ? window.__RUNTIME_CONFIG__.LOOKER_URL : "";
      lookerUrl = lookerUrl.startsWith("https") ? lookerUrl : `https://${lookerUrl}`
      console.log("initialising view more dashboard", lookerUrl, viewMoreDbId, lookerFilter)
      LookerEmbedSDK.init(lookerUrl);
      LookerEmbedSDK.createDashboardWithId(viewMoreDbId)
        .appendTo(document.getElementById("view-more-db"))
        .withClassName("view-more-db-iframe")
        .withFilters(getLookerFilteWithoutDashboardId(initFilters))
        .on("dashboard:run:start", () => {
          console.log("Dashbaord run started")
        }
        )
        .on("dashboard:run:complete", () => {
          console.log('dashboard run complete')
          toggleDbSetup(true)
        }
        )
        // Listen to messages that change dashboard
        .on("dashboard:edit:start", () => {
          console.log("Dashboard edit started")
        }
        )
        .on("dashboard:edit:cancel", () =>
          console.log("dashboard edit cancel")
        )
        .on("dashboard:save:complete", () => {
          console.log("Dashboard save complete")
        }
        )
        .on("dashboard:delete:complete", () =>
          console.log("dashboard delete complete")
        )
        .build()
        .connect()
        .then(setupDashboard)
        .catch((error) => {
          console.error("An unexpected error occurred", error);
        });
    }
  }, [viewMoreDbId, lookerFilter])

  useEffect(() => {
    if (!!filterDbId && !!dbDetails) {
      let lookerUrl = window.__RUNTIME_CONFIG__ ? window.__RUNTIME_CONFIG__.LOOKER_URL : "";
      lookerUrl = lookerUrl.startsWith("https") ? lookerUrl : `https://${lookerUrl}`
      console.log("initialising view more filter dashboard", filterDbId)
      LookerEmbedSDK.init(lookerUrl);
      LookerEmbedSDK.createLookWithId("58")
        .withParams({
          show_title: false,
          show_time: false,
          "f[filter_data.view_more_filter]": dbDetails.filterConfigKey
        })
        .appendTo(document.getElementById("view-more-filter-db"))
        .withClassName("view-more-filter-iframe")
        .build()
        .connect()
        .then(setupFilterDashboard)
        .catch((error) => {
          console.error("An unexpected error occurred", error);
        });
    }
  }, [filterDbId, dbDetails])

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
      console.log("view more event", event)
      if (event.data?.type === "viewMoreFilters") {
        console.log("Filter change", event.data)
        setLookerFilters({
          ...lookerFilters,
          ...event?.data?.payload,
        })
      }
    }
    window.addEventListener("message", listener);
    return () => {
      window.removeEventListener("message", listener);
    }
  }, []);

  if (!viewMoreDbId && !filterDbId) return null;

  return (
    <ViewMoreContainer>
      <FilterContainer setupDone={isDbSetupDone}>
        <ViewMoreFilterDb id="view-more-filter-db" setupDone={isDbSetupDone} />
      </FilterContainer>
      <ViewMoreDBContainer>
        {
          !isDbSetupDone && (
            <div style={{ height: "100%", width: "100%", display: "flex", alignItems: "center", paddingLeft: "30%" }}>
              <Loader size='medium' />
            </div>
          )
        }
        <ViewMoreDb id="view-more-db" setupDone={isDbSetupDone} />
      </ViewMoreDBContainer>
    </ViewMoreContainer>
  );
}

export default ViewMore;