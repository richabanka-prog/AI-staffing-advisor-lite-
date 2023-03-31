import { LookerEmbedSDK } from "@looker/embed-sdk";

import "./styles.css";

function EmbedDashboard({ embedURL }) {
  if (embedURL.length > 0) {
    LookerEmbedSDK.init("https://joveo.cloud.looker.com");
    LookerEmbedSDK.createDashboardWithUrl(embedURL)
      .appendTo(document.getElementById("EmbedContainer"))
      .withClassName("embeddedDashboard")
      .build()
      .connect();
  }

  return <div id="EmbedContainer"></div>;
}

function MainContent({ embedURL }) {
  return <EmbedDashboard embedURL={embedURL} />;
}

export default MainContent;
