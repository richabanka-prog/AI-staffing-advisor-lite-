import React, { useEffect, useRef, useState } from "react";
import { LookerEmbedSDK } from "@looker/embed-sdk";
import * as Sentry from "@sentry/react";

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
  return (!!current && !!previous) && current !== previous
}

const EmbeddedDashboard = ({
  id = "looker-dashboard",
  embedURL,
  lookerFilter,
  localWidgetFilters,
  onDbLoad,
  dashboards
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

  const isDashboardUADashboard = (dashboardId) => {
    const UADashboardList = Object.values(dashboards).map(
      (dashboardObj) => dashboardObj.id
    );
    return UADashboardList.includes(dashboardId);
  }

  useEffect(() => {
    let lookerUrl = window.__RUNTIME_CONFIG__ ? window.__RUNTIME_CONFIG__.LOOKER_URL : "";
    lookerUrl = lookerUrl.startsWith("https") ? lookerUrl : `https://${lookerUrl}`
    if (!!embedURL && !inInit && !dashboard) {
      console.log("Initialising dashboard with embed url", embedURL, inInit, dashboard);
      toggleInInit(true)
      let dbLoadSpan
      LookerEmbedSDK.init(lookerUrl);
      LookerEmbedSDK.createDashboardWithUrl(embedURL)
        .appendTo(document.getElementById(id))
        .withClassName("embeddedDashboard")
        // .withApiHost
        .on("dashboard:run:start", () => {
          console.log("Dashboard run started");
          updateStatus("#dashboard-state", "Running");
          onDbLoad(true)
          toggleInInit(false)
          dbLoadSpan = Sentry.startInactiveSpan({
            name: "Dashboard query",
            op: "ui.render",
            description: "Dashboard query run"
          });
        })
        .on("dashboard:run:complete", () => {
          console.log("Dashboard run complete");
          updateStatus("#dashboard-state", "Done");
          onDbLoad(false)
          dbLoadSpan?.finish()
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
        .withFilters(
          {
            theme: isDashboardUADashboard(lookerFilter?.dashboardId) ? 'Theme_2' : 'custom_dashboard_theme',
          }
        )
        .build()
        .connect()
        .then((d) => {
          setupDashboard(d)
        })
        .catch((error) => {
          console.error("An unexpected error occurred", error);
        });
    }
  }, [embedURL, inInit, dashboard, lookerFilter]);

  useEffect(() => {
    let lookerUrl = window.__RUNTIME_CONFIG__ ? window.__RUNTIME_CONFIG__.LOOKER_URL : "";
    lookerUrl = lookerUrl.startsWith("https") ? lookerUrl : `https://${lookerUrl}`

    if (!previousDashboard.current) {
      previousDashboard.current = lookerFilter?.dashboardId
    }
    if (lookerFilter?.dashboardId && dashboard && shouldDashboardChange(lookerFilter.dashboardId, previousDashboard.current)) {
      console.log("Dashboard update", lookerFilter, previousDashboard.current);
      onDbLoad(true)
      console.log("Updating dashboard", {
        ...lookerFilter,
        pixelConfig: JSON.stringify({
          width: window.innerWidth,
        }),
      });
      previousDashboard.current = lookerFilter.dashboardId
      document.getElementById(id).innerHTML = "";
      let dbUpdateSpan
      LookerEmbedSDK.init(lookerUrl);
      LookerEmbedSDK.createDashboardWithId(lookerFilter.dashboardId)
        .appendTo(document.getElementById(id))
        .withClassName("embeddedDashboard")
        .on("dashboard:run:start", () => {
          console.log("Dashboard run started during update")
          updateStatus("#dashboard-state", "Running")
          onDbLoad(true)
          dbUpdateSpan = Sentry.startInactiveSpan({
            name: "Dashboard query",
            op: "ui.render",
            description: "Dashboard query run"
          });
        })
        .on("dashboard:run:complete", () => {
          console.log("Dashboard loaded during update");
          updateStatus("#dashboard-state", "Done");
          onDbLoad(false)
          dbUpdateSpan?.finish()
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
        .withFilters(
          getLookerFilteWithoutDashboardId({
            ...lookerFilter,
            theme: isDashboardUADashboard(lookerFilter?.dashboardId) ? 'Theme_2' : 'custom_dashboard_theme',
            pixelConfig: JSON.stringify({
              width: window.innerWidth,
            }),
          })
        )
        .build()
        .connect()
        .then(setupDashboard)
        .catch((error) => {
          console.error("An unexpected error occurred", error);
        });
    }
  }, [lookerFilter]);

  useEffect(() => {
    if (!!dashboard && !inInit) {
      let combined = getLookerFilteWithoutDashboardId(localWidgetFilters)
      Object.keys(previousLocalFilters?.current || {})?.forEach(item => {
        if (!combined[item]) {
          combined[item] = ""
        }
      })
      console.log("Updating filters", {
        ...combined,
        theme: isDashboardUADashboard(lookerFilter?.dashboardId) ? 'Theme_2' : 'custom_dashboard_theme',
        pixelConfig: JSON.stringify({
          width: window.innerWidth,
        }),
      });
      dashboard.updateFilters({
        ...combined,
        theme: isDashboardUADashboard(lookerFilter?.dashboardId) ? 'Theme_2' : 'custom_dashboard_theme',
        pixelConfig: JSON.stringify({
          width: window.innerWidth,
        }),
      });
      dashboard.run();
      previousLocalFilters.current = { ...combined }
    }
  }, [localWidgetFilters, dashboard, inInit]);

  return <div id={id} />;
};

export default EmbeddedDashboard;
