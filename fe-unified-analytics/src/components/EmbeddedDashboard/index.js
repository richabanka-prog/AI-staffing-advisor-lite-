import React, { useEffect, useRef, useState } from "react";
import { LookerEmbedSDK } from "@looker/embed-sdk";

import { LOOKER_FILTER_KEYS } from "../../constants/AppConstants";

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

const shouldDashboardChange = (current, previous) => {
  return current !== previous
}

const EmbeddedDashboard = ({
  id = "looker-dashboard",
  embedURL,
  lookerFilter,
  localWidgetFilters,
  onDbLoad,
}) => {
  const [dashboard, setDashboard] = useState(null);
  const [inInit, toggleInInit] = useState(false)
  const previousLocalFilters = useRef(null)
  const previousDashboard = useRef(null)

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

    if (!previousDashboard.current) {
      previousDashboard.current = lookerFilter?.dashboardId
    }
    console.log("Dashboard update", lookerFilter, previousDashboard.current);
    if (lookerFilter?.dashboardId && dashboard && shouldDashboardChange(lookerFilter.dashboardId, previousDashboard.current)) {
      onDbLoad(true)
      console.log("Updating dashboard filters", { ...lookerFilter });
      previousDashboard.current = lookerFilter.dashboardId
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
        .withFilters(getLookerFilteWithoutDashboardId({ ...lookerFilter }))
        .build()
        .connect()
        .then(setupDashboard)
        .catch((error) => {
          console.error("An unexpected error occurred", error);
        });
    }
  }, [lookerFilter]);

  useEffect(() => {
    console.log("local widget filters", localWidgetFilters);
    if (!!dashboard && !shouldDashboardChange(localWidgetFilters?.dashboardId, previousDashboard.current)) {
      let combined = getLookerFilteWithoutDashboardId(localWidgetFilters)
      Object.keys(previousLocalFilters?.current || {})?.forEach(item => {
        if (!combined[item]) {
          combined[item] = ""
        }
      })
      console.log("Filters applied", combined)
      dashboard.updateFilters({
        ...combined,
      });
      dashboard.run();
      previousLocalFilters.current = { ...combined }
    }
  }, [localWidgetFilters, dashboard]);

  return <div id={id} />;
};

export default EmbeddedDashboard;
