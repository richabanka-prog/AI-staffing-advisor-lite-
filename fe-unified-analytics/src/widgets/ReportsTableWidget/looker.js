import React from "react";
import ReactDOM from "react-dom";
import ReportsTableWidget from ".";

import { FontStyles, GlobalStyle } from "../../styles/GlobalStyles";

import { PERFORMANCE_REPORTS_TABLE_CONFIG } from "../../constants/AppConstants";
import { onPinnedColumnsChangeInReports } from '../../Filters'

looker.plugins.visualizations.add({
  id: "react_test",
  label: "React Test",
  options: {
    filtersConfig: {
      type: "string",
      label: "Filters",
      display: "text",
      default: JSON.stringify(PERFORMANCE_REPORTS_TABLE_CONFIG)
    }
  },

  create: function (element, config) {

    element.innerHTML = `
      <style>
      </style>
    `;

    let container = element.appendChild(document.createElement("div"));
    container.className = "hello-world-vis";

    this._textElement = container.appendChild(document.createElement("div"));
    this._textElement.setAttribute("id", "chart");

    this.chart = ReactDOM.render(<ReportsTableWidget config={PERFORMANCE_REPORTS_TABLE_CONFIG} />, this._textElement);
  },
  updateAsync: function (data, element, config, queryResponse, details, done) {

    this.clearErrors();

    console.log("details in reports table config", details)
    console.log("config in reports table widget", config)

    console.log("query response reports table widget", queryResponse);

    console.log("data reports table widget >>>>>>", data);

    let configs = null;
    if (config.filtersConfig) {
      configs = JSON.parse(config.filtersConfig)
    }

    console.log("configs in reports table widget", configs);

    console.log("query response reports table widget", queryResponse)

    if (!!configs) {
      const { dimensionTargetKey, dimensionValueKey, dimensionColumnKey, metricsTargetKey, metricsValueKey, metricsDataValueKey } = configs

      let dimensions = [], metrics = []
      if (!!queryResponse?.[dimensionTargetKey[0]]?.[dimensionTargetKey[1]]?.length) {
        dimensions = queryResponse[dimensionTargetKey[0]][dimensionTargetKey[1]].map(item => ({
          label: item[dimensionValueKey],
          dataTargetKey: item[dimensionColumnKey],
          dataValueKey: "value"
        })).filter(item => item.label.toLocaleLowerCase() !== "currency")
      }
      if (!!queryResponse[metricsTargetKey]?.length) {
        metrics = queryResponse[metricsTargetKey].map(item => ({
          label: item[metricsValueKey],
          dataTargetKey: item[metricsValueKey],
          dataValueKey: metricsDataValueKey
        }))
      }

      console.log("Dimension config in reports table widget", dimensions)
      console.log("Metrics config in reports table widget", metrics)

      const pinnedColumns = JSON.parse(localStorage.getItem("pinnedColumns"))

      console.log("Pinned columns in reports table widget", pinnedColumns)

      this.chart = ReactDOM.render(
        <div style={{ width: "100%", paddingTop: "1.3rem" }}>
          <FontStyles />
          <GlobalStyle />
          <ReportsTableWidget
            data={data}
            dimensions={dimensions}
            metrics={metrics}
            config={configs}
            pinnedColumns={pinnedColumns}
            onPinnedColumnsChange={onPinnedColumnsChangeInReports}
          />
        </div>,
        this._textElement
      );
    }

    done();
  },
});
