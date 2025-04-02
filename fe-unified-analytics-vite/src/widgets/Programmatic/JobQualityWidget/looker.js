import React from 'react'
import ReactDOM from 'react-dom'
import JobQualityWidget from '.';

import { FontStyles, GlobalStyle } from "../../../styles/GlobalStyles";
import { JOB_QUALITY_CONFIG } from '../../../configs/Programmatic/JobQuality';
import { onViewMoreJobQuality } from '../../../helpers/eventHandler';

looker.plugins.visualizations.add({
  id: "react_test",
  label: "React Test",
  options: {
    filtersConfig: {
      type: "string",
      label: "Filters",
      display: "text",
      default: JSON.stringify(JOB_QUALITY_CONFIG)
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
    container.style.height = "100%"

    // Create an element to contain the text.
    this._textElement = container.appendChild(document.createElement("div"));
    this._textElement.setAttribute("id", "chart");
    this._textElement.style.height = "100%"

    // Render to the target element
    this.chart = ReactDOM.render(
      <JobQualityWidget config={JOB_QUALITY_CONFIG} />,
      this._textElement
    );

  },
  updateAsync: function (data, element, config, queryResponse, details, done) {
    this.clearErrors();

    if (config.font_size == "small") {
      this._textElement.className = "hello-world-text-small";
    } else {
      this._textElement.className = "hello-world-text-large";
    }

    console.log("query response in job quality widget", queryResponse);
    console.log("data in job quality widget", data);

    const viewMoreDisabled = (() => {
      if (
        !queryResponse.applied_filters["sub_accounts.account_id"]?.value ||
        !queryResponse.applied_filters["sub_accounts.sub_account_id"]?.value ||
        !queryResponse.applied_filters["job_quality.client_id"]?.value
      ) return true
      return false
    })()

    let configs = null;
    if (config.filtersConfig) {
      configs = { ...JSON.parse(config.filtersConfig), viewMoreDisabled }
    }
    console.log('configs in job quality widget', configs)

    const uiConfig =
      queryResponse.applied_filters?.["job_quality.pixel_config"]?.value;

    console.log("uiConfig in job quality widget", uiConfig);

    this.chart = ReactDOM.render(
      <div style={{ width: '100%', height: "100%" }}>
        <FontStyles />
        <GlobalStyle />
        <JobQualityWidget
          data={data}
          config={configs}
          uiConfig={uiConfig}
          onViewMore={onViewMoreJobQuality}
        />
      </div>,
      this._textElement
    );

    done()
  }
});
