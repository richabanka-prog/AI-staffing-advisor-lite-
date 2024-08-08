export const CONVERSION_FUNNEL_CONFIG = {
  showTitle: true,
  title: "Conversion funnel",
  viewMore: false,
  optionSelection: true,
  dataConfig: {
    titleTargetKey: "conversion_funnel.metric",
    titleValueKey: "value",
    statTargetKey: "conversion_funnel.value",
    statValueKey: "value",
    dropTargetKey: "conversion_funnel.drop_from_prev_state",
    dropValueKey: "rendered",
  },
  filterTargets: [
    {
      name: "options",
      target: "conversion_funnel.sources",
      value: "value",
    },
    {
      name: "selection",
      target: "conversion_funnel.utm_source",
      value: "value",
    },
  ],
  filterUpdateKey: "conversion_funnel.utm_source",
  optionsListKey: "options",
  selectionKey: "selection",
  optionIdKey: "key",
  optionValueKey: "display",
  defaultOptionKey: "-NULL",
  defaultOptionDisplay: "All sources",
  showFirstFunnelLevelCheckbox: true,
  showFirstFunnelLevelLabel: "Start from job details"
};

export const CONVERSION_FUNNEL_DATA = [
  {
      "conversion_funnel.sortBy": {
          "value": 0
      },
      "conversion_funnel.metric": {
          "value": "Career Site Visit"
      },
      "conversion_funnel.value": {
          "value": 1153,
          "rendered": "1,153"
      },
      "conversion_funnel.conversion_from_previous_state": {
          "value": null,
          "filterable_value": "NULL"
      },
      "conversion_funnel.drop_from_prev_state": {
          "value": null,
          "filterable_value": "NULL"
      }
  },
  {
      "conversion_funnel.sortBy": {
          "value": 1
      },
      "conversion_funnel.metric": {
          "value": "Job Page Visit"
      },
      "conversion_funnel.value": {
          "value": 517
      },
      "conversion_funnel.conversion_from_previous_state": {
          "value": 0.448395,
          "rendered": "44.84%"
      },
      "conversion_funnel.drop_from_prev_state": {
          "value": "55.16%",
          "filterable_value": "\"55.16%\""
      }
  },
  {
      "conversion_funnel.sortBy": {
          "value": 2
      },
      "conversion_funnel.metric": {
          "value": "Apply Started"
      },
      "conversion_funnel.value": {
          "value": 240
      },
      "conversion_funnel.conversion_from_previous_state": {
          "value": 0.464217,
          "rendered": "46.42%"
      },
      "conversion_funnel.drop_from_prev_state": {
          "value": "53.58%",
          "filterable_value": "\"53.58%\""
      }
  },
  {
      "conversion_funnel.sortBy": {
          "value": 3
      },
      "conversion_funnel.metric": {
          "value": "Apply Finished"
      },
      "conversion_funnel.value": {
          "value": 176
      },
      "conversion_funnel.conversion_from_previous_state": {
          "value": 0.733333,
          "rendered": "73.33%"
      },
      "conversion_funnel.drop_from_prev_state": {
          "value": "26.67%",
          "filterable_value": "\"26.67%\""
      }
  },
  {
      "conversion_funnel.sortBy": {
          "value": 4
      },
      "conversion_funnel.metric": {
          "value": "Hired"
      },
      "conversion_funnel.value": {
          "value": 0
      },
      "conversion_funnel.conversion_from_previous_state": {
          "value": 0,
          "rendered": "0.00%"
      },
      "conversion_funnel.drop_from_prev_state": {
          "value": "100.00%",
          "filterable_value": "\"100.00%\""
      }
  }
]