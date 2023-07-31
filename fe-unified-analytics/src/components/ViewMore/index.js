import React, { useEffect, useState } from 'react';

import { ViewMoreContainer, FilterContainer, ViewMoreDBContainer, ViewMoreDb, ViewMoreFilterDb, LoaderContainer, HeaderMask } from './styles'

import { DASHBOARD_MAP, LOOKER_FILTER_KEYS, HOME_ADVANCED_FILTERS } from "../../constants/AppConstants";
import { LookerEmbedSDK } from '@looker/embed-sdk';
import { Loader } from '../common';

const getLookerFilteWithoutDashboardId = (lookerFilter) => {
  if (!lookerFilter) return {};
  const lookerFilterCopy = { ...lookerFilter };
  delete lookerFilterCopy[LOOKER_FILTER_KEYS.DASHBOARD_ID];
  return lookerFilterCopy;
};

const parseFilterExpressions = ({ key, matcher, value }) => {
  const filterKey = HOME_ADVANCED_FILTERS.find(item => item.key === key).filter
  const split = value.split(",")
  switch (matcher) {
    case "is":
      return { [filterKey]: value }
      break
    case "is not":
      return { [filterKey]: `-${value}` }
      break
    case "contains":
      return { [filterKey]: split.map(item => `%${item}%`).join(",") }
      break
    case `doesn't contain`:
      return { [filterKey]: split.map(item => `-%${item}%`).join(",") }
      break
    case "starts with":
      return { [filterKey]: split.map(item => `${item}%`).join(",") }
      break
    case "ends with":
      return { [filterKey]: split.map(item => `%${item}`).join(",") }
      break
    default:
      return value

  }
}

const LOOKER_KEYS_CONV = {
  "agencyId": "agency_id",
  "clientId": "client_id",
  "campaignId": "campaign_id",
  "jobgroupId": "job_group_id",
  "Date": "event_publisher_date"
}
const getLookFilters = (filters) => {
  const finalFilters = {}
  for (let [key, value] of Object.entries(filters)) {
    if (!!LOOKER_KEYS_CONV[key]) {
      finalFilters[`f[filter_data.${LOOKER_KEYS_CONV[key]}]`] = value
    }
  }
  return finalFilters
}

