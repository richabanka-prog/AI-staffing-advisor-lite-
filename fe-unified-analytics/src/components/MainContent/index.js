import React, { useEffect, useState } from "react";
import { LookerEmbedSDK } from "@looker/embed-sdk";

import "./styles.css";
import Subheader from "../Subheader";
import SubheaderData from "../SubheaderData";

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
    if (dashboard) {
      console.log("Updating filter ......", lookerFilter);
      dashboard.updateFilters(lookerFilter);
      dashboard.run();
    }
  }, [lookerFilter]);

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

function MainContent({ embedURL, lookerFilter, updateFilter }) {
  const [username, setUsername] = useState("");

  const onDateChange = (date) => {
    console.log("date filter", date);
    updateFilter((f) => ({ ...f, Date: date }));
  };

  useEffect(() => {
    const token = localStorage.getItem("accessToken");
    if (token) {
      const parsed = JSON.parse(atob(token.split(".")[1]));
      setUsername(parsed.name);
    }
  }, []);

  return (
    <div className="MainContent">
      {/* <SubheaderData /> */}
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
