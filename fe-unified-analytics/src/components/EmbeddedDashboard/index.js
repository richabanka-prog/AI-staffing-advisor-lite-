import React, { useEffect, useState } from "react";
import { LookerEmbedSDK } from "@looker/embed-sdk";

import { LOOKER_FILTER_KEYS, HOME_ADVANCED_FILTERS, LOOKER_FILTER_INITIAL_VALUES } from "../../constants/AppConstants";
import { parseFilterExpressions } from "../../utils/helpers"

const updateStatus = (selector, state) => {
  console.log("Status .....", state);
  const stateElement = document.querySelector(selector);
  if (stateElement) {
    stateElement.textContent = state;
  }
};

const getLookerFilteWithoutDashboardId = (lookerFilter) => {
  const lookerFilterCopy = { ...lookerFilter };
  delete lookerFilterCopy[LOOKER_FILTER_KEYS.DASHBOARD_ID];
  return lookerFilterCopy;
};

const EmbeddedDashboard = ({
  id = "looker-dashboard",
  embedURL,
  lookerFilter,
  localWidgetFilters,
  advancedFilters,
  advancedFilterOptions,
  onDbLoad,
  setLookerFilter
}) => {
  const [dashboard, setDashboard] = useState(null);
  const [inInit, toggleInInit] = useState(false)
  const [isInitialFiltersSet, toggleInitialFilters] = useState(false)

  const setupDashboard = (d) => {
    console.log("dashboard setup done");
    setDashboard(d);
    window.lookerDashboardRef = d;
  };

  useEffect(() => {
    let lookerUrl = window.__RUNTIME_CONFIG__ ? window.__RUNTIME_CONFIG__.LOOKER_URL : "";
    lookerUrl = lookerUrl.startsWith("https") ? lookerUrl : `https://${lookerUrl}`
    console.log("Setting up dashboard with embed url", embedURL, inInit, dashboard);
    if (!!embedURL && !inInit && !dashboard) {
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
  }, [embedURL, inInit, dashboard]);

  useEffect(() => {
    let lookerUrl = window.__RUNTIME_CONFIG__ ? window.__RUNTIME_CONFIG__.LOOKER_URL : "";
    lookerUrl = lookerUrl.startsWith("https") ? lookerUrl : `https://${lookerUrl}`

    console.log("Dashboard update", lookerFilter, dashboard);
    if (lookerFilter?.dashboardId && dashboard) {
      onDbLoad(true)
      const combined = advancedFilters.reduce((acc, item) => ({ ...acc, ...parseFilterExpressions(item, advancedFilterOptions) }), {})
      console.log("Updating dashboard filters", { ...lookerFilter, ...combined });
      document.getElementById(id).innerHTML = "";
      LookerEmbedSDK.init(lookerUrl);
      LookerEmbedSDK.createDashboardWithId(lookerFilter.dashboardId)
        .appendTo(document.getElementById(id))
        .withClassName("embeddedDashboard")
        .on("dashboard:run:start", () => {
          console.log("Dashboard run started during update")
          updateStatus("#dashboard-state", "Running")
          onDbLoad(true)
        }
        )
        .on("dashboard:run:complete", () => {
          console.log("Dashboard loaded during update");
          updateStatus("#dashboard-state", "Done");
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
  }, [lookerFilter, advancedFilters, advancedFilterOptions]);

  useEffect(() => {
    if (!!dashboard && !isInitialFiltersSet) {
      console.log("Setting initial filters", dashboard)
      setLookerFilter(lf => ({ ...LOOKER_FILTER_INITIAL_VALUES, ...lf }))
      toggleInitialFilters(true)
    }
  }, [dashboard, isInitialFiltersSet])

  useEffect(() => {
    console.log("local widget filters", localWidgetFilters);
    console.log("dashboard", dashboard);
    if (!!dashboard) {
      console.log("Filters applied", { ...localWidgetFilters, ...lookerFilter })
      dashboard.updateFilters({
        ...lookerFilter,
        ...localWidgetFilters,
      });
      dashboard.run();
    }
  }, [localWidgetFilters, dashboard, lookerFilter]);

  return <div id={id} />;
};

export default EmbeddedDashboard;
