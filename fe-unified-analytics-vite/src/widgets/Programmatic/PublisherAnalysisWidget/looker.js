import React from "react";
import ReactDOM from "react-dom";
import PublisherAnalysisWidget from ".";

import { FontStyles, GlobalStyle } from "../../../styles/GlobalStyles";

import { DEVICE_SIZES_PX } from "../../../constants/AppConstants";
import { onViewMore, onViewMoreLink } from "../../../helpers/eventHandler";
import { getPixelConfig } from "../../../utils/helpers";
import { PUBLISHER_ANALYSIS_CONFIG_HOME } from "../../../constants/configs/Programmatic/PublisherAnalysis";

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
      default: JSON.stringify(PUBLISHER_ANALYSIS_CONFIG_HOME),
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
      <PublisherAnalysisWidget config={PUBLISHER_ANALYSIS_CONFIG_HOME} />,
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
    console.log("data publisher analysis >>>>>>", data);
    let filters = null;
    if (config.filtersConfig) {
      filters = JSON.parse(config.filtersConfig);
    }
    console.log("filters publisher analysis", filters);

    console.log("config publisher analysis", config);

    console.log("queryResponse publisher analysis", queryResponse);

    let filter = null;
    if (queryResponse?.applied_filters) {
      filter = queryResponse.applied_filters?.[filters.filterTargetKey]?.[
        filters.filterValueKey
      ]
    }

    console.log("filter publisher analysis", filter);

    let updatedData = [...data];

    if (updatedData?.length > 0 && filters.addTotalRowInData) {
      updatedData.unshift({
        ...queryResponse.totals_data,
        [filters.dimensionKey]: {
          value: filters?.selectAllOptionNames?.[filter],
        },
      });

      console.log('updatedData publisher analysis >>>>>>', updatedData);
    }

    const uiConfig = getPixelConfig(queryResponse);

    console.log("uiConfig in publisher analysis", uiConfig);

    const onViewMoreFunc =
      uiConfig?.width < DEVICE_SIZES_PX.MOBILE ? onViewMoreLink : onViewMore;

    // Finally update the state with our new data
    this.chart = ReactDOM.render(
      <div style={{ width: "100%" }} key={filter} >
        <FontStyles />
        <GlobalStyle />
        <PublisherAnalysisWidget
          data={updatedData}
          config={filters}
          onViewMore={onViewMoreFunc}
          filter={filter}
          uiConfig={uiConfig}
        />
      </div>,
      this._textElement
    );

    // We are done rendering! Let Looker know.
    done();
  },
});
