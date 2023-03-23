import React from 'react'
import ReactDOM from 'react-dom'
import SpendTrendsWidget from '.';
const spendData=[
  {
    Date: { value: "2023-01-01" },
    max_date: { value: "2023-01-07" },
    spend: { value: 10000 },
    cumulative_spend: { value: 10000 },
    budget_cap: { value: 150000 },
  },
  {
    Date: { value: "2023-01-02" },
    max_date: { value: "2023-01-07" },
    spend: { value: 10000 },
    cumulative_spend: { value: 30000 },
    budget_cap: { value: 150000 },
  },
  {
    Date: { value: "2023-01-03" },
    max_date: { value: "2023-01-07" },
    spend: { value: 10000 },
    cumulative_spend: { value: 60000 },
    budget_cap: { value: 150000 },
  },
  {
    Date: { value: "2023-01-04" },
    max_date: { value: "2023-01-07" },
    spend: { value: 10000 },
    cumulative_spend: { value: 70000 },
    budget_cap: { value: 150000 },
  },
  {
    Date: { value: "2023-01-05" },
    max_date: { value: "2023-01-07" },
    spend: { value: 10000 },
    cumulative_spend: { value: 100000 },
    budget_cap: { value: 150000 },
  },
  {
    Date: { value: "2023-01-06" },
    max_date: { value: "2023-01-07" },
    spend: { value: 10000 },
    cumulative_spend: { value: 150000 },
    budget_cap: { value: 150000 },
  },
  {
    Date: { value: "2023-01-07" },
    max_date: { value: "2023-01-07" },
    spend: { value: 10000 },
    cumulative_spend: { value: 180000 },
    budget_cap: { value: 150000 },
  },
  {
    Date: { value: "2023-01-08" },
    max_date: { value: "2023-01-07" },
    spend: { value: 10000 },
    cumulative_spend: { value: 210000 },
    budget_cap: { value: 150000 },
  },
  {
    Date: { value: "2023-01-09" },
    max_date: { value: "2023-01-07" },
    spend: { value: 10000 },
    cumulative_spend: { value: 240000 },
    budget_cap: { value: 150000 },
  },
  {
    Date: { value: "2023-01-10" },
    max_date: { value: "2023-01-07" },
    spend: { value: 10000 },
    cumulative_spend: { value: 270000 },
    budget_cap: { value: 150000 },
  }
]



looker.plugins.visualizations.add({
  // Id and Label are legacy properties that no longer have any function besides documenting
  // what the visualization used to have. The properties are now set via the manifest
  // form within the admin/visualizations page of Looker
  id: "react_test",
  label: "React Test",
  options: {
    
  },
  // Set up the initial state of the visualization
  create: function(element, config) {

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
      <SpendTrendsWidget data={spendData}></SpendTrendsWidget>,
      this._textElement
    );

  },
  // Render in response to the data or settings changing
  updateAsync: function(data, element, config, queryResponse, details, done) {
    console.log("this ......",this)
  
    // Clear any errors from previous updates
    this.clearErrors();

    // Throw some errors and exit if the shape of the data isn't what this chart needs
    if (queryResponse.fields.dimensions.length == 0) {
      this.addError({title: "No Dimensions", message: "This chart requires dimensions."});
      return;
    }

    // Set the size to the user-selected size
    if (config.font_size == "small") {
      this._textElement.className = "hello-world-text-small";
    } else {
      this._textElement.className = "hello-world-text-large";
    }

    // Grab the first cell of the data
    let firstRow = data[0];
    const firstCell = firstRow[queryResponse.fields.dimensions[0].name].value;
    console.log("data >>>>>>",data);

    // Finally update the state with our new data
    this.chart = ReactDOM.render(
      <SpendTrendsWidget data={spendData}></SpendTrendsWidget>,
      this._textElement
    );

    // We are done rendering! Let Looker know.
    done()
  }
});
