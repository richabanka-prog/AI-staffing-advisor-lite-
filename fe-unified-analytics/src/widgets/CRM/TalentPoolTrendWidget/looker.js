import React from "react";
import ReactDOM from "react-dom";
import TalentPoolTrendWidget from ".";

import { FontStyles, GlobalStyle } from "../../../styles/GlobalStyles";
import { getPixelConfig } from "../../../utils/helpers";
import { onTriggerLocalFilter } from "../../../helpers/eventHandler";
import { TALENT_POOL_TREND_CONFIG } from "../../../configs/CRM/TalentPoolTrend";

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
      default: JSON.stringify(TALENT_POOL_TREND_CONFIG),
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

    // Create an element to contain the text.
    this._textElement = container.appendChild(document.createElement("div"));
    this._textElement.setAttribute("id", "chart");

    // Render to the target element
    this.chart = ReactDOM.render(<TalentPoolTrendWidget config={TALENT_POOL_TREND_CONFIG} />, this._textElement);
  },
  // Render in response to the data or settings changing
  updateAsync: function (data, element, config, queryResponse, details, done) {
    console.log("this ......", this);

    // Clear any errors from previous updates
    this.clearErrors();
    console.log("query response talent pool trend", queryResponse);

    // Set the size to the user-selected size
    if (config.font_size == "small") {
      this._textElement.className = "hello-world-text-small";
    } else {
      this._textElement.className = "hello-world-text-large";
    }

    console.log("data talent pool trend widget >>>>>>", data);

    let configs = null;
    if (config.filtersConfig) {
      configs = JSON.parse(config.filtersConfig);
    }
    console.log("config in talent pool trend widget", configs);

    const dateFilter =
      queryResponse.applied_filters[configs?.dateFilterTargetKey]?.[configs?.dateFilterValueKey];
    const periodFilter = queryResponse.applied_filters[configs?.periodFilterTargetKey]?.[configs?.periodFilterValueKey]
    const trendAnalysisFilters = {
      date: dateFilter,
      period: periodFilter
    }
    console.log("filters in talent pool trend widget", trendAnalysisFilters);

    const uiConfig = getPixelConfig(queryResponse);

    console.log("uiConfig in talent pool trend widget", uiConfig);

    const vis = this

    // Finally update the state with our new data
    this.chart = ReactDOM.render(
      <div style={{ width: "100%", height: "100%" }}>
        <FontStyles />
        <GlobalStyle />
        <TalentPoolTrendWidget
          data={data}
          config={configs}
          uiConfig={uiConfig}
          filters={trendAnalysisFilters}
          onTriggerLocalFilter={(option) => {
            onTriggerLocalFilter.call(this, option)
          }}
        />
      </div>,
      this._textElement
    );

    // We are done rendering! Let Looker know.
    done();
  },
});
