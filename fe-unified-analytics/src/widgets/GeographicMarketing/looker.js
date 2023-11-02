import React from "react";
import ReactDOM from "react-dom";
import GeographicMarketingWidget from ".";

import { FontStyles, GlobalStyle } from "../../styles/GlobalStyles";
import { onFilterChangeInViewMore, onViewMore } from '../../Filters';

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
      default: JSON.stringify({
        "showTitle": true,
        "title": "MSA map",
        "optionSelection": false,
        "countrySelection": false,
        "countryTargetKey": "view_normalised_tracking_event.joveo_country",
        "countryValueKey": "value",
        "stateTargetKey": "csr_sheet6.msa_name",
        "stateValueKey": "value",
        "hcTargetKey": "view_normalised_tracking_event.hc_key",
        "hcValueKey": "value",
        "metricTargetKey": "csr_sheet6.easy_apply",
        "metricValueKey": "value",
        "countryFilter": false,
        "metrics": [
          {
            "display": "Easy apply",
            "key": "csr_sheet6.easy_apply"
          },
          {
            "display": "1-page apply",
            "key": "csr_sheet6.1page_apply"
          },
          {
            "display": "2-page apply",
            "key": "csr_sheet6.2page_apply"
          },
          {
            "display": "3-page apply",
            "key": "csr_sheet6.3page_apply"
          },
          {
            "display": "4-page apply",
            "key": "csr_sheet6.4page_apply"
          },
          {
            "display": "5 or more",
            "key": "csr_sheet6.5_or_more"
          }
        ],
        "viewMore": false
      }),
    },
  },
  // Set up the initial state of the visualization
  create: function (element, config) {
    // Insert a <style> tag with some styles we'll use later.
    element.innerHTML = `
      <style>
      </style>
    `;

    console.log("Geographic Distribution initial run")

    // Create a container element to let us center the text.
    let container = element.appendChild(document.createElement("div"));
    container.className = "hello-world-vis";

    // Create an element to contain the text.
    this._textElement = container.appendChild(document.createElement("div"));
    this._textElement.setAttribute("id", "chart");

    // Render to the target element
    this.chart = ReactDOM.render(
      <GeographicMarketingWidget config={{
        "showTitle": true,
        "title": "MSA map",
        "optionSelection": false,
        "countrySelection": false,
        "countryTargetKey": "view_normalised_tracking_event.joveo_country",
        "countryValueKey": "value",
        "stateTargetKey": "csr_sheet6.msa_name",
        "stateValueKey": "value",
        "hcTargetKey": "view_normalised_tracking_event.hc_key",
        "hcValueKey": "value",
        "metricTargetKey": "csr_sheet6.easy_apply",
        "metricValueKey": "value",
        "countryFilter": false,
        "metrics": [
          {
            "display": "Easy apply",
            "key": "csr_sheet6.easy_apply"
          },
          {
            "display": "1-page apply",
            "key": "csr_sheet6.1page_apply"
          },
          {
            "display": "2-page apply",
            "key": "csr_sheet6.2page_apply"
          },
          {
            "display": "3-page apply",
            "key": "csr_sheet6.3page_apply"
          },
          {
            "display": "4-page apply",
            "key": "csr_sheet6.4page_apply"
          },
          {
            "display": "5 or more",
            "key": "csr_sheet6.5_or_more"
          }
        ],
        "viewMore": false
      }} />,
      this._textElement
    );
  },
  // Render in response to the data or settings changing
  updateAsync: function (data, element, config, queryResponse, details, done) {
    // Clear any errors from previous updates
    this.clearErrors();
    console.log("filters", config);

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

    console.time("Geographic Distribution update run")

    console.log("data geographic distribution >>>>>>", data);
    let configs = null;
    if (config.filtersConfig) {
      configs = JSON.parse(config.filtersConfig);
    }
    console.log("config in geographic distribution", configs);

    console.log("query response in geographic distribution", queryResponse)
    let filters = null
    if (queryResponse?.applied_filters) {
      filters = configs?.lookerFilters?.reduce((acc, item) => ({ ...acc, [item.key]: queryResponse.applied_filters?.[item.filterTargetKey]?.[item.filterValueKey] }), {})
      if (!!queryResponse?.fields?.measures) {
        filters = { ...filters, metric: queryResponse.fields.measures[0].label }
      }
    }

    console.log("filters in geographic distribution", filters)
    // Finally update the state with our new data
    this.chart = ReactDOM.render(
      <div style={{ width: "100%" }}>
        <FontStyles />
        <GlobalStyle />
        <GeographicMarketingWidget
          data={data}
          config={configs}
          filters={filters}
          onViewMore={onViewMore}
          onCountryChange={onFilterChangeInViewMore}
        />
      </div>,
      this._textElement
    );

    // We are done rendering! Let Looker know.
    done();
  },
});
