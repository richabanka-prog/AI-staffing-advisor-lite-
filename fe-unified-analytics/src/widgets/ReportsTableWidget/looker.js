import React from "react";
import ReactDOM from "react-dom";
import ReportsTableWidget from ".";

import { FontStyles, GlobalStyle } from "../../styles/GlobalStyles";

import { HIRING_FUNNEL_FILTER_CONFIG } from "../../constants/AppConstants";
import { onFilterChangeInViewMore } from "../../Filters";

looker.plugins.visualizations.add({
  id: "react_test",
  label: "React Test",
  options: {
    filtersConfig: {
      type: "string",
      label: "Filters",
      display: "text",
      default: JSON.stringify(PUBLISHER_ANALYSIS_CONFIG_HOME)
    }
  },

  create: function (element, config) {
    let container = element.appendChild(document.createElement("div"));

    this._textElement = container.appendChild(document.createElement("div"));
    this._textElement.setAttribute("id", "chart");

    this.chart = ReactDOM.render(<ReportsTableWidget config={HIRING_FUNNEL_FILTER_CONFIG} />, this._textElement);
  },
  updateAsync: function (data, element, config, queryResponse, details, done) {

    this.clearErrors();

    console.log("query response reports table widget", queryResponse);

    console.log("data reports table widget >>>>>>", data);

    let configs = null;
    if (config.filtersConfig) {
      config = JSON.parse(config.filtersConfig)
    }

    console.log("configs in reports table widget", configs);

    console.log("query response reports table widget", queryResponse)

    const { dimensionTargetKey, dimensionValueKey, metricsTargetKey, metricsValueKey } = configs

    let dimensions = [], metrics = []
    if (!!queryResponse?.[dimensionTargetKey[0]]?.[dimensionTargetKey[1]]?.length) {
      dimensions = queryResponse[dimensionTargetKey].dimensions.map(item => ({
        label: item[dimensionValueKey],
        dataTargetKey: item[dimensionColumnKey],
        dataValueKey: "value"
      }))
    }
    if (!!queryResponse[metricsTargetKey].length) {
      metrics = queryResponse[metricsTargetKey].map(item => ({
        label: item[metricsValueKey],
        dataTargetKey: item[columnTargetKey],
        dataValueKey: "value"
      }))
    }

    console.log("Dimension config in reports table widget", dimensions)
    console.log("Metrics config in reports table widget", metrics)

    this.chart = ReactDOM.render(
      <div style={{ width: "100%" }}>
        <FontStyles />
        <GlobalStyle />
        <ReportsTableWidget data={data} dimensions={dimensions} metrics={metrics} config={config} />
      </div>,
      this._textElement
    );

    done();
  },
});
