import { LookerEmbedSDK } from "@looker/embed-sdk";

import "./styles.css";

const setupDashboard = (dashboard) => {
  console.log("Dashboard ....",dashboard);
  document.querySelector('#run').addEventListener('click', () => {
    console.log("Here .....",dashboard);
    dashboard.send('dashboard:run')
  })
}

const updateState = (selector, state) => {
  console.log("Inside status ....",selector);
  const stateElement = document.querySelector(selector)
  if (stateElement) {
    stateElement.textContent = state
  }
}

function EmbedDashboard({ embedURL }) {
  if (embedURL.length > 0) {
    console.log("Embed .....")
    LookerEmbedSDK.init("joveo.cloud.looker.com");
    const db = LookerEmbedSDK.createDashboardWithUrl(embedURL)
      .appendTo(document.getElementById("dashboard"))
      .on('dashboard:loaded', () => updateState('#dashboard-state', 'Loaded'))
      .on('dashboard:run:start', () => updateState('#dashboard-state', 'Running'))
      .on('dashboard:run:complete', () => updateState('#dashboard-state', 'Done'))
      .withClassName("embeddedDashboard")
      .withFilters({ 'State / Region': 'California' })
      .build()
      .connect()
      .then(setupDashboard)
      .catch((error) => {
        console.error('An unexpected error occurred', error)
      })

    db.then((r)=>{
      console.log("response .....",r)
    })
  }

  return <div id="dashboard"></div>;
}

function MainContent({ embedURL }) {
  return <EmbedDashboard embedURL={embedURL} />;
}

export default MainContent;
