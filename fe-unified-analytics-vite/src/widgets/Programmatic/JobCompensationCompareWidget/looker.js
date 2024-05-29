import React from "react";
import ReactDOM from "react-dom";
import JobCompensationCompareWidget from ".";

import { FontStyles, GlobalStyle } from "../../../styles/GlobalStyles";
import { getPixelConfig } from "../../../utils/helpers";
import { JOB_COMPENSATION_VIEW_MORE_CONFIG } from "../../../constants/configs/Programmatic/JobCompensation";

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
      default: JSON.stringify(JOB_COMPENSATION_VIEW_MORE_CONFIG),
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
      <JobCompensationCompareWidget />,
      this._textElement
    );
  },
  // Render in response to the data or settings changing
  updateAsync: function (data, element, config, queryResponse, details, done) {
    // Clear any errors from previous updates
    this.clearErrors();

    // Throw some errors and exit if the shape of the data isn't what this chart needs
    if (queryResponse.fields.dimensions.length == 0) {
      // this.addError({ title: "No Dimensions", message: "This chart requires dimensions." });
      // return;
      console.log("dimension error");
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
    console.log("data job compensation compare >>>>>>", data);

    let configs = null;
    if (config.filtersConfig) {
      configs = JSON.parse(config.filtersConfig);
      // configs = COMPARE_CONFIG
    }
    console.log("configs job compensation compare", configs);

    let filters = null;
    if (queryResponse?.applied_filters) {
      filters = configs?.lookerFilters?.reduce(
        (acc, item) => ({
          ...acc,
          [item.key]:
            queryResponse.applied_filters?.[item.filterTargetKey]?.[
            item.filterValueKey
            ],
        }),
        {}
      );
    }

    console.log("filters in job compensation compare", filters);

    console.log('queryResponse job compensation compare', queryResponse);

    const filteredData =
      !!data &&
        !!data.length ?
        data.filter(
          (dataObj) => !!dataObj?.[configs?.dimensionKey]?.value
        ) : data;

    console.log("filtered data job compensation compare >>>>>>", filteredData);

    const uiConfig = getPixelConfig(queryResponse);

    console.log("uiConfig in job compensation compare", uiConfig);

    // Finally update the state with our new data
    this.chart = ReactDOM.render(
      <div style={{ width: "100%" }}>
        <FontStyles />
        <GlobalStyle />
        <JobCompensationCompareWidget
          data={filteredData}
          config={configs}
          filters={filters}
          uiConfig={uiConfig}
        />
      </div>,
      this._textElement
    );

    // We are done rendering! Let Looker know.
    done();
  },
});
