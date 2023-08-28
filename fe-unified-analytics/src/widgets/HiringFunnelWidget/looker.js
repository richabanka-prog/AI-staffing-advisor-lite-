import React from 'react'
import ReactDOM from 'react-dom'
import HiringFunnelWidget from '.';

import { FontStyles, GlobalStyle } from "../../styles/GlobalStyles";

import { HIRING_FUNNEL_CONFIG_HOME, HIRING_FUNNEL_CONFIG_VIEW_MORE } from '../../constants/AppConstants';
import { onViewMore } from '../../Filters';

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
      default: JSON.stringify(HIRING_FUNNEL_CONFIG_HOME)
    }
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
      <HiringFunnelWidget config={HIRING_FUNNEL_CONFIG_HOME} />,
      this._textElement
    );

  },
  // Render in response to the data or settings changing
  updateAsync: function (data, element, config, queryResponse, details, done) {

    // Clear any errors from previous updates
    this.clearErrors();

    // Throw some errors and exit if the shape of the data isn't what this chart needs
    if (queryResponse.fields.dimensions.length == 0) {
      console.log('dimensions error');
      // this.addError({ title: "No Dimensions", message: "This chart requires dimensions." });
      // return;
    }

    // Set the size to the user-selected size
    if (config.font_size == "small") {
      this._textElement.className = "hello-world-text-small";
    } else {
      this._textElement.className = "hello-world-text-large";
    }

    console.log("data hiring funnel >>>>>>", data);

    console.log("query response hiring funnel", queryResponse);
    const viewMoreDisabled = (() => {
      if (!queryResponse.applied_filters["hiring_funnel.agency_id"].value) return true
      if (!queryResponse.applied_filters["hiring_funnel.client_id"].value) return true;
      return false
    })()
    console.log("View more disabled hiring funnel", viewMoreDisabled)
    let configs = null;
    if (config.filtersConfig) {
      configs = { ...JSON.parse(config.filtersConfig), viewMoreDisabled: false }
    }
    console.log('config in hiring funnel', configs)


    // Finally update the state with our new data
    this.chart = ReactDOM.render(
      <div style={{ width: '100%' }}>
        <FontStyles />
        <GlobalStyle />
        <HiringFunnelWidget data={[
          {
            "hiring_funnel.metric": {
              value: "Clicks",
            },
            "hiring_funnel.metric_org": {
              value: "CLICK",
            },
            "hiring_funnel.cdspend": {
              value: 0.1,
            },
            "hiring_funnel.value": {
              value: 1,
            },
            filter_order: {
              rendered: "1",
              value: 1,
            },
            drop_from_previous: {
              rendered: "null",
              value: null,
            },
            conversion_from_prev: {
              rendered: "",
              value: null,
            },
            cost_per_event: {
              rendered: "10.00%",
              value: 0.1,
            },
            lower_metric: {
              rendered: "Clicks",
              value: "Clicks",
            },
          },
          {
            "hiring_funnel.metric": {
              value: "Apply Starts",
            },
            "hiring_funnel.metric_org": {
              value: "APPLY_START",
              filterable_value: '"APPLY_START"',
            },
            "hiring_funnel.cdspend": {
              value: 0.1,
            },
            "hiring_funnel.value": {
              value: 14,
            },
            filter_order: {
              rendered: "2",
              value: 2,
            },
            drop_from_previous: {
              rendered: "No",
              value: "No",
            },
            conversion_from_prev: {
              rendered: "1,400.00%",
              value: 14,
            },
            cost_per_event: {
              rendered: "0.71%",
              value: 0.0071428571428571435,
            },
            lower_metric: {
              rendered: "Apply Starts",
              value: "Apply Starts",
            },
          },
          {
            "hiring_funnel.metric": {
              value: "Applies",
            },
            "hiring_funnel.metric_org": {
              value: "APPLY",
            },
            "hiring_funnel.cdspend": {
              value: 0.1,
            },
            "hiring_funnel.value": {
              value: 8,
            },
            filter_order: {
              rendered: "3",
              value: 3,
            },
            drop_from_previous: {
              rendered: "42.86%",
              value: "42.86%",
            },
            conversion_from_prev: {
              rendered: "57.14%",
              value: 0.5714285714285714,
            },
            cost_per_event: {
              rendered: "1.25%",
              value: 0.0125,
            },
            lower_metric: {
              rendered: "Applies",
              value: "Applies",
            },
          },
          {
            "hiring_funnel.metric": {
              value: "Hires",
            },
            "hiring_funnel.metric_org": {
              value: "HIRE",
            },
            "hiring_funnel.cdspend": {
              value: 0.1,
            },
            "hiring_funnel.value": {
              value: 2,
            },
            filter_order: {
              rendered: "10",
              value: 10,
            },
            drop_from_previous: {
              rendered: "75%",
              value: "75%",
            },
            conversion_from_prev: {
              rendered: "25.00%",
              value: 0.25,
            },
            cost_per_event: {
              rendered: "5.00%",
              value: 0.05,
            },
            lower_metric: {
              rendered: "Hires",
              value: "Hires",
            },
          },
        ]} config={{
          showTitle: true,
          title: "Hiring funnel",
          viewMore: true,
          dataConfig: {
            titleTargetKey: "lower_metric",
            titleValueKey: "value",
            statTargetKey: "hiring_funnel.value",
            statValueKey: "value",
            dropTargetKey: "drop_from_previous",
            dropValueKey: "rendered",
          },
          viewMoreDisabled: true,
        }} onViewMore={onViewMore} />
      </div>,
      this._textElement
    );

    // We are done rendering! Let Looker know.
    done()
  }
});
