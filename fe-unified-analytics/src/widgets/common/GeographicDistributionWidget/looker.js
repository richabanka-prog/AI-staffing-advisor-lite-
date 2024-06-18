import React from "react";
import ReactDOM from "react-dom";
import GeographicDistributionWidget from ".";

import { FontStyles, GlobalStyle } from "../../../styles/GlobalStyles";
import { getPixelConfig } from "../../../utils/helpers";
import { onTrackMixPanelEvent } from "../../../helpers/eventHandler";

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
      <GeographicDistributionWidget config={null} />,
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

    console.log("data geographic distribution widget", data);

    let configs = null;
    if (config.filtersConfig) {
      configs = JSON.parse(config.filtersConfig);
    }
    console.log("configs geographic distribution widget", configs);

    let filters = null
    if (queryResponse?.applied_filters) {
      filters = configs?.lookerFilters?.reduce((acc, item) => ({ ...acc, [item.key]: queryResponse.applied_filters?.[item.filterTargetKey]?.[item.filterValueKey] }), {})
      if (!!queryResponse?.fields?.measures) {
        filters = { ...filters, metric: queryResponse.fields.measures[0].label }
      }
    }

    console.log("filters in geographic distribution", filters)

    console.log("queryResponse geographic distribution widget", queryResponse);

    const uiConfig = getPixelConfig(queryResponse);

    console.log("uiConfig in geographic distribution widget", uiConfig);

    // Finally update the state with our new data
    this.chart = ReactDOM.render(
      <div style={{ width: "100%", height: "100%" }}>
        <FontStyles />
        <GlobalStyle />
        <GeographicDistributionWidget
          data={data}
          config={configs}
          uiConfig={uiConfig}
          filters={filters}
          onTrackMixPanelEvent={onTrackMixPanelEvent}
        />
      </div>,
      this._textElement
    );

    // We are done rendering! Let Looker know.
    done();
  },
});
