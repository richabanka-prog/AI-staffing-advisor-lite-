import React from 'react'
import ReactDOM from 'react-dom'
import SourceWiseWidget from '.';

import { FontStyles, GlobalStyle } from "../../../styles/GlobalStyles";
import { DEVICE_SIZES_PX } from '../../../constants/AppConstants';
import { onTriggerLocalFilter, onViewMore, onViewMoreLink } from '../../../helpers/eventHandler';
import { getPixelConfig } from '../../../utils/helpers';
import { SOURCE_WISE_CONFIG_HOME } from '../../../configs/Programmatic/SourceWise';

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
      default: JSON.stringify(SOURCE_WISE_CONFIG_HOME),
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
      <SourceWiseWidget config={SOURCE_WISE_CONFIG_HOME} />,
      this._textElement
    );

  },
  // Render in response to the data or settings changing
  updateAsync: function (data, element, config, queryResponse, details, done) {
    // Clear any errors from previous updates
    this.clearErrors();

    // Throw some errors and exit if the shape of the data isn't what this chart needs
    if (queryResponse.fields.dimensions.length == 0) {
      console.log('dimension error')
    }

    // Set the size to the user-selected size
    if (config.font_size == "small") {
      this._textElement.className = "hello-world-text-small";
    } else {
      this._textElement.className = "hello-world-text-large";
    }

    console.log("query response source wise widget", queryResponse);

    console.log("data source wise widget", data);

    let configs = null;
    if (config.filtersConfig) {
      configs = JSON.parse(config.filtersConfig)
    }
    console.log("config in source wise widget", configs);

    const targetKeys = configs?.filterTargets || []

    const triggerFilters = {};
    targetKeys?.forEach((item) => {
      if (!!queryResponse.applied_filters[item.target]?.[item.value]) {
        triggerFilters[item.name] = queryResponse.applied_filters[item.target]?.[item.value];
      }
    });

    console.log("Trigger filters in source wise widget", triggerFilters)

    const uiConfig = getPixelConfig(queryResponse);

    console.log("uiConfig in source wise widget", uiConfig);

    const onViewMoreFunc =
      uiConfig?.width < DEVICE_SIZES_PX.MOBILE ? onViewMoreLink : onViewMore;

    // Finally update the state with our new data
    this.chart = ReactDOM.render(
      <div style={{ width: '100%', height: "100%" }}>
        <FontStyles />
        <GlobalStyle />
        <SourceWiseWidget
          data={data}
          config={configs}
          uiConfig={uiConfig}
          triggerFilters={triggerFilters}
          onViewMore={onViewMoreFunc}
          onTriggerLocalFilter={(option) => {
            onTriggerLocalFilter.call(this, option)
          }}
        />
      </div>,
      this._textElement
    );

    // We are done rendering! Let Looker know.
    done()
  }
});
