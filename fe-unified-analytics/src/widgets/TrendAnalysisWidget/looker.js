import React from "react";
import ReactDOM from "react-dom";
import TrendAnalysisWidget from ".";

import { FontStyles, GlobalStyle } from "../../styles/GlobalStyles";
import { TREND_ANALYSIS_CONFIG } from "../../constants/AppConstants";
import { getPixelConfig } from "../../utils/helpers";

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
      default: JSON.stringify(TREND_ANALYSIS_CONFIG),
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
    this.chart = ReactDOM.render(<TrendAnalysisWidget config={TREND_ANALYSIS_CONFIG} />, this._textElement);
  },
  // Render in response to the data or settings changing
  updateAsync: function (data, element, config, queryResponse, details, done) {
    console.log("this ......", this);

    // Clear any errors from previous updates
    this.clearErrors();
    console.log("filters", config);
    console.log("query response trend analysis", queryResponse);
    const dateFilter =
      queryResponse.applied_filters["trend_comparison.event_publisher_date"]
        ?.value;
    const periodFilter = queryResponse.applied_filters["trend_comparison.period_selection"]?.value
    const trendAnalysisFilters = {
      date: dateFilter,
      period: periodFilter
    }
    console.log("filters in trend analysis widget", trendAnalysisFilters);

    // Throw some errors and exit if the shape of the data isn't what this chart needs
    if (queryResponse.fields.dimensions.length == 0) {
      console.log("dimensions error");
    }

    // Set the size to the user-selected size
    if (config.font_size == "small") {
      this._textElement.className = "hello-world-text-small";
    } else {
      this._textElement.className = "hello-world-text-large";
    }

    console.log("data trend analysis widget >>>>>>", data);
    let configs = null;
    if (config.filtersConfig) {
      configs = JSON.parse(config.filtersConfig);
    }
    console.log("config in trend analysis widget", configs);

    const uiConfig = getPixelConfig(queryResponse);

    console.log("uiConfig in trend analysis widget", uiConfig);

    const vis = this

    // Finally update the state with our new data
    this.chart = ReactDOM.render(
      <div style={{ width: "100%" }}>
        <FontStyles />
        <GlobalStyle />
        <TrendAnalysisWidget
          data={data}
          config={configs}
          uiConfig={uiConfig}
          filters={trendAnalysisFilters}
          onPeriodChange={(opt) => {
            console.log("period option changed", opt)
            vis.trigger("filter", [{
              field: "trend_comparison.period_selection", // the name of the field to filter
              value: opt?.value, // the "advanced syntax" for the filter
              run: true, // whether to re-run the query with the new filter
            }]);
          }}
        />
      </div>,
      this._textElement
    );

    // We are done rendering! Let Looker know.
    done();
  },
});
