import React from "react";
import ReactDOM from "react-dom";
import FilterWidget from ".";

import { FontStyles, GlobalStyle } from "../../styles/GlobalStyles";

import { HIRING_FUNNEL_FILTER_CONFIG } from "../../constants/AppConstants";
import { onFilterChangeInViewMore } from "../../Filters";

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
      default: JSON.stringify(HIRING_FUNNEL_FILTER_CONFIG),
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
    this.chart = ReactDOM.render(<FilterWidget config={HIRING_FUNNEL_FILTER_CONFIG} />, this._textElement);
  },
  // Render in response to the data or settings changing
  updateAsync: function (data, element, config, queryResponse, details, done) {
    // Clear any errors from previous updates
    this.clearErrors();

    // Throw some errors and exit if the shape of the data isn't what this chart needs
    if (queryResponse.fields.dimensions.length == 0) {
      // this.addError({ title: "No Dimensions", message: "This chart requires dimensions." });
      // return;
      console.log("dimensions error");
    }

    console.log("filters", config);
    console.log("query response filter widget", queryResponse);

    // Set the size to the user-selected size
    if (config.font_size == "small") {
      this._textElement.className = "hello-world-text-small";
    } else {
      this._textElement.className = "hello-world-text-large";
    }

    // Grab the first cell of the data
    // let firstRow = data[0];
    // const firstCell = firstRow[queryResponse.fields.dimensions[0].name].value;
    console.log("data filter widget >>>>>>", data);

    let configs = null;
    if (config.filtersConfig) {
      configs = JSON.parse(config.filtersConfig);
    }
    console.log("configs", configs);

    console.log("query response filter widget", queryResponse)
    let filters = null
    if (!!queryResponse.applied_filters?.["view_combined_event.publisher_analysis_parameter_details_1"]?.value) {
      let stat1 = queryResponse.applied_filters["view_combined_event.publisher_analysis_parameter_details_1"].value
      let stat2 = queryResponse.applied_filters["view_combined_event.publisher_analysis_parameter_details_2"].value
      filters = { stat1, stat2 }
    }
    console.log("filter", filters);

    // Finally update the state with our new data
    this.chart = ReactDOM.render(
      <div style={{ width: "100%" }}>
        <FontStyles />
        <GlobalStyle />
        <FilterWidget data={data} config={configs} filters={filters} onFilterChange={onFilterChangeInViewMore} />
      </div>,
      this._textElement
    );

    // We are done rendering! Let Looker know.
    done();
  },
});
