import React, { useEffect, useState } from "react";
import { LookerEmbedSDK } from "@looker/embed-sdk";

import { LOOKER_FILTER_KEYS, HOME_ADVANCED_FILTERS } from "../../constants/AppConstants";

const updateStatus = (selector, state) => {
  console.log("Status .....", state);
  const stateElement = document.querySelector(selector);
  if (stateElement) {
    stateElement.textContent = state;
  }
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

const EmbeddedDashboard = ({
  id = "looker-dashboard",
  embedURL,
  lookerFilter,
  localWidgetFilters,
  isFilterUpdated,
  advancedFilters,
  onDbLoad,
}) => {
  const [dashboard, setDashboard] = useState(null);
  const [isInitialFiltersSet, toggleInitialFilters] = useState(false);
  const [isDashboardLoaded, toggleDashboardLoaded] = useState(false);
  const [inInit, toggleInInit] = useState(false)

  const getLookerFilteWithoutDashboardId = (lookerFilter) => {
    const lookerFilterCopy = { ...lookerFilter };
    delete lookerFilterCopy[LOOKER_FILTER_KEYS.DASHBOARD_ID];
    return lookerFilterCopy;
  };

  useEffect(() => {
    let lookerUrl = window.__RUNTIME_CONFIG__ ? window.__RUNTIME_CONFIG__.LOOKER_URL : "";
    lookerUrl = lookerUrl.startsWith("https") ? lookerUrl : `https://${lookerUrl}`
    console.log("embed url effect", embedURL, inInit);
    if (!!embedURL && !inInit) {
      console.log("Initialising dashboard")
      toggleInInit(true)
      LookerEmbedSDK.init(lookerUrl);
      LookerEmbedSDK.createDashboardWithUrl(embedURL)
        .appendTo(document.getElementById(id))
        .withClassName("embeddedDashboard")
        .on("dashboard:run:start", () => {
          console.log("Dashboard run started");
          updateStatus("#dashboard-state", "Running");
          onDbLoad(true)
        })
        .on("dashboard:run:complete", () => {
          console.log("Dashboard run complete");
          updateStatus("#dashboard-state", "Done");
          toggleDashboardLoaded(true);
          onDbLoad(false)
        })
        .on("dashboard:edit:start", () => {
          console.log("Dashboard edit started");
          updateStatus("#dashboard-state", "Editing");
        })
        .on("dashboard:edit:cancel", () =>
          updateStatus("#dashboard-state", "Editing cancelled")
        )
        .on("dashboard:save:complete", () => {
          console.log("Dashboard save complete");
          updateStatus("#dashboard-state", "Saved");
        })
        .on("dashboard:delete:complete", () =>
          updateStatus("#dashboard-state", "Deleted")
        )
        .build()
        .connect()
        .then((d) => {
          setupDashboard(d)
          toggleInInit(false)
        })
        .catch((error) => {
          console.error("An unexpected error occurred", error);
        });
    }
  }, [embedURL, id, inInit]);

  useEffect(() => {
    let lookerUrl = window.__RUNTIME_CONFIG__ ? window.__RUNTIME_CONFIG__.LOOKER_URL : "";
    lookerUrl = lookerUrl.startsWith("https") ? lookerUrl : `https://${lookerUrl}`

    console.log("filter update effect", isFilterUpdated, lookerFilter, dashboard);
    if (isFilterUpdated && lookerFilter?.dashboardId && dashboard) {
      console.log("Updating dashboard filters", lookerFilter, advancedFilters);
      onDbLoad(true)
      const combined = advancedFilters.reduce((acc, item) => ({ ...acc, ...parseFilterExpressions(item) }), {})
      document.getElementById(id).innerHTML = "";
      LookerEmbedSDK.init(lookerUrl);
      LookerEmbedSDK.createDashboardWithId(lookerFilter.dashboardId)
        .appendTo(document.getElementById(id))
        .withClassName("embeddedDashboard")
        .on("dashboard:run:start", () => {
          updateStatus("#dashboard-state", "Running")
          onDbLoad(true)
        }
        )
        .on("dashboard:run:complete", () => {
          console.log("Dashboard loaded during update");
          updateStatus("#dashboard-state", "Done");
          updateStatus("#dashboard-state", "Running")
          onDbLoad(false)
        })
        // Listen to messages that change dashboard
        .on("dashboard:edit:start", () =>
          updateStatus("#dashboard-state", "Editing")
        )
        .on("dashboard:edit:cancel", () =>
          updateStatus("#dashboard-state", "Editing cancelled")
        )
        .on("dashboard:save:complete", () =>
          updateStatus("#dashboard-state", "Saved")
        )
        .on("dashboard:delete:complete", () =>
          updateStatus("#dashboard-state", "Deleted")
        )
        .withFilters(getLookerFilteWithoutDashboardId({ ...lookerFilter, ...combined }))
        .build()
        .connect()
        .then(setupDashboard)
        .catch((error) => {
          console.error("An unexpected error occurred", error);
        });
    }
  }, [lookerFilter, isFilterUpdated, advancedFilters]);

  useEffect(() => {
    console.log("local widget filters", localWidgetFilters);
    console.log("dashboard", dashboard);
    if (!!dashboard) {
      console.log("Filters applied", { ...localWidgetFilters, ...lookerFilter, ...advancedFilters })
      dashboard.updateFilters({
        ...lookerFilter,
        ...localWidgetFilters,
      });
      dashboard.run();
    }
  }, [localWidgetFilters, dashboard, lookerFilter, advancedFilters]);

  useEffect(() => {
    console.log("About to set initial filters");
    console.log({
      isDashboardLoaded,
      isInitialFiltersSet,
      lookerFilter,
      dashboard,
    });
    if (
      !isInitialFiltersSet &&
      !!lookerFilter &&
      !!dashboard &&
      isDashboardLoaded
    ) {
      console.log("setting initial filters", lookerFilter);
      dashboard.updateFilters(getLookerFilteWithoutDashboardId(lookerFilter));
      dashboard.run();
      toggleInitialFilters(true);
    }
  }, [lookerFilter, dashboard, isInitialFiltersSet, isDashboardLoaded]);

  const setupDashboard = (d) => {
    console.log("dashboard setup done");
    setDashboard(d);
    // toggleDashboardLoaded(true)
    window.lookerDashboardRef = d;
  };

  return <div id={id}></div>;
};

export default EmbeddedDashboard;
