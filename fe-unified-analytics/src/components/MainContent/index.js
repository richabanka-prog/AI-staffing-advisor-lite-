import { LookerEmbedSDK } from "@looker/embed-sdk";

import "./styles.css";

const setupDashboard = (dashboard) => {
  console.log("Setup Dashboard called ....", dashboard);
};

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

function EmbedDashboard({ embedURL, lookerFilter }) {
  console.log("lookerFilter", lookerFilter);

  if (embedURL.length > 0) {
    LookerEmbedSDK.init("joveo.cloud.looker.com");

    LookerEmbedSDK.createDashboardWithUrl(embedURL)
      .appendTo(document.getElementById("ng-dashboard"))
      .withClassName("embeddedDashboard")
      .on("dashboard:loaded", () => updateStatus("#dashboard-state", "Loaded"))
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
      .then((dashboard) => {
        console.log("Dashboard rendered ....", dashboard);
        setTimeout(() => {
          dashboard.updateFilters({
            "trend_comparison.event_publisher_date": "10 days",
          });
          dashboard.send("dashboard:run");
        }, 5000);
      })
      .catch((error) => {
        console.error("An unexpected error occurred", error);
      });
  }

  return <div id="ng-dashboard"></div>;
}

function MainContent({ embedURL, lookerFilter }) {
  return <EmbedDashboard embedURL={embedURL} lookerFilter={lookerFilter} />;
}

export default MainContent;
