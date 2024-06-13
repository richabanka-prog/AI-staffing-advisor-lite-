import React from "react";
import ReactDOM from "react-dom";
import FunnelWidget from ".";

import { FontStyles, GlobalStyle } from "../../../styles/GlobalStyles";
import { getPixelConfig } from "../../../utils/helpers";
import { onTrackMixPanelEvent, onTriggerLocalFilter } from "../../../helpers/eventHandler";

looker.plugins.visualizations.add({
  // Id and Label are legacy properties that no longer have any function besides documenting
  // what the visualization used to have. The properties are now set via the manifest
  // form within the admin/visualizations page of Looker
  id: "react_test",
  label: "React Test",
  options: {
    filtersConfig: {
      type: "string",
      label: "Filters",
      display: "text",
      default: JSON.stringify(null),
    },
  },
  // Set up the initial state of the visualization
  create: function (element, config) {
    // Insert a <style> tag with some styles we'll use later.
    element.innerHTML = `
      <style>
      </style>
    `;

    // Create a container element to let us center the text.
    let container = element.appendChild(document.createElement("div"));
    container.className = "hello-world-vis";
    container.style.height = "100%"

    // Create an element to contain the text.
    this._textElement = container.appendChild(document.createElement("div"));
    this._textElement.setAttribute("id", "chart");
    this._textElement.style.height = "100%"

    // Render to the target element
    this.chart = ReactDOM.render(
      <FunnelWidget config={null} />,
      this._textElement
    );
  },
  // Render in response to the data or settings changing
  updateAsync: function (data, element, config, queryResponse, details, done) {
    // Clear any errors from previous updates
    this.clearErrors();

    // Set the size to the user-selected size
    if (config.font_size == "small") {
      this._textElement.className = "hello-world-text-small";
    } else {
      this._textElement.className = "hello-world-text-large";
    }

    console.log("data funnel widget >>>>>>", data);

    let configs = null;
    if (config.filtersConfig) {
      configs = JSON.parse(config.filtersConfig);
    }
    console.log("configs funnel widget", configs);

    console.log("queryResponse funnel widget", queryResponse);

    const uiConfig = getPixelConfig(queryResponse);

    console.log("uiConfig in funnel widget", uiConfig);

    const targetKeys = configs?.filterTargets || []
    console.log("filter targets in funnel widget", targetKeys)

    const filters = {};
    targetKeys?.forEach((item) => {
      filters[item.name] =
        queryResponse.applied_filters[item.target]?.[item.value];
    });

    console.log(`filters in ${configs?.title || ""} funnel widget`, filters);

    // Finally update the state with our new data
    this.chart = ReactDOM.render(
      <div style={{ width: "100%", height: "100%" }}>
        <FontStyles />
        <GlobalStyle />
        <FunnelWidget
          data={data}
          config={configs}
          filters={filters}
          uiConfig={uiConfig}
          onTriggerLocalFilter={(option) => {
            onTriggerLocalFilter.call(this, option)
          }}
          onTrackMixPanelEvent={onTrackMixPanelEvent}
        />
      </div>,
      this._textElement
    );

    // We are done rendering! Let Looker know.
    done();
  },
});
