import React from 'react'
import ReactDOM from 'react-dom'
import MainSummaryWidget from '.';
const summaryData=[
  {name:'Clients',value:100000,icon:'Clients'},
  {name:'Campaigns',value:100000,icon:'Campaigns'},
  {name:'Jobs',value:100000,icon:'TotalJobs'},
  {name:'Sponsored Jobs',value:100000,icon:'SponsoredJobs'},
  {name:'Job groups',value:100000,icon:'JobGroups'},
]



looker.plugins.visualizations.add({
  // Id and Label are legacy properties that no longer have any function besides documenting
  // what the visualization used to have. The properties are now set via the manifest
  // form within the admin/visualizations page of Looker
  id: "react_test",
  label: "React Test",
  options: {
    font_size: {
      type: "string",
      label: "Font Size",
      values: [
        {"Large": "large"},
        {"Small": "small"}
      ],
      display: "radio",
      default: "large"
    }
  },
  // Set up the initial state of the visualization
  create: function(element, config) {

    // Insert a <style> tag with some styles we'll use later.
    element.innerHTML = `
      <style>
        .hello-world-vis {
          /* Vertical centering */
          height: 100%;
          display: flex;
          flex-direction: column;
          justify-content: center;
          text-align: center;
        }
        .hello-world-text-large {
          font-size: 72px;
        }
        .hello-world-text-small {
          font-size: 18px;
        }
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
      <MainSummaryWidget data={summaryData}></MainSummaryWidget>,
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
      <MainSummaryWidget data={summaryData}></MainSummaryWidget>,
      this._textElement
    );

    // We are done rendering! Let Looker know.
    done()
  }
});
