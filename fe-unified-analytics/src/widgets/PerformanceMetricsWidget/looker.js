import React from "react";
import ReactDOM from "react-dom";
import PerformanceMetricsWidget from ".";

import { FontStyles, GlobalStyle } from "../../styles/GlobalStyles";

import { PERFORMANCE_METRICS_FILTERS } from "../../constants/AppConstants";
import { onLocalFilterChange, onGlobalFilterChange } from "../../Filters";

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
      default: JSON.stringify(PERFORMANCE_METRICS_FILTERS),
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
    this.chart = ReactDOM.render(
      <PerformanceMetricsWidget />,
      this._textElement
    );
  },
  // Render in response to the data or settings changing
  updateAsync: function (data, element, config, queryResponse, details, done) {
    // Clear any errors from previous updates
    this.clearErrors();

    console.log("filters", config);
    console.log("query response performance metrics", queryResponse);
    const sortyBy =
      queryResponse.applied_filters["view_combined_event.sort_by"]?.value;
    console.log("sort by in performance metrics", sortyBy);
    const dateFilter =
      queryResponse.applied_filters["view_combined_event.date"]?.value;
    console.log("date filter performance metrics", dateFilter);

    // Throw some errors and exit if the shape of the data isn't what this chart needs
    if (queryResponse.fields.dimensions.length == 0) {
      // this.addError({ title: "No Dimensions", message: "This chart requires dimensions." });
      // return;
      console.log("dimensions error");
    }

    // Set the size to the user-selected size
    if (config.font_size == "small") {
      this._textElement.className = "hello-world-text-small";
    } else {
      this._textElement.className = "hello-world-text-large";
    }

    // Grab the first cell of the data
    // let firstRow = data[0];
    // const firstCell = firstRow[queryResponse.fields.dimensions[0].name].value;
    console.log("data performance widget >>>>>>", data);
    let filters = null;
    if (config.filtersConfig) {
      filters = JSON.parse(config.filtersConfig);
    }
    console.log("filters in performance widget", filters);

    const uiConfig = null;
    // queryResponse.applied_filters?.["view_combined_event.pixel_config"]?.value;

    console.log("uiConfig in performance widget", uiConfig);    

    // Finally update the state with our new data
    this.chart = ReactDOM.render(
      <div style={{ width: "100%", padding: "0.4rem 1.5rem 0.8rem" }}>
        <FontStyles />
        <GlobalStyle />
        <PerformanceMetricsWidget
          data={data}
          onLocalFilterChange={onLocalFilterChange}
          onGlobalFilterChange={onGlobalFilterChange}
          options={filters}
          appliedFilter={sortyBy}
          appliedDateFilter={dateFilter}
          uiConfig={uiConfig}
        />
      </div>,
      this._textElement
    );

    // We are done rendering! Let Looker know.
    done();
  },
});