const ViewMore = ({
  dashboards,
  dbDetails,
  lookerFilter,
  advancedFilters,
}) => {
  const [dashboard, setDashboard] = useState(null);
  const [filterDb, setFilterDb] = useState(null);
  const [lookerFilters, setLookerFilters] = useState(null);
  const [viewMoreDbId, setViewMoreDbId] = useState("")
  const [isDbSetupDone, toggleDbSetup] = useState(false);
  const [isLookSetupDone, toggleLookSetup] = useState(false);

  const setupDashboard = (d) => {
    console.log('view more dashboard setup done')
    console.timeEnd("perf::dashboard:init")
    setDashboard(d);
  }

  const setupFilterDashboard = (d) => {
    console.log('view more filter dashboard setup done')
    console.timeEnd("perf::look:init")
    setFilterDb(d);
  }

  useEffect(() => {
    console.log('setting id for view more', dashboards?.[dbDetails?.dashboardKey]?.id, dbDetails, dashboards)
    if (!!dashboards && dbDetails) {
      setViewMoreDbId(dashboards?.[dbDetails?.dashboardKey]?.id)
      console.time("perf::complete-setup")
    }
  }, [dashboards, dbDetails])

  useEffect(() => {
    console.log("view more db", viewMoreDbId, lookerFilter)
    if (!!viewMoreDbId && !!lookerFilter) {
      const combined = advancedFilters.reduce((acc, item) => ({ ...acc, ...parseFilterExpressions(item) }), {})
      const initFilters = {
        ...getLookerFilteWithoutDashboardId(lookerFilter),
        [LOOKER_FILTER_KEYS.DASHBOARD_ID]: viewMoreDbId,
        ...combined
      }
      setLookerFilters(initFilters)
      let lookerUrl = window.__RUNTIME_CONFIG__ ? window.__RUNTIME_CONFIG__.LOOKER_URL : "";
      lookerUrl = lookerUrl.startsWith("https") ? lookerUrl : `https://${lookerUrl}`
      console.log("initialising view more dashboard", lookerUrl, viewMoreDbId, initFilters)
      console.time("perf::dashboard:init")
      LookerEmbedSDK.init(lookerUrl);
      LookerEmbedSDK.createDashboardWithId(viewMoreDbId)
        .appendTo(document.getElementById("view-more-db"))
        .withClassName("view-more-db-iframe")
        .withFilters(getLookerFilteWithoutDashboardId(initFilters))
        .on("dashboard:run:start", () => {
          console.log("Dashbaord run started")
          console.time("perf::dashboard:run")
        }
        )
        .on("dashboard:run:complete", () => {
          console.log('dashboard run complete')
          toggleDbSetup(true)
          console.timeEnd("perf::dashboard:run")
        }
        )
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
  }, [viewMoreDbId, lookerFilter, advancedFilters])

  useEffect(() => {
    console.log("Initialising filter look", dbDetails, lookerFilter)
    if (!!dbDetails && !!lookerFilter) {
      let lookerUrl = window.__RUNTIME_CONFIG__ ? window.__RUNTIME_CONFIG__.LOOKER_URL : "";
      lookerUrl = lookerUrl.startsWith("https") ? lookerUrl : `https://${lookerUrl}`
      const initFilters = {
        ...getLookerFilteWithoutDashboardId(lookerFilter),
      }
      const finalFilters = getLookFilters(initFilters)
      console.log("initialising view more filter dashboard", finalFilters)
      console.time("perf::look:init")
      setTimeout(() => {
        LookerEmbedSDK.init(lookerUrl);
        LookerEmbedSDK.createLookWithId("209")
          .withFilters(initFilters)
          .withParams({
            show_title: false,
            "f[filter_data.view_more_filter]": dbDetails.filterConfigKey,
            // "f[filter_data.agency_id]": "ripple",
            ...finalFilters
          })
          .appendTo(document.getElementById("view-more-filter-db"))
          .withClassName("view-more-filter-iframe")
          .on("look:run:start", () => {
            console.log("look run started")
            console.time("perf::look:run")
          })
          .on("look:run:complete", () => {
            console.log('look run complete')
            console.timeEnd("perf::look:run")
            toggleLookSetup(true)
          })
          .on("look:edit:start", () => {
            console.log("look edit started")
          })
          .on("look:edit:cancel", () =>
            console.log("look edit cancel")
          )
          .on("look:save:complete", () => {
            console.log("look save complete")
          })
          .on("look:delete:complete", () =>
            console.log("look delete complete")
          )
          .build()
          .connect()
          .then(setupFilterDashboard)
          .catch((error) => {
            console.error("An unexpected error occurred", error);
          });
      }, 100)
    }
  }, [dbDetails, lookerFilter])

  useEffect(() => {
    console.log('looker filters', lookerFilters);
    console.log('dashboard', dashboard);
    if (!!lookerFilters && !!dashboard) {
      dashboard.updateFilters({
        ...lookerFilters
      })
      dashboard.run()
    }
  }, [lookerFilters, dashboard])

  useEffect(() => {
    function listener(event) {
      console.log("view more event", event)
      if (event.data?.type === "viewMoreFilters") {
        console.log("Filter change", event.data)
        setLookerFilters(lf => ({
          ...lf,
          ...event?.data?.payload,
        }))
      }
    }
    window.addEventListener("message", listener);
    return () => {
      window.removeEventListener("message", listener);
    }
  }, []);

  useEffect(() => {
    if (isDbSetupDone && isLookSetupDone) {
      console.timeEnd("perf::complete-setup")
    }
  }, [isDbSetupDone, isLookSetupDone])

  if (!viewMoreDbId) return null;

  const isSetupDone = isDbSetupDone && isLookSetupDone;

  return (
    <ViewMoreContainer>
      <FilterContainer setupDone={isSetupDone}>
        <ViewMoreFilterDb id="view-more-filter-db" setupDone={isSetupDone}>
          <HeaderMask setupDone={isSetupDone} />
        </ViewMoreFilterDb>
      </FilterContainer>
      <ViewMoreDBContainer>
        {
          !isSetupDone && (
            <LoaderContainer>
              <Loader size='medium' />
            </LoaderContainer>
          )
        }
        <ViewMoreDb id="view-more-db" setupDone={isSetupDone} />
      </ViewMoreDBContainer>
    </ViewMoreContainer>
  );
}

export default ViewMore;
