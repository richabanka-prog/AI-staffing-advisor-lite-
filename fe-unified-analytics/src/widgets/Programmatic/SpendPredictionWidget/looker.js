import React from "react";
import ReactDOM from "react-dom";
import SpendTrendsWidget from ".";

import { FontStyles, GlobalStyle } from "../../../styles/GlobalStyles";
import { DATE_OPTIONS } from "../../../constants/AppConstants";
import { getPixelConfig } from "../../../utils/helpers";
import { SPEND_PREDICTION_CONFIG } from "../../../configs/Programmatic/SpendPrediction";
import { parseDateToCurrentTimezone } from "../../../utils/dateHelpers";
import { getDate, isLastDayOfMonth } from "date-fns";
import { onTriggerLocalFilter } from "../../../helpers/eventHandler";

const NOT_JOB_FIELDS = [
  "campaign_info.campaign_name",
  "client_info.client_name",
  "entity_performance.agency_id",
  "entity_performance.campaign_id",
  "entity_performance.client_id",
  "entity_performance.currency_rate",
  "entity_performance.entity_parameter",
  "entity_performance.event_publisher_date",
  "entity_performance.exchange_visibility",
  "entity_performance.job_group_id",
  "entity_performance.pixel_config",
  "entity_performance.publisher_name",
  "jg_info.job_group_name",
  "sub_accounts.account_id",
  "sub_accounts.sub_account_id",
]

looker.plugins.visualizations.add({
  id: "react_test",
  label: "React Test",
  options: {
    filtersConfig: {
      type: "string",
      label: "Filters",
      display: "text",
      default: JSON.stringify(SPEND_PREDICTION_CONFIG),
    }
  },
  // Set up the initial state of the visualization
  create: function (element) {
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
    this.chart = ReactDOM.render(<SpendTrendsWidget config={SPEND_PREDICTION_CONFIG} />, this._textElement);
  },
  // Render in response to the data or settings changing
  updateAsync: function (data, element, config, queryResponse, details, done) {
    this.clearErrors();

    console.log("query response spend prediction", queryResponse);

    console.log("data spend prediction >>>>>>", data);

    let configs = null;
    if (config.filtersConfig) {
      configs = JSON.parse(config.filtersConfig);
    }
    console.log("config in spend prediction widget", configs);

    const dateFilter =
      queryResponse.applied_filters?.[configs?.dateFilterTargetKey]?.[configs?.dateFilterValueKey];
    console.log("date filter spend prediction", dateFilter);

    let isWeekly = false

    const shouldDisplayBudget = (() => {
      let isDateValid = dateFilter?.startsWith("this month") ||
        (DATE_OPTIONS.find(
          (item) => item.key === "this month"
        ).getDateFilterStringTillEnd() === dateFilter)

      let isMonthFilter = false
      if (!isDateValid) {
        let [start, end] = dateFilter.split(" to ")
        start = parseDateToCurrentTimezone(start.split(" ")[0], "yyyy-MM-dd")
        end = parseDateToCurrentTimezone(end.split(" ")[0], "yyyy-MM-dd")
        isMonthFilter = (getDate(start) === 1 && isLastDayOfMonth(end))
      }

      isDateValid = isDateValid || isMonthFilter

      console.log({ isDateValid, isMonthFilter })

      const filters = Object.entries(queryResponse.applied_filters)
      const isJobFiltersApplied = filters.filter(([key]) => !NOT_JOB_FIELDS.includes(key)).some(([_, value]) => !!value?.value)
      return isDateValid && (!isJobFiltersApplied)
    })()

    console.log("Budget displayed", shouldDisplayBudget)

    configs = { ...configs, shouldDisplayBudget, isWeekly };

    let triggerFilters = null
    if (!!configs?.timeFilter) {
      triggerFilters = {
        timeFilter: queryResponse.applied_filters[configs.timeFilterTargetKey]?.[configs.timeFilterValueKey]
      };
    }

    console.log("Trigger filters in spend prediction widget", triggerFilters)

    const uiConfig = getPixelConfig(queryResponse);

    console.log("uiConfig in Spend prediction widget", uiConfig);

    // Finally update the state with our new data
    this.chart = ReactDOM.render(
      <div style={{ width: "100%", height: "100%" }}>
        <FontStyles />
        <GlobalStyle />
        <SpendTrendsWidget
          data={data}
          config={configs}
          uiConfig={uiConfig}
          triggerFilters={triggerFilters}
          onTriggerLocalFilter={(option) => {
            onTriggerLocalFilter.call(this, option)
          }}
        />
      </div>,
      this._textElement
    );

    // We are done rendering! Let Looker know.
    done();
  },
});
