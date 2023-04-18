import React, { useEffect, useState } from "react";
import { LookerEmbedSDK } from "@looker/embed-sdk";

import "./styles.css";
import Subheader from "../Subheader";
import SubheaderData from "../SubheaderData";
import { LOOKER_FILTER_KEYS } from "../../constants/AppConstants";

/**
 * Update the status for each embedded element
 */
const updateStatus = (selector, state) => {
  console.log("Status .....", state);
  const stateElement = document.querySelector(selector);
  if (stateElement) {
    stateElement.textContent = state;
  }
};

function EmbedDashboard({ embedURL, lookerFilter, updateFilter }) {
  const [dashboard, setDashboard] = useState(null);

  const getLookerFilteWithoutDashboardId = (lookerFilter) => {
    const lookerFilterCopy = { ...lookerFilter };
    delete lookerFilterCopy[LOOKER_FILTER_KEYS.DASHBOARD_ID];
    return lookerFilterCopy;
  };

  useEffect(() => {
    if (lookerFilter.dashboardId) {
      document.getElementById("ng-dashboard").innerHTML = "";
      LookerEmbedSDK.init("https://joveo.cloud.looker.com");

      // Change dashboard id accordingly
      LookerEmbedSDK.createDashboardWithId(lookerFilter.dashboardId)
        .appendTo(document.getElementById("ng-dashboard"))
        .withClassName("embeddedDashboard")
        .on("dashboard:run:start", () =>
          updateStatus("#dashboard-state", "Running")
        )
        .on("dashboard:run:complete", () =>
          updateStatus("#dashboard-state", "Done")
        )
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
        .withFilters(getLookerFilteWithoutDashboardId(lookerFilter))
        .build()
        .connect()
        .then(setupDashboard)
        .catch((error) => {
          console.error("An unexpected error occurred", error);
        });
    }
  }, [lookerFilter]);

  useEffect(() => {
    if (!!embedURL) {
      LookerEmbedSDK.init("joveo.cloud.looker.com");

      LookerEmbedSDK.createDashboardWithUrl(embedURL)
        .appendTo(document.getElementById("ng-dashboard"))
        .withClassName("embeddedDashboard")
        .on("dashboard:run:start", () =>
          updateStatus("#dashboard-state", "Running")
        )
        .on("dashboard:run:complete", () =>
          updateStatus("#dashboard-state", "Done")
        )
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
        //.withFilters({ 'State / Region': 'California' })
        .build()
        .connect()
        .then(setupDashboard)
        .catch((error) => {
          console.error("An unexpected error occurred", error);
        });
    }
  }, [embedURL]);

  const setupDashboard = (d) => {
    setDashboard(d);
    console.log("dashboard", d);
    window.lookerDashboardRef = d;
  };

  useEffect(() => {
    window.onmessage = (event) => {
      if (event.data?.type === "filter") {
        console.log("Parent received successfully in main content.", event);
        console.log("Updating dashboard filters", event.data.payload);
        updateFilter((f) => ({ ...f, ...event.data.payload }));
      }
    };
  }, []);

  return <div id="ng-dashboard"></div>;
}

function MainContent({
  embedURL,
  lookerFilter,
  updateFilter,
  username,
  hierarchyData,
}) {
  const onDateChange = (date) => {
    updateFilter((f) => ({ ...f, Date: date }));
  };

  return (
    <div className="MainContent">
      {/* <SubheaderData
        lookerFilter={lookerFilter}
        hierarchyData={hierarchyData}
      /> */}
      <Subheader name={username} onDateChange={onDateChange} />
      <EmbedDashboard
        embedURL={embedURL}
        lookerFilter={lookerFilter}
        updateFilter={updateFilter}
      />
    </div>
  );
}

export default MainContent;
