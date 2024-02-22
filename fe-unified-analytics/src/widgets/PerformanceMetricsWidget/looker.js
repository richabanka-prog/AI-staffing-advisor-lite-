import React from "react";
import ReactDOM from "react-dom";
import PerformanceMetricsWidget from ".";

import { FontStyles, GlobalStyle } from "../../styles/GlobalStyles";

import { PERFORMANCE_METRICS_CONFIG } from "../../constants/AppConstants";
import { onGlobalFilterChange, onLocalFilterChange } from "../../Filters";
import { getPixelConfig } from "../../utils/helpers";

looker.plugins.visualizations.add({
  id: "react_test",
  label: "React Test",
  options: {
    filtersConfig: {
      type: "string",
      label: "Filters",
      display: "text",
      default: JSON.stringify(PERFORMANCE_METRICS_CONFIG),
    },
  },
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
      <PerformanceMetricsWidget config={PERFORMANCE_METRICS_CONFIG} />,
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

    console.log("data in performance metrics", data);

    console.log("query response in performance metrics", queryResponse);

    let configs = null;
    if (config.filtersConfig) {
      configs = JSON.parse(config.filtersConfig);
    }
    console.log("config in performance widget", configs);

    const sortBy =
      queryResponse.applied_filters[configs?.["sortFilterTargetKey"]]?.[configs?.["sortFilterValueKey"]];
    console.log("sort filter in performance metrics", sortBy);

    const dateFilter =
      queryResponse.applied_filters[configs?.["dateFilterTargetKey"]]?.[configs?.["dateFilterValueKey"]];
    console.log("date filter in performance metrics", dateFilter);

    const filters = {
      sort: sortBy,
      date: dateFilter
    }

    console.log("filters in performance metrics", filters)

    const uiConfig = getPixelConfig(queryResponse);

    console.log("uiConfig in performance metrics", uiConfig);

    this.chart = ReactDOM.render(
      <div style={{ width: "100%", padding: "0.4rem 1.5rem 0.8rem" }}>
        <FontStyles />
        <GlobalStyle />
        <PerformanceMetricsWidget
          data={data}
          config={configs}
          filters={filters}
          uiConfig={uiConfig}
          onGlobalFilterChange={onGlobalFilterChange}
          onSortChange={onLocalFilterChange}
        // onLevelChange={(opt) => {
        //   this.trigger("filter", [{
        //     field: configs?.levelFilterKey,
        //     value: opt,
        //     run: true,
        //   }]);
        // }}
        // onSortChange={(opt) => {
        //   this.trigger("filter", [{
        //     field: configs?.sortFilterKey,
        //     value: opt,
        //     run: true,
        //   }]);
        // }}
        />
      </div>,
      this._textElement
    );

    // We are done rendering! Let Looker know.
    done();
  },
});
