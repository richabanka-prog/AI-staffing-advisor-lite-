import React from "react";
import ReactDOM from "react-dom";
import TableWidget from ".";

import { FontStyles, GlobalStyle } from "../../styles/GlobalStyles";
import { HIRING_FUNNEL_TABLE_CONFIG } from "../../constants/AppConstants";
import { onClickJobCompareLink } from "../../Filters";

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
      default: JSON.stringify(HIRING_FUNNEL_TABLE_CONFIG),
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
    this.chart = ReactDOM.render(<TableWidget />, this._textElement);
  },
  // Render in response to the data or settings changing
  updateAsync: function (data, element, config, queryResponse, details, done) {
    // Clear any errors from previous updates
    this.clearErrors();

    console.log("filters", config);
    console.log("query response table widget", queryResponse);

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

    console.log("data table widget >>>>>>", data);
    let configs = null;
    if (config.filtersConfig) {
      configs = JSON.parse(config.filtersConfig);
    }
    console.log("configs in table widget", configs);

    console.log("query response table widget", queryResponse);
    let filters = null;
    if (queryResponse?.applied_filters) {
      filters = configs?.lookerFilters?.map(
        (item) => queryResponse.applied_filters[item.name].value
      );
    }

    console.log("filters in table widget", filters);

    let labels = null;
    if (!!queryResponse?.fields?.measures) {
      labels = queryResponse.fields.measures.map((item) => item?.label);
    }

    const sortOrder = queryResponse?.applied_filters?.[
      "view_more_hiring_funnel.sort_order"
    ]?.value
      ? queryResponse?.applied_filters?.["view_more_hiring_funnel.sort_order"]
          ?.value
      : null;


    console.log("labels in table widget", labels);
    // Finally update the state with our new data
    this.chart = ReactDOM.render(
      <div style={{ width: "calc(100% + 1.3rem)", margin: "-0.65rem" }}>
        <FontStyles />
        <GlobalStyle />
        <TableWidget
          data={data}
          config={configs}
          sortOrder={sortOrder}
          filters={filters}
          labels={labels}
          onClickJobCompareLink={onClickJobCompareLink}
        />
      </div>,
      this._textElement
    );

    // We are done rendering! Let Looker know.
    done();
  },
});
