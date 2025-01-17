export const GEOGRAPHIC_DISTRIBUTION_CONFIG = {
  "showTitle": true,
  "title": "Geographic",
  "optionSelection": true,
  "countrySelection": true,
  "countryTargetKey": "career_site_events.event_country",
  "countryValueKey": "value",
  "stateTargetKey": "career_site_events.event_state",
  "stateValueKey": "value",
  "hcTargetKey": "career_site_events.hc_key",
  "hcValueKey": "value",
  "viewMore": false,
  "showLegends": true,
  "isPrevCurrent": true,
  "prevCurrentTargetKey": "career_site_events.prev_current",
  "prevCurrentValueKey": "value",
  "progressBarColor": "#3F51B5",
  "showBanner": true,
  "legendsTableColumns": [
      {
          "display": "State",
          "filterType": "normal",
          "targetKey": "career_site_events.event_state",
          "valueKey": "value",
          "type": "string",
          "columnWidth": "20%",
          "textAlign": "left"
      },
      {
          "display": "dynamicTitle",
          "filterType": "metricFilter",
          "targetKey": "targetKey",
          "valueKey": "valueKey",
          "type": "number",
          "isProgressValue": true,
          "columnWidth": "50%",
          "textAlign": "right"
      },
      {
          "display": "Trend",
          "filterType": "metricFilter",
          "targetKey": "diffTargetKey",
          "valueKey": "diffValueKey",
          "type": "diff",
          "diffType": "percentage",
          "columnWidth": "30%",
          "textAlign": "right"
      }
  ],
  "options": [
      {
          "targetKey": "traffic_and_reach.unique_visitors",
          "valueKey": "value",
          "display": "Unique visitors",
          "diffTargetKey": "career_site_events.unique_visitors_diff",
          "diffValueKey": "value"
      },
      {
          "targetKey": "traffic_and_reach.total_visitors",
          "valueKey": "value",
          "display": "Total visitors",
          "diffTargetKey": "career_site_events.total_visitors_diff",
          "diffValueKey": "value"
      },
      {
          "targetKey": "traffic_and_reach.new_visitors",
          "valueKey": "value",
          "display": "New visitors",
          "diffTargetKey": "career_site_events.new_visitors_diff",
          "diffValueKey": "value"
      },
      {
          "targetKey": "traffic_and_reach.returning_visitors",
          "valueKey": "value",
          "display": "Returning visitors",
          "diffTargetKey": "career_site_events.returning_visitors_diff",
          "diffValueKey": "value"
      }
  ],
  "chartHeight": 280
}

export const GEOGRAPHIC_DISTRIBUTION_DATA = [
  {
      "career_site_events.prev_current": {
          "value": "Previous"
      },
      "career_site_events.event_country": {
          "value": "United Kingdom"
      },
      "career_site_events.event_state": {
          "value": "Scotland"
      },
      "career_site_events.hc_key": {
          "value": "gb-sct",
          "filterable_value": "\"gb-sct\""
      },
      "traffic_and_reach.unique_visitors": {
          "value": 1,
          "filterable_value": "1.0"
      },
      "career_site_events.unique_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.total_visitors": {
          "value": 2,
          "filterable_value": "2.0"
      },
      "career_site_events.total_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.new_visitors": {
          "value": 1,
          "filterable_value": "1.0"
      },
      "career_site_events.new_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.returning_visitors": {
          "value": 1,
          "filterable_value": "1.0"
      },
      "career_site_events.returning_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      }
  },
  {
      "career_site_events.prev_current": {
          "value": "Previous"
      },
      "career_site_events.event_country": {
          "value": "Saudi Arabia"
      },
      "career_site_events.event_state": {
          "value": "Eastern Province"
      },
      "career_site_events.hc_key": {
          "value": "sa-sh",
          "filterable_value": "\"sa-sh\""
      },
      "traffic_and_reach.unique_visitors": {
          "value": 1,
          "filterable_value": "1.0"
      },
      "career_site_events.unique_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.total_visitors": {
          "value": 2,
          "filterable_value": "2.0"
      },
      "career_site_events.total_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.new_visitors": {
          "value": 1,
          "filterable_value": "1.0"
      },
      "career_site_events.new_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.returning_visitors": {
          "value": 1,
          "filterable_value": "1.0"
      },
      "career_site_events.returning_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      }
  },
  {
      "career_site_events.prev_current": {
          "value": "Previous"
      },
      "career_site_events.event_country": {
          "value": "India"
      },
      "career_site_events.event_state": {
          "value": "Karnataka"
      },
      "career_site_events.hc_key": {
          "value": "in-ka",
          "filterable_value": "\"in-ka\""
      },
      "traffic_and_reach.unique_visitors": {
          "value": 8,
          "filterable_value": "8.0"
      },
      "career_site_events.unique_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.total_visitors": {
          "value": 19,
          "filterable_value": "19.0"
      },
      "career_site_events.total_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.new_visitors": {
          "value": 2,
          "filterable_value": "2.0"
      },
      "career_site_events.new_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.returning_visitors": {
          "value": 11,
          "filterable_value": "11.0"
      },
      "career_site_events.returning_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      }
  },
  {
      "career_site_events.prev_current": {
          "value": "Previous"
      },
      "career_site_events.event_country": {
          "value": "Australia"
      },
      "career_site_events.event_state": {
          "value": "New South Wales"
      },
      "career_site_events.hc_key": {
          "value": "au-nsw",
          "filterable_value": "\"au-nsw\""
      },
      "traffic_and_reach.unique_visitors": {
          "value": 1,
          "filterable_value": "1.0"
      },
      "career_site_events.unique_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.total_visitors": {
          "value": 2,
          "filterable_value": "2.0"
      },
      "career_site_events.total_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.new_visitors": {
          "value": 1,
          "filterable_value": "1.0"
      },
      "career_site_events.new_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.returning_visitors": {
          "value": 1,
          "filterable_value": "1.0"
      },
      "career_site_events.returning_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      }
  },
  {
      "career_site_events.prev_current": {
          "value": "Previous"
      },
      "career_site_events.event_country": {
          "value": "Philippines"
      },
      "career_site_events.event_state": {
          "value": "Metro Manila"
      },
      "career_site_events.hc_key": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.unique_visitors": {
          "value": 1,
          "filterable_value": "1.0"
      },
      "career_site_events.unique_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.total_visitors": {
          "value": 1,
          "filterable_value": "1.0"
      },
      "career_site_events.total_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.new_visitors": {
          "value": 1,
          "filterable_value": "1.0"
      },
      "career_site_events.new_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.returning_visitors": {
          "value": 0,
          "filterable_value": "0.0"
      },
      "career_site_events.returning_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      }
  },
  {
      "career_site_events.prev_current": {
          "value": "Previous"
      },
      "career_site_events.event_country": {
          "value": "India"
      },
      "career_site_events.event_state": {
          "value": "Andhra Pradesh"
      },
      "career_site_events.hc_key": {
          "value": "in-ap",
          "filterable_value": "\"in-ap\""
      },
      "traffic_and_reach.unique_visitors": {
          "value": 0,
          "filterable_value": "0.0"
      },
      "career_site_events.unique_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.total_visitors": {
          "value": 0,
          "filterable_value": "0.0"
      },
      "career_site_events.total_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.new_visitors": {
          "value": 0,
          "filterable_value": "0.0"
      },
      "career_site_events.new_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.returning_visitors": {
          "value": 0,
          "filterable_value": "0.0"
      },
      "career_site_events.returning_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      }
  },
  {
      "career_site_events.prev_current": {
          "value": "Previous"
      },
      "career_site_events.event_country": {
          "value": "Pakistan"
      },
      "career_site_events.event_state": {
          "value": "Islamabad"
      },
      "career_site_events.hc_key": {
          "value": "pk-is",
          "filterable_value": "\"pk-is\""
      },
      "traffic_and_reach.unique_visitors": {
          "value": 1,
          "filterable_value": "1.0"
      },
      "career_site_events.unique_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.total_visitors": {
          "value": 2,
          "filterable_value": "2.0"
      },
      "career_site_events.total_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.new_visitors": {
          "value": 1,
          "filterable_value": "1.0"
      },
      "career_site_events.new_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.returning_visitors": {
          "value": 1,
          "filterable_value": "1.0"
      },
      "career_site_events.returning_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      }
  },
  {
      "career_site_events.prev_current": {
          "value": "Previous"
      },
      "career_site_events.event_country": {
          "value": "Canada"
      },
      "career_site_events.event_state": {
          "value": "Nova Scotia"
      },
      "career_site_events.hc_key": {
          "value": "ca-ns",
          "filterable_value": "\"ca-ns\""
      },
      "traffic_and_reach.unique_visitors": {
          "value": 181,
          "filterable_value": "181.0"
      },
      "career_site_events.unique_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.total_visitors": {
          "value": 343,
          "filterable_value": "343.0"
      },
      "career_site_events.total_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.new_visitors": {
          "value": 149,
          "filterable_value": "149.0"
      },
      "career_site_events.new_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.returning_visitors": {
          "value": 162,
          "filterable_value": "162.0"
      },
      "career_site_events.returning_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      }
  },
  {
      "career_site_events.prev_current": {
          "value": "Previous"
      },
      "career_site_events.event_country": {
          "value": "Canada"
      },
      "career_site_events.event_state": {
          "value": "Manitoba"
      },
      "career_site_events.hc_key": {
          "value": "ca-mb",
          "filterable_value": "\"ca-mb\""
      },
      "traffic_and_reach.unique_visitors": {
          "value": 336,
          "filterable_value": "336.0"
      },
      "career_site_events.unique_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.total_visitors": {
          "value": 687,
          "filterable_value": "687.0"
      },
      "career_site_events.total_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.new_visitors": {
          "value": 250,
          "filterable_value": "250.0"
      },
      "career_site_events.new_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.returning_visitors": {
          "value": 351,
          "filterable_value": "351.0"
      },
      "career_site_events.returning_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      }
  },
  {
      "career_site_events.prev_current": {
          "value": "Previous"
      },
      "career_site_events.event_country": {
          "value": "India"
      },
      "career_site_events.event_state": {
          "value": "Telangana"
      },
      "career_site_events.hc_key": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.unique_visitors": {
          "value": 12,
          "filterable_value": "12.0"
      },
      "career_site_events.unique_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.total_visitors": {
          "value": 46,
          "filterable_value": "46.0"
      },
      "career_site_events.total_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.new_visitors": {
          "value": 4,
          "filterable_value": "4.0"
      },
      "career_site_events.new_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.returning_visitors": {
          "value": 34,
          "filterable_value": "34.0"
      },
      "career_site_events.returning_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      }
  },
  {
      "career_site_events.prev_current": {
          "value": "Previous"
      },
      "career_site_events.event_country": {
          "value": "Canada"
      },
      "career_site_events.event_state": {
          "value": "Ontario"
      },
      "career_site_events.hc_key": {
          "value": "ca-on",
          "filterable_value": "\"ca-on\""
      },
      "traffic_and_reach.unique_visitors": {
          "value": 4184,
          "rendered": "4,184",
          "filterable_value": "4184.0"
      },
      "career_site_events.unique_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.total_visitors": {
          "value": 8229,
          "rendered": "8,229",
          "filterable_value": "8229.0"
      },
      "career_site_events.total_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.new_visitors": {
          "value": 3409,
          "rendered": "3,409",
          "filterable_value": "3409.0"
      },
      "career_site_events.new_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.returning_visitors": {
          "value": 4045,
          "rendered": "4,045",
          "filterable_value": "4045.0"
      },
      "career_site_events.returning_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      }
  },
  {
      "career_site_events.prev_current": {
          "value": "Previous"
      },
      "career_site_events.event_country": {
          "value": "Canada"
      },
      "career_site_events.event_state": {
          "value": "Saskatchewan"
      },
      "career_site_events.hc_key": {
          "value": "ca-sk",
          "filterable_value": "\"ca-sk\""
      },
      "traffic_and_reach.unique_visitors": {
          "value": 297,
          "filterable_value": "297.0"
      },
      "career_site_events.unique_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.total_visitors": {
          "value": 586,
          "filterable_value": "586.0"
      },
      "career_site_events.total_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.new_visitors": {
          "value": 235,
          "filterable_value": "235.0"
      },
      "career_site_events.new_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.returning_visitors": {
          "value": 289,
          "filterable_value": "289.0"
      },
      "career_site_events.returning_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      }
  },
  {
      "career_site_events.prev_current": {
          "value": "Previous"
      },
      "career_site_events.event_country": {
          "value": "Peru"
      },
      "career_site_events.event_state": {
          "value": "Lima Province"
      },
      "career_site_events.hc_key": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.unique_visitors": {
          "value": 1,
          "filterable_value": "1.0"
      },
      "career_site_events.unique_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.total_visitors": {
          "value": 2,
          "filterable_value": "2.0"
      },
      "career_site_events.total_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.new_visitors": {
          "value": 1,
          "filterable_value": "1.0"
      },
      "career_site_events.new_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.returning_visitors": {
          "value": 1,
          "filterable_value": "1.0"
      },
      "career_site_events.returning_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      }
  },
  {
      "career_site_events.prev_current": {
          "value": "Previous"
      },
      "career_site_events.event_country": {
          "value": "United States"
      },
      "career_site_events.event_state": {
          "value": "Oregon"
      },
      "career_site_events.hc_key": {
          "value": "us-or",
          "filterable_value": "\"us-or\""
      },
      "traffic_and_reach.unique_visitors": {
          "value": 27,
          "filterable_value": "27.0"
      },
      "career_site_events.unique_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.total_visitors": {
          "value": 27,
          "filterable_value": "27.0"
      },
      "career_site_events.total_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.new_visitors": {
          "value": 27,
          "filterable_value": "27.0"
      },
      "career_site_events.new_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.returning_visitors": {
          "value": 0,
          "filterable_value": "0.0"
      },
      "career_site_events.returning_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      }
  },
  {
      "career_site_events.prev_current": {
          "value": "Previous"
      },
      "career_site_events.event_country": {
          "value": "Belgium"
      },
      "career_site_events.event_state": {
          "value": "Brussels Capital"
      },
      "career_site_events.hc_key": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.unique_visitors": {
          "value": 2,
          "filterable_value": "2.0"
      },
      "career_site_events.unique_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.total_visitors": {
          "value": 2,
          "filterable_value": "2.0"
      },
      "career_site_events.total_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.new_visitors": {
          "value": 2,
          "filterable_value": "2.0"
      },
      "career_site_events.new_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.returning_visitors": {
          "value": 0,
          "filterable_value": "0.0"
      },
      "career_site_events.returning_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      }
  },
  {
      "career_site_events.prev_current": {
          "value": "Previous"
      },
      "career_site_events.event_country": {
          "value": "Canada"
      },
      "career_site_events.event_state": {
          "value": "Alberta"
      },
      "career_site_events.hc_key": {
          "value": "ca-ab",
          "filterable_value": "\"ca-ab\""
      },
      "traffic_and_reach.unique_visitors": {
          "value": 1471,
          "rendered": "1,471",
          "filterable_value": "1471.0"
      },
      "career_site_events.unique_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.total_visitors": {
          "value": 2937,
          "rendered": "2,937",
          "filterable_value": "2937.0"
      },
      "career_site_events.total_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.new_visitors": {
          "value": 1159,
          "rendered": "1,159",
          "filterable_value": "1159.0"
      },
      "career_site_events.new_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.returning_visitors": {
          "value": 1466,
          "rendered": "1,466",
          "filterable_value": "1466.0"
      },
      "career_site_events.returning_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      }
  },
  {
      "career_site_events.prev_current": {
          "value": "Previous"
      },
      "career_site_events.event_country": {
          "value": "Pakistan"
      },
      "career_site_events.event_state": {
          "value": "Punjab"
      },
      "career_site_events.hc_key": {
          "value": "pk-pb",
          "filterable_value": "\"pk-pb\""
      },
      "traffic_and_reach.unique_visitors": {
          "value": 1,
          "filterable_value": "1.0"
      },
      "career_site_events.unique_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.total_visitors": {
          "value": 1,
          "filterable_value": "1.0"
      },
      "career_site_events.total_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.new_visitors": {
          "value": 1,
          "filterable_value": "1.0"
      },
      "career_site_events.new_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.returning_visitors": {
          "value": 0,
          "filterable_value": "0.0"
      },
      "career_site_events.returning_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      }
  },
  {
      "career_site_events.prev_current": {
          "value": "Previous"
      },
      "career_site_events.event_country": {
          "value": "Canada"
      },
      "career_site_events.event_state": {
          "value": "Quebec"
      },
      "career_site_events.hc_key": {
          "value": "ca-qc",
          "filterable_value": "\"ca-qc\""
      },
      "traffic_and_reach.unique_visitors": {
          "value": 409,
          "filterable_value": "409.0"
      },
      "career_site_events.unique_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.total_visitors": {
          "value": 756,
          "filterable_value": "756.0"
      },
      "career_site_events.total_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.new_visitors": {
          "value": 365,
          "filterable_value": "365.0"
      },
      "career_site_events.new_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.returning_visitors": {
          "value": 347,
          "filterable_value": "347.0"
      },
      "career_site_events.returning_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      }
  },
  {
      "career_site_events.prev_current": {
          "value": "Previous"
      },
      "career_site_events.event_country": {
          "value": "United States"
      },
      "career_site_events.event_state": {
          "value": "Louisiana"
      },
      "career_site_events.hc_key": {
          "value": "us-la",
          "filterable_value": "\"us-la\""
      },
      "traffic_and_reach.unique_visitors": {
          "value": 1,
          "filterable_value": "1.0"
      },
      "career_site_events.unique_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.total_visitors": {
          "value": 2,
          "filterable_value": "2.0"
      },
      "career_site_events.total_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.new_visitors": {
          "value": 1,
          "filterable_value": "1.0"
      },
      "career_site_events.new_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.returning_visitors": {
          "value": 1,
          "filterable_value": "1.0"
      },
      "career_site_events.returning_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      }
  },
  {
      "career_site_events.prev_current": {
          "value": "Previous"
      },
      "career_site_events.event_country": {
          "value": "Canada"
      },
      "career_site_events.event_state": {
          "value": "New Brunswick"
      },
      "career_site_events.hc_key": {
          "value": "ca-nb",
          "filterable_value": "\"ca-nb\""
      },
      "traffic_and_reach.unique_visitors": {
          "value": 90,
          "filterable_value": "90.0"
      },
      "career_site_events.unique_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.total_visitors": {
          "value": 188,
          "filterable_value": "188.0"
      },
      "career_site_events.total_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.new_visitors": {
          "value": 75,
          "filterable_value": "75.0"
      },
      "career_site_events.new_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.returning_visitors": {
          "value": 98,
          "filterable_value": "98.0"
      },
      "career_site_events.returning_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      }
  },
  {
      "career_site_events.prev_current": {
          "value": "Previous"
      },
      "career_site_events.event_country": {
          "value": "Ukraine"
      },
      "career_site_events.event_state": {
          "value": "Ternopil Oblast"
      },
      "career_site_events.hc_key": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.unique_visitors": {
          "value": 1,
          "filterable_value": "1.0"
      },
      "career_site_events.unique_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.total_visitors": {
          "value": 2,
          "filterable_value": "2.0"
      },
      "career_site_events.total_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.new_visitors": {
          "value": 1,
          "filterable_value": "1.0"
      },
      "career_site_events.new_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.returning_visitors": {
          "value": 1,
          "filterable_value": "1.0"
      },
      "career_site_events.returning_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      }
  },
  {
      "career_site_events.prev_current": {
          "value": "Previous"
      },
      "career_site_events.event_country": {
          "value": "Philippines"
      },
      "career_site_events.event_state": {
          "value": "Central Luzon"
      },
      "career_site_events.hc_key": {
          "value": "ph-ne",
          "filterable_value": "\"ph-ne\""
      },
      "traffic_and_reach.unique_visitors": {
          "value": 1,
          "filterable_value": "1.0"
      },
      "career_site_events.unique_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.total_visitors": {
          "value": 2,
          "filterable_value": "2.0"
      },
      "career_site_events.total_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.new_visitors": {
          "value": 1,
          "filterable_value": "1.0"
      },
      "career_site_events.new_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.returning_visitors": {
          "value": 1,
          "filterable_value": "1.0"
      },
      "career_site_events.returning_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      }
  },
  {
      "career_site_events.prev_current": {
          "value": "Previous"
      },
      "career_site_events.event_country": {
          "value": "United States"
      },
      "career_site_events.event_state": {
          "value": "New Jersey"
      },
      "career_site_events.hc_key": {
          "value": "us-nj",
          "filterable_value": "\"us-nj\""
      },
      "traffic_and_reach.unique_visitors": {
          "value": 2,
          "filterable_value": "2.0"
      },
      "career_site_events.unique_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.total_visitors": {
          "value": 2,
          "filterable_value": "2.0"
      },
      "career_site_events.total_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.new_visitors": {
          "value": 2,
          "filterable_value": "2.0"
      },
      "career_site_events.new_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.returning_visitors": {
          "value": 0,
          "filterable_value": "0.0"
      },
      "career_site_events.returning_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      }
  },
  {
      "career_site_events.prev_current": {
          "value": "Previous"
      },
      "career_site_events.event_country": {
          "value": "Thailand"
      },
      "career_site_events.event_state": {
          "value": "Bangkok"
      },
      "career_site_events.hc_key": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.unique_visitors": {
          "value": 1,
          "filterable_value": "1.0"
      },
      "career_site_events.unique_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.total_visitors": {
          "value": 1,
          "filterable_value": "1.0"
      },
      "career_site_events.total_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.new_visitors": {
          "value": 1,
          "filterable_value": "1.0"
      },
      "career_site_events.new_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.returning_visitors": {
          "value": 0,
          "filterable_value": "0.0"
      },
      "career_site_events.returning_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      }
  },
  {
      "career_site_events.prev_current": {
          "value": "Previous"
      },
      "career_site_events.event_country": {
          "value": "United States"
      },
      "career_site_events.event_state": {
          "value": "Pennsylvania"
      },
      "career_site_events.hc_key": {
          "value": "us-pa",
          "filterable_value": "\"us-pa\""
      },
      "traffic_and_reach.unique_visitors": {
          "value": 4,
          "filterable_value": "4.0"
      },
      "career_site_events.unique_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.total_visitors": {
          "value": 10,
          "filterable_value": "10.0"
      },
      "career_site_events.total_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.new_visitors": {
          "value": 2,
          "filterable_value": "2.0"
      },
      "career_site_events.new_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.returning_visitors": {
          "value": 6,
          "filterable_value": "6.0"
      },
      "career_site_events.returning_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      }
  },
  {
      "career_site_events.prev_current": {
          "value": "Previous"
      },
      "career_site_events.event_country": {
          "value": "Ireland"
      },
      "career_site_events.event_state": {
          "value": "Leinster"
      },
      "career_site_events.hc_key": {
          "value": "ie-mh",
          "filterable_value": "\"ie-mh\""
      },
      "traffic_and_reach.unique_visitors": {
          "value": 6,
          "filterable_value": "6.0"
      },
      "career_site_events.unique_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.total_visitors": {
          "value": 9,
          "filterable_value": "9.0"
      },
      "career_site_events.total_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.new_visitors": {
          "value": 6,
          "filterable_value": "6.0"
      },
      "career_site_events.new_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.returning_visitors": {
          "value": 3,
          "filterable_value": "3.0"
      },
      "career_site_events.returning_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      }
  },
  {
      "career_site_events.prev_current": {
          "value": "Previous"
      },
      "career_site_events.event_country": {
          "value": "Canada"
      },
      "career_site_events.event_state": {
          "value": "British Columbia"
      },
      "career_site_events.hc_key": {
          "value": "ca-bc",
          "filterable_value": "\"ca-bc\""
      },
      "traffic_and_reach.unique_visitors": {
          "value": 1259,
          "rendered": "1,259",
          "filterable_value": "1259.0"
      },
      "career_site_events.unique_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.total_visitors": {
          "value": 2494,
          "rendered": "2,494",
          "filterable_value": "2494.0"
      },
      "career_site_events.total_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.new_visitors": {
          "value": 1029,
          "rendered": "1,029",
          "filterable_value": "1029.0"
      },
      "career_site_events.new_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.returning_visitors": {
          "value": 1235,
          "rendered": "1,235",
          "filterable_value": "1235.0"
      },
      "career_site_events.returning_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      }
  },
  {
      "career_site_events.prev_current": {
          "value": "Previous"
      },
      "career_site_events.event_country": {
          "value": "Morocco"
      },
      "career_site_events.event_state": {
          "value": "Tanger-Tetouan-Al Hoceima",
          "filterable_value": "\"Tanger-Tetouan-Al Hoceima\""
      },
      "career_site_events.hc_key": {
          "value": "ma-to",
          "filterable_value": "\"ma-to\""
      },
      "traffic_and_reach.unique_visitors": {
          "value": 1,
          "filterable_value": "1.0"
      },
      "career_site_events.unique_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.total_visitors": {
          "value": 2,
          "filterable_value": "2.0"
      },
      "career_site_events.total_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.new_visitors": {
          "value": 1,
          "filterable_value": "1.0"
      },
      "career_site_events.new_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.returning_visitors": {
          "value": 1,
          "filterable_value": "1.0"
      },
      "career_site_events.returning_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      }
  },
  {
      "career_site_events.prev_current": {
          "value": "Previous"
      },
      "career_site_events.event_country": {
          "value": "India"
      },
      "career_site_events.event_state": {
          "value": "Gujarat"
      },
      "career_site_events.hc_key": {
          "value": "in-2984",
          "filterable_value": "\"in-2984\""
      },
      "traffic_and_reach.unique_visitors": {
          "value": 1,
          "filterable_value": "1.0"
      },
      "career_site_events.unique_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.total_visitors": {
          "value": 2,
          "filterable_value": "2.0"
      },
      "career_site_events.total_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.new_visitors": {
          "value": 0,
          "filterable_value": "0.0"
      },
      "career_site_events.new_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.returning_visitors": {
          "value": 1,
          "filterable_value": "1.0"
      },
      "career_site_events.returning_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      }
  },
  {
      "career_site_events.prev_current": {
          "value": "Previous"
      },
      "career_site_events.event_country": {
          "value": "United States"
      },
      "career_site_events.event_state": {
          "value": "Illinois"
      },
      "career_site_events.hc_key": {
          "value": "us-il",
          "filterable_value": "\"us-il\""
      },
      "traffic_and_reach.unique_visitors": {
          "value": 4,
          "filterable_value": "4.0"
      },
      "career_site_events.unique_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.total_visitors": {
          "value": 9,
          "filterable_value": "9.0"
      },
      "career_site_events.total_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.new_visitors": {
          "value": 3,
          "filterable_value": "3.0"
      },
      "career_site_events.new_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.returning_visitors": {
          "value": 5,
          "filterable_value": "5.0"
      },
      "career_site_events.returning_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      }
  },
  {
      "career_site_events.prev_current": {
          "value": "Previous"
      },
      "career_site_events.event_country": {
          "value": "United States"
      },
      "career_site_events.event_state": {
          "value": "North Carolina"
      },
      "career_site_events.hc_key": {
          "value": "us-nc",
          "filterable_value": "\"us-nc\""
      },
      "traffic_and_reach.unique_visitors": {
          "value": 2,
          "filterable_value": "2.0"
      },
      "career_site_events.unique_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.total_visitors": {
          "value": 3,
          "filterable_value": "3.0"
      },
      "career_site_events.total_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.new_visitors": {
          "value": 2,
          "filterable_value": "2.0"
      },
      "career_site_events.new_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.returning_visitors": {
          "value": 1,
          "filterable_value": "1.0"
      },
      "career_site_events.returning_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      }
  },
  {
      "career_site_events.prev_current": {
          "value": "Previous"
      },
      "career_site_events.event_country": {
          "value": "United States"
      },
      "career_site_events.event_state": {
          "value": "Massachusetts"
      },
      "career_site_events.hc_key": {
          "value": "us-ma",
          "filterable_value": "\"us-ma\""
      },
      "traffic_and_reach.unique_visitors": {
          "value": 1,
          "filterable_value": "1.0"
      },
      "career_site_events.unique_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.total_visitors": {
          "value": 2,
          "filterable_value": "2.0"
      },
      "career_site_events.total_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.new_visitors": {
          "value": 1,
          "filterable_value": "1.0"
      },
      "career_site_events.new_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.returning_visitors": {
          "value": 1,
          "filterable_value": "1.0"
      },
      "career_site_events.returning_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      }
  },
  {
      "career_site_events.prev_current": {
          "value": "Previous"
      },
      "career_site_events.event_country": {
          "value": "United States"
      },
      "career_site_events.event_state": {
          "value": "Texas"
      },
      "career_site_events.hc_key": {
          "value": "us-tx",
          "filterable_value": "\"us-tx\""
      },
      "traffic_and_reach.unique_visitors": {
          "value": 5,
          "filterable_value": "5.0"
      },
      "career_site_events.unique_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.total_visitors": {
          "value": 9,
          "filterable_value": "9.0"
      },
      "career_site_events.total_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.new_visitors": {
          "value": 5,
          "filterable_value": "5.0"
      },
      "career_site_events.new_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.returning_visitors": {
          "value": 4,
          "filterable_value": "4.0"
      },
      "career_site_events.returning_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      }
  },
  {
      "career_site_events.prev_current": {
          "value": "Previous"
      },
      "career_site_events.event_country": {
          "value": "United States"
      },
      "career_site_events.event_state": {
          "value": "Arizona"
      },
      "career_site_events.hc_key": {
          "value": "us-az",
          "filterable_value": "\"us-az\""
      },
      "traffic_and_reach.unique_visitors": {
          "value": 1,
          "filterable_value": "1.0"
      },
      "career_site_events.unique_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.total_visitors": {
          "value": 1,
          "filterable_value": "1.0"
      },
      "career_site_events.total_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.new_visitors": {
          "value": 1,
          "filterable_value": "1.0"
      },
      "career_site_events.new_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.returning_visitors": {
          "value": 0,
          "filterable_value": "0.0"
      },
      "career_site_events.returning_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      }
  },
  {
      "career_site_events.prev_current": {
          "value": "Previous"
      },
      "career_site_events.event_country": {
          "value": "United States"
      },
      "career_site_events.event_state": {
          "value": "Connecticut"
      },
      "career_site_events.hc_key": {
          "value": "us-ct",
          "filterable_value": "\"us-ct\""
      },
      "traffic_and_reach.unique_visitors": {
          "value": 1,
          "filterable_value": "1.0"
      },
      "career_site_events.unique_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.total_visitors": {
          "value": 2,
          "filterable_value": "2.0"
      },
      "career_site_events.total_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.new_visitors": {
          "value": 1,
          "filterable_value": "1.0"
      },
      "career_site_events.new_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.returning_visitors": {
          "value": 1,
          "filterable_value": "1.0"
      },
      "career_site_events.returning_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      }
  },
  {
      "career_site_events.prev_current": {
          "value": "Previous"
      },
      "career_site_events.event_country": {
          "value": "Italy"
      },
      "career_site_events.event_state": {
          "value": "Lombardy"
      },
      "career_site_events.hc_key": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.unique_visitors": {
          "value": 1,
          "filterable_value": "1.0"
      },
      "career_site_events.unique_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.total_visitors": {
          "value": 2,
          "filterable_value": "2.0"
      },
      "career_site_events.total_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.new_visitors": {
          "value": 1,
          "filterable_value": "1.0"
      },
      "career_site_events.new_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.returning_visitors": {
          "value": 1,
          "filterable_value": "1.0"
      },
      "career_site_events.returning_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      }
  },
  {
      "career_site_events.prev_current": {
          "value": "Previous"
      },
      "career_site_events.event_country": {
          "value": "Canada"
      },
      "career_site_events.event_state": {
          "value": "Newfoundland and Labrador"
      },
      "career_site_events.hc_key": {
          "value": "ca-nl",
          "filterable_value": "\"ca-nl\""
      },
      "traffic_and_reach.unique_visitors": {
          "value": 49,
          "filterable_value": "49.0"
      },
      "career_site_events.unique_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.total_visitors": {
          "value": 85,
          "filterable_value": "85.0"
      },
      "career_site_events.total_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.new_visitors": {
          "value": 39,
          "filterable_value": "39.0"
      },
      "career_site_events.new_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.returning_visitors": {
          "value": 36,
          "filterable_value": "36.0"
      },
      "career_site_events.returning_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      }
  },
  {
      "career_site_events.prev_current": {
          "value": "Previous"
      },
      "career_site_events.event_country": {
          "value": "France"
      },
      "career_site_events.event_state": {
          "value": "Hauts-de-France",
          "filterable_value": "\"Hauts-de-France\""
      },
      "career_site_events.hc_key": {
          "value": "fr-hdf",
          "filterable_value": "\"fr-hdf\""
      },
      "traffic_and_reach.unique_visitors": {
          "value": 1,
          "filterable_value": "1.0"
      },
      "career_site_events.unique_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.total_visitors": {
          "value": 2,
          "filterable_value": "2.0"
      },
      "career_site_events.total_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.new_visitors": {
          "value": 1,
          "filterable_value": "1.0"
      },
      "career_site_events.new_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.returning_visitors": {
          "value": 1,
          "filterable_value": "1.0"
      },
      "career_site_events.returning_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      }
  },
  {
      "career_site_events.prev_current": {
          "value": "Previous"
      },
      "career_site_events.event_country": {
          "value": "Nigeria"
      },
      "career_site_events.event_state": {
          "value": "FCT"
      },
      "career_site_events.hc_key": {
          "value": "ng-fc",
          "filterable_value": "\"ng-fc\""
      },
      "traffic_and_reach.unique_visitors": {
          "value": 1,
          "filterable_value": "1.0"
      },
      "career_site_events.unique_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.total_visitors": {
          "value": 2,
          "filterable_value": "2.0"
      },
      "career_site_events.total_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.new_visitors": {
          "value": 1,
          "filterable_value": "1.0"
      },
      "career_site_events.new_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.returning_visitors": {
          "value": 1,
          "filterable_value": "1.0"
      },
      "career_site_events.returning_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      }
  },
  {
      "career_site_events.prev_current": {
          "value": "Previous"
      },
      "career_site_events.event_country": {
          "value": "United Arab Emirates"
      },
      "career_site_events.event_state": {
          "value": "Dubai"
      },
      "career_site_events.hc_key": {
          "value": "ae-du",
          "filterable_value": "\"ae-du\""
      },
      "traffic_and_reach.unique_visitors": {
          "value": 1,
          "filterable_value": "1.0"
      },
      "career_site_events.unique_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.total_visitors": {
          "value": 2,
          "filterable_value": "2.0"
      },
      "career_site_events.total_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.new_visitors": {
          "value": 1,
          "filterable_value": "1.0"
      },
      "career_site_events.new_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.returning_visitors": {
          "value": 1,
          "filterable_value": "1.0"
      },
      "career_site_events.returning_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      }
  },
  {
      "career_site_events.prev_current": {
          "value": "Previous"
      },
      "career_site_events.event_country": {
          "value": "United States"
      },
      "career_site_events.event_state": {
          "value": "Colorado"
      },
      "career_site_events.hc_key": {
          "value": "us-co",
          "filterable_value": "\"us-co\""
      },
      "traffic_and_reach.unique_visitors": {
          "value": 1,
          "filterable_value": "1.0"
      },
      "career_site_events.unique_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.total_visitors": {
          "value": 3,
          "filterable_value": "3.0"
      },
      "career_site_events.total_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.new_visitors": {
          "value": 1,
          "filterable_value": "1.0"
      },
      "career_site_events.new_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.returning_visitors": {
          "value": 2,
          "filterable_value": "2.0"
      },
      "career_site_events.returning_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      }
  },
  {
      "career_site_events.prev_current": {
          "value": "Previous"
      },
      "career_site_events.event_country": {
          "value": "Canada"
      },
      "career_site_events.event_state": {
          "value": "Yukon"
      },
      "career_site_events.hc_key": {
          "value": "ca-yt",
          "filterable_value": "\"ca-yt\""
      },
      "traffic_and_reach.unique_visitors": {
          "value": 11,
          "filterable_value": "11.0"
      },
      "career_site_events.unique_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.total_visitors": {
          "value": 25,
          "filterable_value": "25.0"
      },
      "career_site_events.total_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.new_visitors": {
          "value": 10,
          "filterable_value": "10.0"
      },
      "career_site_events.new_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.returning_visitors": {
          "value": 14,
          "filterable_value": "14.0"
      },
      "career_site_events.returning_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      }
  },
  {
      "career_site_events.prev_current": {
          "value": "Previous"
      },
      "career_site_events.event_country": {
          "value": "United States"
      },
      "career_site_events.event_state": {
          "value": "Florida"
      },
      "career_site_events.hc_key": {
          "value": "us-fl",
          "filterable_value": "\"us-fl\""
      },
      "traffic_and_reach.unique_visitors": {
          "value": 4,
          "filterable_value": "4.0"
      },
      "career_site_events.unique_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.total_visitors": {
          "value": 6,
          "filterable_value": "6.0"
      },
      "career_site_events.total_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.new_visitors": {
          "value": 4,
          "filterable_value": "4.0"
      },
      "career_site_events.new_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.returning_visitors": {
          "value": 2,
          "filterable_value": "2.0"
      },
      "career_site_events.returning_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      }
  },
  {
      "career_site_events.prev_current": {
          "value": "Previous"
      },
      "career_site_events.event_country": {
          "value": "United Arab Emirates"
      },
      "career_site_events.event_state": {
          "value": "Abu Dhabi"
      },
      "career_site_events.hc_key": {
          "value": "ae-az",
          "filterable_value": "\"ae-az\""
      },
      "traffic_and_reach.unique_visitors": {
          "value": 1,
          "filterable_value": "1.0"
      },
      "career_site_events.unique_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.total_visitors": {
          "value": 1,
          "filterable_value": "1.0"
      },
      "career_site_events.total_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.new_visitors": {
          "value": 1,
          "filterable_value": "1.0"
      },
      "career_site_events.new_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.returning_visitors": {
          "value": 0,
          "filterable_value": "0.0"
      },
      "career_site_events.returning_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      }
  },
  {
      "career_site_events.prev_current": {
          "value": "Previous"
      },
      "career_site_events.event_country": {
          "value": "United Kingdom"
      },
      "career_site_events.event_state": {
          "value": "England"
      },
      "career_site_events.hc_key": {
          "value": "gb-eng",
          "filterable_value": "\"gb-eng\""
      },
      "traffic_and_reach.unique_visitors": {
          "value": 5,
          "filterable_value": "5.0"
      },
      "career_site_events.unique_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.total_visitors": {
          "value": 7,
          "filterable_value": "7.0"
      },
      "career_site_events.total_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.new_visitors": {
          "value": 4,
          "filterable_value": "4.0"
      },
      "career_site_events.new_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.returning_visitors": {
          "value": 2,
          "filterable_value": "2.0"
      },
      "career_site_events.returning_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      }
  },
  {
      "career_site_events.prev_current": {
          "value": "Previous"
      },
      "career_site_events.event_country": {
          "value": "United States"
      },
      "career_site_events.event_state": {
          "value": "Tennessee"
      },
      "career_site_events.hc_key": {
          "value": "us-tn",
          "filterable_value": "\"us-tn\""
      },
      "traffic_and_reach.unique_visitors": {
          "value": 3,
          "filterable_value": "3.0"
      },
      "career_site_events.unique_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.total_visitors": {
          "value": 6,
          "filterable_value": "6.0"
      },
      "career_site_events.total_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.new_visitors": {
          "value": 3,
          "filterable_value": "3.0"
      },
      "career_site_events.new_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.returning_visitors": {
          "value": 3,
          "filterable_value": "3.0"
      },
      "career_site_events.returning_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      }
  },
  {
      "career_site_events.prev_current": {
          "value": "Previous"
      },
      "career_site_events.event_country": {
          "value": "India"
      },
      "career_site_events.event_state": {
          "value": "Madhya Pradesh"
      },
      "career_site_events.hc_key": {
          "value": "in-mp",
          "filterable_value": "\"in-mp\""
      },
      "traffic_and_reach.unique_visitors": {
          "value": 3,
          "filterable_value": "3.0"
      },
      "career_site_events.unique_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.total_visitors": {
          "value": 9,
          "filterable_value": "9.0"
      },
      "career_site_events.total_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.new_visitors": {
          "value": 0,
          "filterable_value": "0.0"
      },
      "career_site_events.new_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.returning_visitors": {
          "value": 6,
          "filterable_value": "6.0"
      },
      "career_site_events.returning_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      }
  },
  {
      "career_site_events.prev_current": {
          "value": "Previous"
      },
      "career_site_events.event_country": {
          "value": "Qatar"
      },
      "career_site_events.event_state": {
          "value": "Baladīyat ad Dawḩah"
      },
      "career_site_events.hc_key": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.unique_visitors": {
          "value": 1,
          "filterable_value": "1.0"
      },
      "career_site_events.unique_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.total_visitors": {
          "value": 1,
          "filterable_value": "1.0"
      },
      "career_site_events.total_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.new_visitors": {
          "value": 1,
          "filterable_value": "1.0"
      },
      "career_site_events.new_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.returning_visitors": {
          "value": 0,
          "filterable_value": "0.0"
      },
      "career_site_events.returning_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      }
  },
  {
      "career_site_events.prev_current": {
          "value": "Previous"
      },
      "career_site_events.event_country": {
          "value": "United States"
      },
      "career_site_events.event_state": {
          "value": "Michigan"
      },
      "career_site_events.hc_key": {
          "value": "us-mi",
          "filterable_value": "\"us-mi\""
      },
      "traffic_and_reach.unique_visitors": {
          "value": 1,
          "filterable_value": "1.0"
      },
      "career_site_events.unique_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.total_visitors": {
          "value": 2,
          "filterable_value": "2.0"
      },
      "career_site_events.total_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.new_visitors": {
          "value": 1,
          "filterable_value": "1.0"
      },
      "career_site_events.new_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.returning_visitors": {
          "value": 1,
          "filterable_value": "1.0"
      },
      "career_site_events.returning_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      }
  },
  {
      "career_site_events.prev_current": {
          "value": "Previous"
      },
      "career_site_events.event_country": {
          "value": "India"
      },
      "career_site_events.event_state": {
          "value": "Rajasthan"
      },
      "career_site_events.hc_key": {
          "value": "in-rj",
          "filterable_value": "\"in-rj\""
      },
      "traffic_and_reach.unique_visitors": {
          "value": 1,
          "filterable_value": "1.0"
      },
      "career_site_events.unique_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.total_visitors": {
          "value": 2,
          "filterable_value": "2.0"
      },
      "career_site_events.total_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.new_visitors": {
          "value": 1,
          "filterable_value": "1.0"
      },
      "career_site_events.new_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.returning_visitors": {
          "value": 1,
          "filterable_value": "1.0"
      },
      "career_site_events.returning_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      }
  },
  {
      "career_site_events.prev_current": {
          "value": "Previous"
      },
      "career_site_events.event_country": {
          "value": "Germany"
      },
      "career_site_events.event_state": {
          "value": "Schleswig-Holstein",
          "filterable_value": "\"Schleswig-Holstein\""
      },
      "career_site_events.hc_key": {
          "value": "de-sh",
          "filterable_value": "\"de-sh\""
      },
      "traffic_and_reach.unique_visitors": {
          "value": 1,
          "filterable_value": "1.0"
      },
      "career_site_events.unique_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.total_visitors": {
          "value": 1,
          "filterable_value": "1.0"
      },
      "career_site_events.total_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.new_visitors": {
          "value": 1,
          "filterable_value": "1.0"
      },
      "career_site_events.new_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.returning_visitors": {
          "value": 0,
          "filterable_value": "0.0"
      },
      "career_site_events.returning_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      }
  },
  {
      "career_site_events.prev_current": {
          "value": "Previous"
      },
      "career_site_events.event_country": {
          "value": "China"
      },
      "career_site_events.event_state": {
          "value": "Beijing"
      },
      "career_site_events.hc_key": {
          "value": "cn-bj",
          "filterable_value": "\"cn-bj\""
      },
      "traffic_and_reach.unique_visitors": {
          "value": 4,
          "filterable_value": "4.0"
      },
      "career_site_events.unique_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.total_visitors": {
          "value": 4,
          "filterable_value": "4.0"
      },
      "career_site_events.total_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.new_visitors": {
          "value": 4,
          "filterable_value": "4.0"
      },
      "career_site_events.new_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.returning_visitors": {
          "value": 0,
          "filterable_value": "0.0"
      },
      "career_site_events.returning_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      }
  },
  {
      "career_site_events.prev_current": {
          "value": "Previous"
      },
      "career_site_events.event_country": {
          "value": "United States"
      },
      "career_site_events.event_state": {
          "value": "Virginia"
      },
      "career_site_events.hc_key": {
          "value": "us-va",
          "filterable_value": "\"us-va\""
      },
      "traffic_and_reach.unique_visitors": {
          "value": 559,
          "filterable_value": "559.0"
      },
      "career_site_events.unique_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.total_visitors": {
          "value": 564,
          "filterable_value": "564.0"
      },
      "career_site_events.total_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.new_visitors": {
          "value": 557,
          "filterable_value": "557.0"
      },
      "career_site_events.new_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.returning_visitors": {
          "value": 5,
          "filterable_value": "5.0"
      },
      "career_site_events.returning_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      }
  },
  {
      "career_site_events.prev_current": {
          "value": "Previous"
      },
      "career_site_events.event_country": {
          "value": "Jamaica"
      },
      "career_site_events.event_state": {
          "value": "Kingston"
      },
      "career_site_events.hc_key": {
          "value": "jm-ki",
          "filterable_value": "\"jm-ki\""
      },
      "traffic_and_reach.unique_visitors": {
          "value": 1,
          "filterable_value": "1.0"
      },
      "career_site_events.unique_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.total_visitors": {
          "value": 1,
          "filterable_value": "1.0"
      },
      "career_site_events.total_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.new_visitors": {
          "value": 1,
          "filterable_value": "1.0"
      },
      "career_site_events.new_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.returning_visitors": {
          "value": 0,
          "filterable_value": "0.0"
      },
      "career_site_events.returning_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      }
  },
  {
      "career_site_events.prev_current": {
          "value": "Previous"
      },
      "career_site_events.event_country": {
          "value": "India"
      },
      "career_site_events.event_state": {
          "value": "Uttar Pradesh"
      },
      "career_site_events.hc_key": {
          "value": "in-up",
          "filterable_value": "\"in-up\""
      },
      "traffic_and_reach.unique_visitors": {
          "value": 2,
          "filterable_value": "2.0"
      },
      "career_site_events.unique_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.total_visitors": {
          "value": 4,
          "filterable_value": "4.0"
      },
      "career_site_events.total_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.new_visitors": {
          "value": 2,
          "filterable_value": "2.0"
      },
      "career_site_events.new_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.returning_visitors": {
          "value": 2,
          "filterable_value": "2.0"
      },
      "career_site_events.returning_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      }
  },
  {
      "career_site_events.prev_current": {
          "value": "Previous"
      },
      "career_site_events.event_country": {
          "value": "Mexico"
      },
      "career_site_events.event_state": {
          "value": "Tamaulipas"
      },
      "career_site_events.hc_key": {
          "value": "mx-tm",
          "filterable_value": "\"mx-tm\""
      },
      "traffic_and_reach.unique_visitors": {
          "value": 1,
          "filterable_value": "1.0"
      },
      "career_site_events.unique_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.total_visitors": {
          "value": 3,
          "filterable_value": "3.0"
      },
      "career_site_events.total_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.new_visitors": {
          "value": 1,
          "filterable_value": "1.0"
      },
      "career_site_events.new_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.returning_visitors": {
          "value": 2,
          "filterable_value": "2.0"
      },
      "career_site_events.returning_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      }
  },
  {
      "career_site_events.prev_current": {
          "value": "Previous"
      },
      "career_site_events.event_country": {
          "value": "South Korea"
      },
      "career_site_events.event_state": {
          "value": "Gyeonggi-do",
          "filterable_value": "\"Gyeonggi-do\""
      },
      "career_site_events.hc_key": {
          "value": "kr-kg",
          "filterable_value": "\"kr-kg\""
      },
      "traffic_and_reach.unique_visitors": {
          "value": 1,
          "filterable_value": "1.0"
      },
      "career_site_events.unique_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.total_visitors": {
          "value": 2,
          "filterable_value": "2.0"
      },
      "career_site_events.total_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.new_visitors": {
          "value": 1,
          "filterable_value": "1.0"
      },
      "career_site_events.new_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.returning_visitors": {
          "value": 1,
          "filterable_value": "1.0"
      },
      "career_site_events.returning_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      }
  },
  {
      "career_site_events.prev_current": {
          "value": "Previous"
      },
      "career_site_events.event_country": {
          "value": "Canada"
      },
      "career_site_events.event_state": {
          "value": "Prince Edward Island"
      },
      "career_site_events.hc_key": {
          "value": "ca-pe",
          "filterable_value": "\"ca-pe\""
      },
      "traffic_and_reach.unique_visitors": {
          "value": 26,
          "filterable_value": "26.0"
      },
      "career_site_events.unique_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.total_visitors": {
          "value": 51,
          "filterable_value": "51.0"
      },
      "career_site_events.total_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.new_visitors": {
          "value": 15,
          "filterable_value": "15.0"
      },
      "career_site_events.new_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.returning_visitors": {
          "value": 25,
          "filterable_value": "25.0"
      },
      "career_site_events.returning_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      }
  },
  {
      "career_site_events.prev_current": {
          "value": "Previous"
      },
      "career_site_events.event_country": {
          "value": "United States"
      },
      "career_site_events.event_state": {
          "value": "New York"
      },
      "career_site_events.hc_key": {
          "value": "us-ny",
          "filterable_value": "\"us-ny\""
      },
      "traffic_and_reach.unique_visitors": {
          "value": 3,
          "filterable_value": "3.0"
      },
      "career_site_events.unique_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.total_visitors": {
          "value": 6,
          "filterable_value": "6.0"
      },
      "career_site_events.total_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.new_visitors": {
          "value": 3,
          "filterable_value": "3.0"
      },
      "career_site_events.new_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.returning_visitors": {
          "value": 3,
          "filterable_value": "3.0"
      },
      "career_site_events.returning_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      }
  },
  {
      "career_site_events.prev_current": {
          "value": "Previous"
      },
      "career_site_events.event_country": {
          "value": "India"
      },
      "career_site_events.event_state": {
          "value": "Punjab"
      },
      "career_site_events.hc_key": {
          "value": "in-pb",
          "filterable_value": "\"in-pb\""
      },
      "traffic_and_reach.unique_visitors": {
          "value": 3,
          "filterable_value": "3.0"
      },
      "career_site_events.unique_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.total_visitors": {
          "value": 4,
          "filterable_value": "4.0"
      },
      "career_site_events.total_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.new_visitors": {
          "value": 2,
          "filterable_value": "2.0"
      },
      "career_site_events.new_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.returning_visitors": {
          "value": 1,
          "filterable_value": "1.0"
      },
      "career_site_events.returning_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      }
  },
  {
      "career_site_events.prev_current": {
          "value": "Previous"
      },
      "career_site_events.event_country": {
          "value": "United States"
      },
      "career_site_events.event_state": {
          "value": "Utah"
      },
      "career_site_events.hc_key": {
          "value": "us-ut",
          "filterable_value": "\"us-ut\""
      },
      "traffic_and_reach.unique_visitors": {
          "value": 1,
          "filterable_value": "1.0"
      },
      "career_site_events.unique_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.total_visitors": {
          "value": 3,
          "filterable_value": "3.0"
      },
      "career_site_events.total_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.new_visitors": {
          "value": 1,
          "filterable_value": "1.0"
      },
      "career_site_events.new_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.returning_visitors": {
          "value": 2,
          "filterable_value": "2.0"
      },
      "career_site_events.returning_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      }
  },
  {
      "career_site_events.prev_current": {
          "value": "Previous"
      },
      "career_site_events.event_country": {
          "value": "United States"
      },
      "career_site_events.event_state": {
          "value": "California"
      },
      "career_site_events.hc_key": {
          "value": "us-ca",
          "filterable_value": "\"us-ca\""
      },
      "traffic_and_reach.unique_visitors": {
          "value": 6,
          "filterable_value": "6.0"
      },
      "career_site_events.unique_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.total_visitors": {
          "value": 11,
          "filterable_value": "11.0"
      },
      "career_site_events.total_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.new_visitors": {
          "value": 4,
          "filterable_value": "4.0"
      },
      "career_site_events.new_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.returning_visitors": {
          "value": 5,
          "filterable_value": "5.0"
      },
      "career_site_events.returning_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      }
  },
  {
      "career_site_events.prev_current": {
          "value": "Previous"
      },
      "career_site_events.event_country": {
          "value": "United States"
      },
      "career_site_events.event_state": {
          "value": "Iowa"
      },
      "career_site_events.hc_key": {
          "value": "us-ia",
          "filterable_value": "\"us-ia\""
      },
      "traffic_and_reach.unique_visitors": {
          "value": 6,
          "filterable_value": "6.0"
      },
      "career_site_events.unique_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.total_visitors": {
          "value": 8,
          "filterable_value": "8.0"
      },
      "career_site_events.total_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.new_visitors": {
          "value": 6,
          "filterable_value": "6.0"
      },
      "career_site_events.new_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.returning_visitors": {
          "value": 2,
          "filterable_value": "2.0"
      },
      "career_site_events.returning_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      }
  },
  {
      "career_site_events.prev_current": {
          "value": "Previous"
      },
      "career_site_events.event_country": {
          "value": "India"
      },
      "career_site_events.event_state": {
          "value": "Maharashtra"
      },
      "career_site_events.hc_key": {
          "value": "in-mh",
          "filterable_value": "\"in-mh\""
      },
      "traffic_and_reach.unique_visitors": {
          "value": 4,
          "filterable_value": "4.0"
      },
      "career_site_events.unique_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.total_visitors": {
          "value": 9,
          "filterable_value": "9.0"
      },
      "career_site_events.total_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.new_visitors": {
          "value": 1,
          "filterable_value": "1.0"
      },
      "career_site_events.new_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.returning_visitors": {
          "value": 5,
          "filterable_value": "5.0"
      },
      "career_site_events.returning_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      }
  },
  {
      "career_site_events.prev_current": {
          "value": "Previous"
      },
      "career_site_events.event_country": {
          "value": "Trinidad and Tobago"
      },
      "career_site_events.event_state": {
          "value": "Port of Spain"
      },
      "career_site_events.hc_key": {
          "value": "tt-ps",
          "filterable_value": "\"tt-ps\""
      },
      "traffic_and_reach.unique_visitors": {
          "value": 0,
          "filterable_value": "0.0"
      },
      "career_site_events.unique_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.total_visitors": {
          "value": 1,
          "filterable_value": "1.0"
      },
      "career_site_events.total_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.new_visitors": {
          "value": 0,
          "filterable_value": "0.0"
      },
      "career_site_events.new_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.returning_visitors": {
          "value": 1,
          "filterable_value": "1.0"
      },
      "career_site_events.returning_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      }
  },
  {
      "career_site_events.prev_current": {
          "value": "Previous"
      },
      "career_site_events.event_country": {
          "value": "United States"
      },
      "career_site_events.event_state": {
          "value": "Georgia"
      },
      "career_site_events.hc_key": {
          "value": "us-ga",
          "filterable_value": "\"us-ga\""
      },
      "traffic_and_reach.unique_visitors": {
          "value": 2,
          "filterable_value": "2.0"
      },
      "career_site_events.unique_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.total_visitors": {
          "value": 6,
          "filterable_value": "6.0"
      },
      "career_site_events.total_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.new_visitors": {
          "value": 1,
          "filterable_value": "1.0"
      },
      "career_site_events.new_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.returning_visitors": {
          "value": 4,
          "filterable_value": "4.0"
      },
      "career_site_events.returning_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      }
  },
  {
      "career_site_events.prev_current": {
          "value": "Previous"
      },
      "career_site_events.event_country": {
          "value": "United States"
      },
      "career_site_events.event_state": {
          "value": "Maryland"
      },
      "career_site_events.hc_key": {
          "value": "us-md",
          "filterable_value": "\"us-md\""
      },
      "traffic_and_reach.unique_visitors": {
          "value": 2,
          "filterable_value": "2.0"
      },
      "career_site_events.unique_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.total_visitors": {
          "value": 3,
          "filterable_value": "3.0"
      },
      "career_site_events.total_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.new_visitors": {
          "value": 2,
          "filterable_value": "2.0"
      },
      "career_site_events.new_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.returning_visitors": {
          "value": 1,
          "filterable_value": "1.0"
      },
      "career_site_events.returning_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      }
  },
  {
      "career_site_events.prev_current": {
          "value": "Current"
      },
      "career_site_events.event_country": {
          "value": "India"
      },
      "career_site_events.event_state": {
          "value": "Andhra Pradesh"
      },
      "career_site_events.hc_key": {
          "value": "in-ap",
          "filterable_value": "\"in-ap\""
      },
      "traffic_and_reach.unique_visitors": {
          "value": 1,
          "filterable_value": "1.0"
      },
      "career_site_events.unique_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.total_visitors": {
          "value": 2,
          "filterable_value": "2.0"
      },
      "career_site_events.total_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.new_visitors": {
          "value": 0,
          "filterable_value": "0.0"
      },
      "career_site_events.new_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.returning_visitors": {
          "value": 1,
          "filterable_value": "1.0"
      },
      "career_site_events.returning_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      }
  },
  {
      "career_site_events.prev_current": {
          "value": "Current"
      },
      "career_site_events.event_country": {
          "value": "Sri Lanka"
      },
      "career_site_events.event_state": {
          "value": "Western Province"
      },
      "career_site_events.hc_key": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.unique_visitors": {
          "value": 1,
          "filterable_value": "1.0"
      },
      "career_site_events.unique_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.total_visitors": {
          "value": 1,
          "filterable_value": "1.0"
      },
      "career_site_events.total_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.new_visitors": {
          "value": 1,
          "filterable_value": "1.0"
      },
      "career_site_events.new_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.returning_visitors": {
          "value": 0,
          "filterable_value": "0.0"
      },
      "career_site_events.returning_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      }
  },
  {
      "career_site_events.prev_current": {
          "value": "Current"
      },
      "career_site_events.event_country": {
          "value": "United States"
      },
      "career_site_events.event_state": {
          "value": "Iowa"
      },
      "career_site_events.hc_key": {
          "value": "us-ia",
          "filterable_value": "\"us-ia\""
      },
      "traffic_and_reach.unique_visitors": {
          "value": 3,
          "filterable_value": "3.0"
      },
      "career_site_events.unique_visitors_diff": {
          "value": -0.5,
          "rendered": "-50.00%"
      },
      "traffic_and_reach.total_visitors": {
          "value": 5,
          "filterable_value": "5.0"
      },
      "career_site_events.total_visitors_diff": {
          "value": -0.375,
          "rendered": "-37.50%"
      },
      "traffic_and_reach.new_visitors": {
          "value": 3,
          "filterable_value": "3.0"
      },
      "career_site_events.new_visitors_diff": {
          "value": -0.5,
          "rendered": "-50.00%"
      },
      "traffic_and_reach.returning_visitors": {
          "value": 2,
          "filterable_value": "2.0"
      },
      "career_site_events.returning_visitors_diff": {
          "value": 0,
          "rendered": "0.00%",
          "filterable_value": "0.0"
      }
  },
  {
      "career_site_events.prev_current": {
          "value": "Current"
      },
      "career_site_events.event_country": {
          "value": "Iran"
      },
      "career_site_events.event_state": {
          "value": "Fars"
      },
      "career_site_events.hc_key": {
          "value": "ir-fa",
          "filterable_value": "\"ir-fa\""
      },
      "traffic_and_reach.unique_visitors": {
          "value": 1,
          "filterable_value": "1.0"
      },
      "career_site_events.unique_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.total_visitors": {
          "value": 1,
          "filterable_value": "1.0"
      },
      "career_site_events.total_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.new_visitors": {
          "value": 1,
          "filterable_value": "1.0"
      },
      "career_site_events.new_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.returning_visitors": {
          "value": 0,
          "filterable_value": "0.0"
      },
      "career_site_events.returning_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      }
  },
  {
      "career_site_events.prev_current": {
          "value": "Current"
      },
      "career_site_events.event_country": {
          "value": "United States"
      },
      "career_site_events.event_state": {
          "value": "Washington"
      },
      "career_site_events.hc_key": {
          "value": "us-wa",
          "filterable_value": "\"us-wa\""
      },
      "traffic_and_reach.unique_visitors": {
          "value": 1,
          "filterable_value": "1.0"
      },
      "career_site_events.unique_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.total_visitors": {
          "value": 1,
          "filterable_value": "1.0"
      },
      "career_site_events.total_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.new_visitors": {
          "value": 1,
          "filterable_value": "1.0"
      },
      "career_site_events.new_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.returning_visitors": {
          "value": 0,
          "filterable_value": "0.0"
      },
      "career_site_events.returning_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      }
  },
  {
      "career_site_events.prev_current": {
          "value": "Current"
      },
      "career_site_events.event_country": {
          "value": "United States"
      },
      "career_site_events.event_state": {
          "value": "Texas"
      },
      "career_site_events.hc_key": {
          "value": "us-tx",
          "filterable_value": "\"us-tx\""
      },
      "traffic_and_reach.unique_visitors": {
          "value": 4,
          "filterable_value": "4.0"
      },
      "career_site_events.unique_visitors_diff": {
          "value": -0.2,
          "rendered": "-20.00%"
      },
      "traffic_and_reach.total_visitors": {
          "value": 8,
          "filterable_value": "8.0"
      },
      "career_site_events.total_visitors_diff": {
          "value": -0.1111111111111111,
          "rendered": "-11.11%"
      },
      "traffic_and_reach.new_visitors": {
          "value": 4,
          "filterable_value": "4.0"
      },
      "career_site_events.new_visitors_diff": {
          "value": -0.2,
          "rendered": "-20.00%"
      },
      "traffic_and_reach.returning_visitors": {
          "value": 4,
          "filterable_value": "4.0"
      },
      "career_site_events.returning_visitors_diff": {
          "value": 0,
          "rendered": "0.00%",
          "filterable_value": "0.0"
      }
  },
  {
      "career_site_events.prev_current": {
          "value": "Current"
      },
      "career_site_events.event_country": {
          "value": "United Arab Emirates"
      },
      "career_site_events.event_state": {
          "value": "Abu Dhabi"
      },
      "career_site_events.hc_key": {
          "value": "ae-az",
          "filterable_value": "\"ae-az\""
      },
      "traffic_and_reach.unique_visitors": {
          "value": 1,
          "filterable_value": "1.0"
      },
      "career_site_events.unique_visitors_diff": {
          "value": 0,
          "rendered": "0.00%",
          "filterable_value": "0.0"
      },
      "traffic_and_reach.total_visitors": {
          "value": 3,
          "filterable_value": "3.0"
      },
      "career_site_events.total_visitors_diff": {
          "value": 2,
          "rendered": "200.00%",
          "filterable_value": "2.0"
      },
      "traffic_and_reach.new_visitors": {
          "value": 1,
          "filterable_value": "1.0"
      },
      "career_site_events.new_visitors_diff": {
          "value": 0,
          "rendered": "0.00%",
          "filterable_value": "0.0"
      },
      "traffic_and_reach.returning_visitors": {
          "value": 2,
          "filterable_value": "2.0"
      },
      "career_site_events.returning_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      }
  },
  {
      "career_site_events.prev_current": {
          "value": "Current"
      },
      "career_site_events.event_country": {
          "value": "Canada"
      },
      "career_site_events.event_state": {
          "value": "Ontario"
      },
      "career_site_events.hc_key": {
          "value": "ca-on",
          "filterable_value": "\"ca-on\""
      },
      "traffic_and_reach.unique_visitors": {
          "value": 5802,
          "rendered": "5,802",
          "filterable_value": "5802.0"
      },
      "career_site_events.unique_visitors_diff": {
          "value": 0.3867112810707457,
          "rendered": "38.67%"
      },
      "traffic_and_reach.total_visitors": {
          "value": 11655,
          "rendered": "11,655",
          "filterable_value": "11655.0"
      },
      "career_site_events.total_visitors_diff": {
          "value": 0.41633248268319356,
          "rendered": "41.63%"
      },
      "traffic_and_reach.new_visitors": {
          "value": 4780,
          "rendered": "4,780",
          "filterable_value": "4780.0"
      },
      "career_site_events.new_visitors_diff": {
          "value": 0.40217072455265473,
          "rendered": "40.22%"
      },
      "traffic_and_reach.returning_visitors": {
          "value": 5853,
          "rendered": "5,853",
          "filterable_value": "5853.0"
      },
      "career_site_events.returning_visitors_diff": {
          "value": 0.4469715698393078,
          "rendered": "44.70%"
      }
  },
  {
      "career_site_events.prev_current": {
          "value": "Current"
      },
      "career_site_events.event_country": {
          "value": "India"
      },
      "career_site_events.event_state": {
          "value": "Haryana"
      },
      "career_site_events.hc_key": {
          "value": "in-hr",
          "filterable_value": "\"in-hr\""
      },
      "traffic_and_reach.unique_visitors": {
          "value": 1,
          "filterable_value": "1.0"
      },
      "career_site_events.unique_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.total_visitors": {
          "value": 2,
          "filterable_value": "2.0"
      },
      "career_site_events.total_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.new_visitors": {
          "value": 1,
          "filterable_value": "1.0"
      },
      "career_site_events.new_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.returning_visitors": {
          "value": 1,
          "filterable_value": "1.0"
      },
      "career_site_events.returning_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      }
  },
  {
      "career_site_events.prev_current": {
          "value": "Current"
      },
      "career_site_events.event_country": {
          "value": "United Arab Emirates"
      },
      "career_site_events.event_state": {
          "value": "Dubai"
      },
      "career_site_events.hc_key": {
          "value": "ae-du",
          "filterable_value": "\"ae-du\""
      },
      "traffic_and_reach.unique_visitors": {
          "value": 1,
          "filterable_value": "1.0"
      },
      "career_site_events.unique_visitors_diff": {
          "value": 0,
          "rendered": "0.00%",
          "filterable_value": "0.0"
      },
      "traffic_and_reach.total_visitors": {
          "value": 2,
          "filterable_value": "2.0"
      },
      "career_site_events.total_visitors_diff": {
          "value": 0,
          "rendered": "0.00%",
          "filterable_value": "0.0"
      },
      "traffic_and_reach.new_visitors": {
          "value": 1,
          "filterable_value": "1.0"
      },
      "career_site_events.new_visitors_diff": {
          "value": 0,
          "rendered": "0.00%",
          "filterable_value": "0.0"
      },
      "traffic_and_reach.returning_visitors": {
          "value": 1,
          "filterable_value": "1.0"
      },
      "career_site_events.returning_visitors_diff": {
          "value": 0,
          "rendered": "0.00%",
          "filterable_value": "0.0"
      }
  },
  {
      "career_site_events.prev_current": {
          "value": "Current"
      },
      "career_site_events.event_country": {
          "value": "United States"
      },
      "career_site_events.event_state": {
          "value": "District of Columbia"
      },
      "career_site_events.hc_key": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.unique_visitors": {
          "value": 5,
          "filterable_value": "5.0"
      },
      "career_site_events.unique_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.total_visitors": {
          "value": 8,
          "filterable_value": "8.0"
      },
      "career_site_events.total_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.new_visitors": {
          "value": 5,
          "filterable_value": "5.0"
      },
      "career_site_events.new_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.returning_visitors": {
          "value": 3,
          "filterable_value": "3.0"
      },
      "career_site_events.returning_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      }
  },
  {
      "career_site_events.prev_current": {
          "value": "Current"
      },
      "career_site_events.event_country": {
          "value": "Belgium"
      },
      "career_site_events.event_state": {
          "value": "Brussels Capital"
      },
      "career_site_events.hc_key": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.unique_visitors": {
          "value": 4,
          "filterable_value": "4.0"
      },
      "career_site_events.unique_visitors_diff": {
          "value": 1,
          "rendered": "100.00%",
          "filterable_value": "1.0"
      },
      "traffic_and_reach.total_visitors": {
          "value": 7,
          "filterable_value": "7.0"
      },
      "career_site_events.total_visitors_diff": {
          "value": 2.5,
          "rendered": "250.00%"
      },
      "traffic_and_reach.new_visitors": {
          "value": 4,
          "filterable_value": "4.0"
      },
      "career_site_events.new_visitors_diff": {
          "value": 1,
          "rendered": "100.00%",
          "filterable_value": "1.0"
      },
      "traffic_and_reach.returning_visitors": {
          "value": 3,
          "filterable_value": "3.0"
      },
      "career_site_events.returning_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      }
  },
  {
      "career_site_events.prev_current": {
          "value": "Current"
      },
      "career_site_events.event_country": {
          "value": "India"
      },
      "career_site_events.event_state": {
          "value": "Telangana"
      },
      "career_site_events.hc_key": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.unique_visitors": {
          "value": 13,
          "filterable_value": "13.0"
      },
      "career_site_events.unique_visitors_diff": {
          "value": 0.08333333333333333,
          "rendered": "8.33%"
      },
      "traffic_and_reach.total_visitors": {
          "value": 47,
          "filterable_value": "47.0"
      },
      "career_site_events.total_visitors_diff": {
          "value": 0.021739130434782608,
          "rendered": "2.17%"
      },
      "traffic_and_reach.new_visitors": {
          "value": 2,
          "filterable_value": "2.0"
      },
      "career_site_events.new_visitors_diff": {
          "value": -0.5,
          "rendered": "-50.00%"
      },
      "traffic_and_reach.returning_visitors": {
          "value": 34,
          "filterable_value": "34.0"
      },
      "career_site_events.returning_visitors_diff": {
          "value": 0,
          "rendered": "0.00%",
          "filterable_value": "0.0"
      }
  },
  {
      "career_site_events.prev_current": {
          "value": "Current"
      },
      "career_site_events.event_country": {
          "value": "Saudi Arabia"
      },
      "career_site_events.event_state": {
          "value": "Mecca Region"
      },
      "career_site_events.hc_key": {
          "value": "sa-mk",
          "filterable_value": "\"sa-mk\""
      },
      "traffic_and_reach.unique_visitors": {
          "value": 1,
          "filterable_value": "1.0"
      },
      "career_site_events.unique_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.total_visitors": {
          "value": 2,
          "filterable_value": "2.0"
      },
      "career_site_events.total_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.new_visitors": {
          "value": 1,
          "filterable_value": "1.0"
      },
      "career_site_events.new_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.returning_visitors": {
          "value": 1,
          "filterable_value": "1.0"
      },
      "career_site_events.returning_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      }
  },
  {
      "career_site_events.prev_current": {
          "value": "Current"
      },
      "career_site_events.event_country": {
          "value": "Canada"
      },
      "career_site_events.event_state": {
          "value": "Northwest Territories"
      },
      "career_site_events.hc_key": {
          "value": "ca-nt",
          "filterable_value": "\"ca-nt\""
      },
      "traffic_and_reach.unique_visitors": {
          "value": 3,
          "filterable_value": "3.0"
      },
      "career_site_events.unique_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.total_visitors": {
          "value": 6,
          "filterable_value": "6.0"
      },
      "career_site_events.total_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.new_visitors": {
          "value": 3,
          "filterable_value": "3.0"
      },
      "career_site_events.new_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.returning_visitors": {
          "value": 3,
          "filterable_value": "3.0"
      },
      "career_site_events.returning_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      }
  },
  {
      "career_site_events.prev_current": {
          "value": "Current"
      },
      "career_site_events.event_country": {
          "value": "United States"
      },
      "career_site_events.event_state": {
          "value": "Wisconsin"
      },
      "career_site_events.hc_key": {
          "value": "us-wi",
          "filterable_value": "\"us-wi\""
      },
      "traffic_and_reach.unique_visitors": {
          "value": 2,
          "filterable_value": "2.0"
      },
      "career_site_events.unique_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.total_visitors": {
          "value": 3,
          "filterable_value": "3.0"
      },
      "career_site_events.total_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.new_visitors": {
          "value": 2,
          "filterable_value": "2.0"
      },
      "career_site_events.new_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.returning_visitors": {
          "value": 1,
          "filterable_value": "1.0"
      },
      "career_site_events.returning_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      }
  },
  {
      "career_site_events.prev_current": {
          "value": "Current"
      },
      "career_site_events.event_country": {
          "value": "Argentina"
      },
      "career_site_events.event_state": {
          "value": "Buenos Aires"
      },
      "career_site_events.hc_key": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.unique_visitors": {
          "value": 1,
          "filterable_value": "1.0"
      },
      "career_site_events.unique_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.total_visitors": {
          "value": 2,
          "filterable_value": "2.0"
      },
      "career_site_events.total_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.new_visitors": {
          "value": 1,
          "filterable_value": "1.0"
      },
      "career_site_events.new_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.returning_visitors": {
          "value": 1,
          "filterable_value": "1.0"
      },
      "career_site_events.returning_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      }
  },
  {
      "career_site_events.prev_current": {
          "value": "Current"
      },
      "career_site_events.event_country": {
          "value": "Nigeria"
      },
      "career_site_events.event_state": {
          "value": "Lagos"
      },
      "career_site_events.hc_key": {
          "value": "ng-la",
          "filterable_value": "\"ng-la\""
      },
      "traffic_and_reach.unique_visitors": {
          "value": 2,
          "filterable_value": "2.0"
      },
      "career_site_events.unique_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.total_visitors": {
          "value": 3,
          "filterable_value": "3.0"
      },
      "career_site_events.total_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.new_visitors": {
          "value": 2,
          "filterable_value": "2.0"
      },
      "career_site_events.new_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.returning_visitors": {
          "value": 1,
          "filterable_value": "1.0"
      },
      "career_site_events.returning_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      }
  },
  {
      "career_site_events.prev_current": {
          "value": "Current"
      },
      "career_site_events.event_country": {
          "value": "Finland"
      },
      "career_site_events.event_state": {
          "value": "Uusimaa"
      },
      "career_site_events.hc_key": {
          "value": "fi-3275",
          "filterable_value": "\"fi-3275\""
      },
      "traffic_and_reach.unique_visitors": {
          "value": 2,
          "filterable_value": "2.0"
      },
      "career_site_events.unique_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.total_visitors": {
          "value": 3,
          "filterable_value": "3.0"
      },
      "career_site_events.total_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.new_visitors": {
          "value": 2,
          "filterable_value": "2.0"
      },
      "career_site_events.new_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.returning_visitors": {
          "value": 1,
          "filterable_value": "1.0"
      },
      "career_site_events.returning_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      }
  },
  {
      "career_site_events.prev_current": {
          "value": "Current"
      },
      "career_site_events.event_country": {
          "value": "Mexico"
      },
      "career_site_events.event_state": {
          "value": "Jalisco"
      },
      "career_site_events.hc_key": {
          "value": "mx-ja",
          "filterable_value": "\"mx-ja\""
      },
      "traffic_and_reach.unique_visitors": {
          "value": 1,
          "filterable_value": "1.0"
      },
      "career_site_events.unique_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.total_visitors": {
          "value": 2,
          "filterable_value": "2.0"
      },
      "career_site_events.total_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.new_visitors": {
          "value": 1,
          "filterable_value": "1.0"
      },
      "career_site_events.new_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.returning_visitors": {
          "value": 1,
          "filterable_value": "1.0"
      },
      "career_site_events.returning_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      }
  },
  {
      "career_site_events.prev_current": {
          "value": "Current"
      },
      "career_site_events.event_country": {
          "value": "United States"
      },
      "career_site_events.event_state": {
          "value": "Oregon"
      },
      "career_site_events.hc_key": {
          "value": "us-or",
          "filterable_value": "\"us-or\""
      },
      "traffic_and_reach.unique_visitors": {
          "value": 28,
          "filterable_value": "28.0"
      },
      "career_site_events.unique_visitors_diff": {
          "value": 0.037037037037037035,
          "rendered": "3.70%"
      },
      "traffic_and_reach.total_visitors": {
          "value": 32,
          "filterable_value": "32.0"
      },
      "career_site_events.total_visitors_diff": {
          "value": 0.18518518518518517,
          "rendered": "18.52%"
      },
      "traffic_and_reach.new_visitors": {
          "value": 28,
          "filterable_value": "28.0"
      },
      "career_site_events.new_visitors_diff": {
          "value": 0.037037037037037035,
          "rendered": "3.70%"
      },
      "traffic_and_reach.returning_visitors": {
          "value": 4,
          "filterable_value": "4.0"
      },
      "career_site_events.returning_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      }
  },
  {
      "career_site_events.prev_current": {
          "value": "Current"
      },
      "career_site_events.event_country": {
          "value": "United States"
      },
      "career_site_events.event_state": {
          "value": "Pennsylvania"
      },
      "career_site_events.hc_key": {
          "value": "us-pa",
          "filterable_value": "\"us-pa\""
      },
      "traffic_and_reach.unique_visitors": {
          "value": 3,
          "filterable_value": "3.0"
      },
      "career_site_events.unique_visitors_diff": {
          "value": -0.25,
          "rendered": "-25.00%"
      },
      "traffic_and_reach.total_visitors": {
          "value": 4,
          "filterable_value": "4.0"
      },
      "career_site_events.total_visitors_diff": {
          "value": -0.6,
          "rendered": "-60.00%"
      },
      "traffic_and_reach.new_visitors": {
          "value": 3,
          "filterable_value": "3.0"
      },
      "career_site_events.new_visitors_diff": {
          "value": 0.5,
          "rendered": "50.00%"
      },
      "traffic_and_reach.returning_visitors": {
          "value": 1,
          "filterable_value": "1.0"
      },
      "career_site_events.returning_visitors_diff": {
          "value": -0.8333333333333334,
          "rendered": "-83.33%"
      }
  },
  {
      "career_site_events.prev_current": {
          "value": "Current"
      },
      "career_site_events.event_country": {
          "value": "India"
      },
      "career_site_events.event_state": {
          "value": "Madhya Pradesh"
      },
      "career_site_events.hc_key": {
          "value": "in-mp",
          "filterable_value": "\"in-mp\""
      },
      "traffic_and_reach.unique_visitors": {
          "value": 2,
          "filterable_value": "2.0"
      },
      "career_site_events.unique_visitors_diff": {
          "value": -0.3333333333333333,
          "rendered": "-33.33%"
      },
      "traffic_and_reach.total_visitors": {
          "value": 4,
          "filterable_value": "4.0"
      },
      "career_site_events.total_visitors_diff": {
          "value": -0.5555555555555556,
          "rendered": "-55.56%"
      },
      "traffic_and_reach.new_visitors": {
          "value": 1,
          "filterable_value": "1.0"
      },
      "career_site_events.new_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.returning_visitors": {
          "value": 2,
          "filterable_value": "2.0"
      },
      "career_site_events.returning_visitors_diff": {
          "value": -0.6666666666666666,
          "rendered": "-66.67%"
      }
  },
  {
      "career_site_events.prev_current": {
          "value": "Current"
      },
      "career_site_events.event_country": {
          "value": "Philippines"
      },
      "career_site_events.event_state": {
          "value": "Central Luzon"
      },
      "career_site_events.hc_key": {
          "value": "ph-bu",
          "filterable_value": "\"ph-bu\""
      },
      "traffic_and_reach.unique_visitors": {
          "value": 1,
          "filterable_value": "1.0"
      },
      "career_site_events.unique_visitors_diff": {
          "value": 0,
          "rendered": "0.00%",
          "filterable_value": "0.0"
      },
      "traffic_and_reach.total_visitors": {
          "value": 1,
          "filterable_value": "1.0"
      },
      "career_site_events.total_visitors_diff": {
          "value": -0.5,
          "rendered": "-50.00%"
      },
      "traffic_and_reach.new_visitors": {
          "value": 1,
          "filterable_value": "1.0"
      },
      "career_site_events.new_visitors_diff": {
          "value": 0,
          "rendered": "0.00%",
          "filterable_value": "0.0"
      },
      "traffic_and_reach.returning_visitors": {
          "value": 0,
          "filterable_value": "0.0"
      },
      "career_site_events.returning_visitors_diff": {
          "value": -1,
          "rendered": "-100.00%",
          "filterable_value": "-1.0"
      }
  },
  {
      "career_site_events.prev_current": {
          "value": "Current"
      },
      "career_site_events.event_country": {
          "value": "China"
      },
      "career_site_events.event_state": {
          "value": "Beijing"
      },
      "career_site_events.hc_key": {
          "value": "cn-bj",
          "filterable_value": "\"cn-bj\""
      },
      "traffic_and_reach.unique_visitors": {
          "value": 5,
          "filterable_value": "5.0"
      },
      "career_site_events.unique_visitors_diff": {
          "value": 0.25,
          "rendered": "25.00%"
      },
      "traffic_and_reach.total_visitors": {
          "value": 5,
          "filterable_value": "5.0"
      },
      "career_site_events.total_visitors_diff": {
          "value": 0.25,
          "rendered": "25.00%"
      },
      "traffic_and_reach.new_visitors": {
          "value": 5,
          "filterable_value": "5.0"
      },
      "career_site_events.new_visitors_diff": {
          "value": 0.25,
          "rendered": "25.00%"
      },
      "traffic_and_reach.returning_visitors": {
          "value": 0,
          "filterable_value": "0.0"
      },
      "career_site_events.returning_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      }
  },
  {
      "career_site_events.prev_current": {
          "value": "Current"
      },
      "career_site_events.event_country": {
          "value": "Ecuador"
      },
      "career_site_events.event_state": {
          "value": "Pichincha"
      },
      "career_site_events.hc_key": {
          "value": "ec-pi",
          "filterable_value": "\"ec-pi\""
      },
      "traffic_and_reach.unique_visitors": {
          "value": 1,
          "filterable_value": "1.0"
      },
      "career_site_events.unique_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.total_visitors": {
          "value": 1,
          "filterable_value": "1.0"
      },
      "career_site_events.total_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.new_visitors": {
          "value": 0,
          "filterable_value": "0.0"
      },
      "career_site_events.new_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.returning_visitors": {
          "value": 0,
          "filterable_value": "0.0"
      },
      "career_site_events.returning_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      }
  },
  {
      "career_site_events.prev_current": {
          "value": "Current"
      },
      "career_site_events.event_country": {
          "value": "United States"
      },
      "career_site_events.event_state": {
          "value": "Kansas"
      },
      "career_site_events.hc_key": {
          "value": "us-ks",
          "filterable_value": "\"us-ks\""
      },
      "traffic_and_reach.unique_visitors": {
          "value": 1,
          "filterable_value": "1.0"
      },
      "career_site_events.unique_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.total_visitors": {
          "value": 2,
          "filterable_value": "2.0"
      },
      "career_site_events.total_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.new_visitors": {
          "value": 1,
          "filterable_value": "1.0"
      },
      "career_site_events.new_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.returning_visitors": {
          "value": 1,
          "filterable_value": "1.0"
      },
      "career_site_events.returning_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      }
  },
  {
      "career_site_events.prev_current": {
          "value": "Current"
      },
      "career_site_events.event_country": {
          "value": "United States"
      },
      "career_site_events.event_state": {
          "value": "Georgia"
      },
      "career_site_events.hc_key": {
          "value": "us-ga",
          "filterable_value": "\"us-ga\""
      },
      "traffic_and_reach.unique_visitors": {
          "value": 4,
          "filterable_value": "4.0"
      },
      "career_site_events.unique_visitors_diff": {
          "value": 1,
          "rendered": "100.00%",
          "filterable_value": "1.0"
      },
      "traffic_and_reach.total_visitors": {
          "value": 7,
          "filterable_value": "7.0"
      },
      "career_site_events.total_visitors_diff": {
          "value": 0.16666666666666666,
          "rendered": "16.67%"
      },
      "traffic_and_reach.new_visitors": {
          "value": 2,
          "filterable_value": "2.0"
      },
      "career_site_events.new_visitors_diff": {
          "value": 1,
          "rendered": "100.00%",
          "filterable_value": "1.0"
      },
      "traffic_and_reach.returning_visitors": {
          "value": 3,
          "filterable_value": "3.0"
      },
      "career_site_events.returning_visitors_diff": {
          "value": -0.25,
          "rendered": "-25.00%"
      }
  },
  {
      "career_site_events.prev_current": {
          "value": "Current"
      },
      "career_site_events.event_country": {
          "value": "Trinidad and Tobago"
      },
      "career_site_events.event_state": {
          "value": "Port of Spain"
      },
      "career_site_events.hc_key": {
          "value": "tt-ps",
          "filterable_value": "\"tt-ps\""
      },
      "traffic_and_reach.unique_visitors": {
          "value": 3,
          "filterable_value": "3.0"
      },
      "career_site_events.unique_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.total_visitors": {
          "value": 4,
          "filterable_value": "4.0"
      },
      "career_site_events.total_visitors_diff": {
          "value": 3,
          "rendered": "300.00%",
          "filterable_value": "3.0"
      },
      "traffic_and_reach.new_visitors": {
          "value": 3,
          "filterable_value": "3.0"
      },
      "career_site_events.new_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.returning_visitors": {
          "value": 1,
          "filterable_value": "1.0"
      },
      "career_site_events.returning_visitors_diff": {
          "value": 0,
          "rendered": "0.00%",
          "filterable_value": "0.0"
      }
  },
  {
      "career_site_events.prev_current": {
          "value": "Current"
      },
      "career_site_events.event_country": {
          "value": "Oman"
      },
      "career_site_events.event_state": {
          "value": "Muscat"
      },
      "career_site_events.hc_key": {
          "value": "om-ma",
          "filterable_value": "\"om-ma\""
      },
      "traffic_and_reach.unique_visitors": {
          "value": 1,
          "filterable_value": "1.0"
      },
      "career_site_events.unique_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.total_visitors": {
          "value": 2,
          "filterable_value": "2.0"
      },
      "career_site_events.total_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.new_visitors": {
          "value": 1,
          "filterable_value": "1.0"
      },
      "career_site_events.new_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.returning_visitors": {
          "value": 1,
          "filterable_value": "1.0"
      },
      "career_site_events.returning_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      }
  },
  {
      "career_site_events.prev_current": {
          "value": "Current"
      },
      "career_site_events.event_country": {
          "value": "United States"
      },
      "career_site_events.event_state": {
          "value": "Virginia"
      },
      "career_site_events.hc_key": {
          "value": "us-va",
          "filterable_value": "\"us-va\""
      },
      "traffic_and_reach.unique_visitors": {
          "value": 611,
          "filterable_value": "611.0"
      },
      "career_site_events.unique_visitors_diff": {
          "value": 0.09302325581395349,
          "rendered": "9.30%"
      },
      "traffic_and_reach.total_visitors": {
          "value": 628,
          "filterable_value": "628.0"
      },
      "career_site_events.total_visitors_diff": {
          "value": 0.11347517730496454,
          "rendered": "11.35%"
      },
      "traffic_and_reach.new_visitors": {
          "value": 605,
          "filterable_value": "605.0"
      },
      "career_site_events.new_visitors_diff": {
          "value": 0.08617594254937164,
          "rendered": "8.62%"
      },
      "traffic_and_reach.returning_visitors": {
          "value": 17,
          "filterable_value": "17.0"
      },
      "career_site_events.returning_visitors_diff": {
          "value": 2.4,
          "rendered": "240.00%"
      }
  },
  {
      "career_site_events.prev_current": {
          "value": "Current"
      },
      "career_site_events.event_country": {
          "value": "Canada"
      },
      "career_site_events.event_state": {
          "value": "Yukon"
      },
      "career_site_events.hc_key": {
          "value": "ca-yt",
          "filterable_value": "\"ca-yt\""
      },
      "traffic_and_reach.unique_visitors": {
          "value": 15,
          "filterable_value": "15.0"
      },
      "career_site_events.unique_visitors_diff": {
          "value": 0.36363636363636365,
          "rendered": "36.36%"
      },
      "traffic_and_reach.total_visitors": {
          "value": 25,
          "filterable_value": "25.0"
      },
      "career_site_events.total_visitors_diff": {
          "value": 0,
          "rendered": "0.00%",
          "filterable_value": "0.0"
      },
      "traffic_and_reach.new_visitors": {
          "value": 10,
          "filterable_value": "10.0"
      },
      "career_site_events.new_visitors_diff": {
          "value": 0,
          "rendered": "0.00%",
          "filterable_value": "0.0"
      },
      "traffic_and_reach.returning_visitors": {
          "value": 10,
          "filterable_value": "10.0"
      },
      "career_site_events.returning_visitors_diff": {
          "value": -0.2857142857142857,
          "rendered": "-28.57%"
      }
  },
  {
      "career_site_events.prev_current": {
          "value": "Current"
      },
      "career_site_events.event_country": {
          "value": "United States"
      },
      "career_site_events.event_state": {
          "value": "Rhode Island"
      },
      "career_site_events.hc_key": {
          "value": "us-ri",
          "filterable_value": "\"us-ri\""
      },
      "traffic_and_reach.unique_visitors": {
          "value": 1,
          "filterable_value": "1.0"
      },
      "career_site_events.unique_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.total_visitors": {
          "value": 2,
          "filterable_value": "2.0"
      },
      "career_site_events.total_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.new_visitors": {
          "value": 0,
          "filterable_value": "0.0"
      },
      "career_site_events.new_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.returning_visitors": {
          "value": 1,
          "filterable_value": "1.0"
      },
      "career_site_events.returning_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      }
  },
  {
      "career_site_events.prev_current": {
          "value": "Current"
      },
      "career_site_events.event_country": {
          "value": "India"
      },
      "career_site_events.event_state": {
          "value": "Uttar Pradesh"
      },
      "career_site_events.hc_key": {
          "value": "in-up",
          "filterable_value": "\"in-up\""
      },
      "traffic_and_reach.unique_visitors": {
          "value": 2,
          "filterable_value": "2.0"
      },
      "career_site_events.unique_visitors_diff": {
          "value": 0,
          "rendered": "0.00%",
          "filterable_value": "0.0"
      },
      "traffic_and_reach.total_visitors": {
          "value": 5,
          "filterable_value": "5.0"
      },
      "career_site_events.total_visitors_diff": {
          "value": 0.25,
          "rendered": "25.00%"
      },
      "traffic_and_reach.new_visitors": {
          "value": 1,
          "filterable_value": "1.0"
      },
      "career_site_events.new_visitors_diff": {
          "value": -0.5,
          "rendered": "-50.00%"
      },
      "traffic_and_reach.returning_visitors": {
          "value": 3,
          "filterable_value": "3.0"
      },
      "career_site_events.returning_visitors_diff": {
          "value": 0.5,
          "rendered": "50.00%"
      }
  },
  {
      "career_site_events.prev_current": {
          "value": "Current"
      },
      "career_site_events.event_country": {
          "value": "United States"
      },
      "career_site_events.event_state": {
          "value": "South Carolina"
      },
      "career_site_events.hc_key": {
          "value": "us-sc",
          "filterable_value": "\"us-sc\""
      },
      "traffic_and_reach.unique_visitors": {
          "value": 1,
          "filterable_value": "1.0"
      },
      "career_site_events.unique_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.total_visitors": {
          "value": 1,
          "filterable_value": "1.0"
      },
      "career_site_events.total_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.new_visitors": {
          "value": 1,
          "filterable_value": "1.0"
      },
      "career_site_events.new_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.returning_visitors": {
          "value": 0,
          "filterable_value": "0.0"
      },
      "career_site_events.returning_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      }
  },
  {
      "career_site_events.prev_current": {
          "value": "Current"
      },
      "career_site_events.event_country": {
          "value": "Jamaica"
      },
      "career_site_events.event_state": {
          "value": "Kingston"
      },
      "career_site_events.hc_key": {
          "value": "jm-ki",
          "filterable_value": "\"jm-ki\""
      },
      "traffic_and_reach.unique_visitors": {
          "value": 1,
          "filterable_value": "1.0"
      },
      "career_site_events.unique_visitors_diff": {
          "value": 0,
          "rendered": "0.00%",
          "filterable_value": "0.0"
      },
      "traffic_and_reach.total_visitors": {
          "value": 1,
          "filterable_value": "1.0"
      },
      "career_site_events.total_visitors_diff": {
          "value": 0,
          "rendered": "0.00%",
          "filterable_value": "0.0"
      },
      "traffic_and_reach.new_visitors": {
          "value": 1,
          "filterable_value": "1.0"
      },
      "career_site_events.new_visitors_diff": {
          "value": 0,
          "rendered": "0.00%",
          "filterable_value": "0.0"
      },
      "traffic_and_reach.returning_visitors": {
          "value": 0,
          "filterable_value": "0.0"
      },
      "career_site_events.returning_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      }
  },
  {
      "career_site_events.prev_current": {
          "value": "Current"
      },
      "career_site_events.event_country": {
          "value": "United States"
      },
      "career_site_events.event_state": {
          "value": "California"
      },
      "career_site_events.hc_key": {
          "value": "us-ca",
          "filterable_value": "\"us-ca\""
      },
      "traffic_and_reach.unique_visitors": {
          "value": 5,
          "filterable_value": "5.0"
      },
      "career_site_events.unique_visitors_diff": {
          "value": -0.16666666666666666,
          "rendered": "-16.67%"
      },
      "traffic_and_reach.total_visitors": {
          "value": 7,
          "filterable_value": "7.0"
      },
      "career_site_events.total_visitors_diff": {
          "value": -0.36363636363636365,
          "rendered": "-36.36%"
      },
      "traffic_and_reach.new_visitors": {
          "value": 5,
          "filterable_value": "5.0"
      },
      "career_site_events.new_visitors_diff": {
          "value": 0.25,
          "rendered": "25.00%"
      },
      "traffic_and_reach.returning_visitors": {
          "value": 2,
          "filterable_value": "2.0"
      },
      "career_site_events.returning_visitors_diff": {
          "value": -0.6,
          "rendered": "-60.00%"
      }
  },
  {
      "career_site_events.prev_current": {
          "value": "Current"
      },
      "career_site_events.event_country": {
          "value": "Mexico"
      },
      "career_site_events.event_state": {
          "value": "Baja California Sur"
      },
      "career_site_events.hc_key": {
          "value": "mx-bs",
          "filterable_value": "\"mx-bs\""
      },
      "traffic_and_reach.unique_visitors": {
          "value": 1,
          "filterable_value": "1.0"
      },
      "career_site_events.unique_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.total_visitors": {
          "value": 1,
          "filterable_value": "1.0"
      },
      "career_site_events.total_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.new_visitors": {
          "value": 1,
          "filterable_value": "1.0"
      },
      "career_site_events.new_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.returning_visitors": {
          "value": 0,
          "filterable_value": "0.0"
      },
      "career_site_events.returning_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      }
  },
  {
      "career_site_events.prev_current": {
          "value": "Current"
      },
      "career_site_events.event_country": {
          "value": "United States"
      },
      "career_site_events.event_state": {
          "value": "Nevada"
      },
      "career_site_events.hc_key": {
          "value": "us-nv",
          "filterable_value": "\"us-nv\""
      },
      "traffic_and_reach.unique_visitors": {
          "value": 4,
          "filterable_value": "4.0"
      },
      "career_site_events.unique_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.total_visitors": {
          "value": 6,
          "filterable_value": "6.0"
      },
      "career_site_events.total_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.new_visitors": {
          "value": 4,
          "filterable_value": "4.0"
      },
      "career_site_events.new_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.returning_visitors": {
          "value": 2,
          "filterable_value": "2.0"
      },
      "career_site_events.returning_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      }
  },
  {
      "career_site_events.prev_current": {
          "value": "Current"
      },
      "career_site_events.event_country": {
          "value": "United States"
      },
      "career_site_events.event_state": {
          "value": "Oklahoma"
      },
      "career_site_events.hc_key": {
          "value": "us-ok",
          "filterable_value": "\"us-ok\""
      },
      "traffic_and_reach.unique_visitors": {
          "value": 1,
          "filterable_value": "1.0"
      },
      "career_site_events.unique_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.total_visitors": {
          "value": 1,
          "filterable_value": "1.0"
      },
      "career_site_events.total_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.new_visitors": {
          "value": 1,
          "filterable_value": "1.0"
      },
      "career_site_events.new_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.returning_visitors": {
          "value": 0,
          "filterable_value": "0.0"
      },
      "career_site_events.returning_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      }
  },
  {
      "career_site_events.prev_current": {
          "value": "Current"
      },
      "career_site_events.event_country": {
          "value": "United States"
      },
      "career_site_events.event_state": {
          "value": "Illinois"
      },
      "career_site_events.hc_key": {
          "value": "us-il",
          "filterable_value": "\"us-il\""
      },
      "traffic_and_reach.unique_visitors": {
          "value": 1,
          "filterable_value": "1.0"
      },
      "career_site_events.unique_visitors_diff": {
          "value": -0.75,
          "rendered": "-75.00%"
      },
      "traffic_and_reach.total_visitors": {
          "value": 1,
          "filterable_value": "1.0"
      },
      "career_site_events.total_visitors_diff": {
          "value": -0.8888888888888888,
          "rendered": "-88.89%"
      },
      "traffic_and_reach.new_visitors": {
          "value": 1,
          "filterable_value": "1.0"
      },
      "career_site_events.new_visitors_diff": {
          "value": -0.6666666666666666,
          "rendered": "-66.67%"
      },
      "traffic_and_reach.returning_visitors": {
          "value": 0,
          "filterable_value": "0.0"
      },
      "career_site_events.returning_visitors_diff": {
          "value": -1,
          "rendered": "-100.00%",
          "filterable_value": "-1.0"
      }
  },
  {
      "career_site_events.prev_current": {
          "value": "Current"
      },
      "career_site_events.event_country": {
          "value": "Pakistan"
      },
      "career_site_events.event_state": {
          "value": "Islamabad"
      },
      "career_site_events.hc_key": {
          "value": "pk-is",
          "filterable_value": "\"pk-is\""
      },
      "traffic_and_reach.unique_visitors": {
          "value": 1,
          "filterable_value": "1.0"
      },
      "career_site_events.unique_visitors_diff": {
          "value": 0,
          "rendered": "0.00%",
          "filterable_value": "0.0"
      },
      "traffic_and_reach.total_visitors": {
          "value": 3,
          "filterable_value": "3.0"
      },
      "career_site_events.total_visitors_diff": {
          "value": 0.5,
          "rendered": "50.00%"
      },
      "traffic_and_reach.new_visitors": {
          "value": 1,
          "filterable_value": "1.0"
      },
      "career_site_events.new_visitors_diff": {
          "value": 0,
          "rendered": "0.00%",
          "filterable_value": "0.0"
      },
      "traffic_and_reach.returning_visitors": {
          "value": 2,
          "filterable_value": "2.0"
      },
      "career_site_events.returning_visitors_diff": {
          "value": 1,
          "rendered": "100.00%",
          "filterable_value": "1.0"
      }
  },
  {
      "career_site_events.prev_current": {
          "value": "Current"
      },
      "career_site_events.event_country": {
          "value": "United States"
      },
      "career_site_events.event_state": {
          "value": "Utah"
      },
      "career_site_events.hc_key": {
          "value": "us-ut",
          "filterable_value": "\"us-ut\""
      },
      "traffic_and_reach.unique_visitors": {
          "value": 2,
          "filterable_value": "2.0"
      },
      "career_site_events.unique_visitors_diff": {
          "value": 1,
          "rendered": "100.00%",
          "filterable_value": "1.0"
      },
      "traffic_and_reach.total_visitors": {
          "value": 3,
          "filterable_value": "3.0"
      },
      "career_site_events.total_visitors_diff": {
          "value": 0,
          "rendered": "0.00%",
          "filterable_value": "0.0"
      },
      "traffic_and_reach.new_visitors": {
          "value": 2,
          "filterable_value": "2.0"
      },
      "career_site_events.new_visitors_diff": {
          "value": 1,
          "rendered": "100.00%",
          "filterable_value": "1.0"
      },
      "traffic_and_reach.returning_visitors": {
          "value": 1,
          "filterable_value": "1.0"
      },
      "career_site_events.returning_visitors_diff": {
          "value": -0.5,
          "rendered": "-50.00%"
      }
  },
  {
      "career_site_events.prev_current": {
          "value": "Current"
      },
      "career_site_events.event_country": {
          "value": "Germany"
      },
      "career_site_events.event_state": {
          "value": "Saxony"
      },
      "career_site_events.hc_key": {
          "value": "de-sn",
          "filterable_value": "\"de-sn\""
      },
      "traffic_and_reach.unique_visitors": {
          "value": 2,
          "filterable_value": "2.0"
      },
      "career_site_events.unique_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.total_visitors": {
          "value": 3,
          "filterable_value": "3.0"
      },
      "career_site_events.total_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.new_visitors": {
          "value": 2,
          "filterable_value": "2.0"
      },
      "career_site_events.new_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.returning_visitors": {
          "value": 1,
          "filterable_value": "1.0"
      },
      "career_site_events.returning_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      }
  },
  {
      "career_site_events.prev_current": {
          "value": "Current"
      },
      "career_site_events.event_country": {
          "value": "Benin"
      },
      "career_site_events.event_state": {
          "value": "Littoral"
      },
      "career_site_events.hc_key": {
          "value": "bj-li",
          "filterable_value": "\"bj-li\""
      },
      "traffic_and_reach.unique_visitors": {
          "value": 2,
          "filterable_value": "2.0"
      },
      "career_site_events.unique_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.total_visitors": {
          "value": 3,
          "filterable_value": "3.0"
      },
      "career_site_events.total_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.new_visitors": {
          "value": 2,
          "filterable_value": "2.0"
      },
      "career_site_events.new_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.returning_visitors": {
          "value": 1,
          "filterable_value": "1.0"
      },
      "career_site_events.returning_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      }
  },
  {
      "career_site_events.prev_current": {
          "value": "Current"
      },
      "career_site_events.event_country": {
          "value": "India"
      },
      "career_site_events.event_state": {
          "value": "Maharashtra"
      },
      "career_site_events.hc_key": {
          "value": "in-mh",
          "filterable_value": "\"in-mh\""
      },
      "traffic_and_reach.unique_visitors": {
          "value": 4,
          "filterable_value": "4.0"
      },
      "career_site_events.unique_visitors_diff": {
          "value": 0,
          "rendered": "0.00%",
          "filterable_value": "0.0"
      },
      "traffic_and_reach.total_visitors": {
          "value": 6,
          "filterable_value": "6.0"
      },
      "career_site_events.total_visitors_diff": {
          "value": -0.3333333333333333,
          "rendered": "-33.33%"
      },
      "traffic_and_reach.new_visitors": {
          "value": 3,
          "filterable_value": "3.0"
      },
      "career_site_events.new_visitors_diff": {
          "value": 2,
          "rendered": "200.00%",
          "filterable_value": "2.0"
      },
      "traffic_and_reach.returning_visitors": {
          "value": 2,
          "filterable_value": "2.0"
      },
      "career_site_events.returning_visitors_diff": {
          "value": -0.6,
          "rendered": "-60.00%"
      }
  },
  {
      "career_site_events.prev_current": {
          "value": "Current"
      },
      "career_site_events.event_country": {
          "value": "Brazil"
      },
      "career_site_events.event_state": {
          "value": "São Paulo"
      },
      "career_site_events.hc_key": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.unique_visitors": {
          "value": 1,
          "filterable_value": "1.0"
      },
      "career_site_events.unique_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.total_visitors": {
          "value": 2,
          "filterable_value": "2.0"
      },
      "career_site_events.total_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.new_visitors": {
          "value": 1,
          "filterable_value": "1.0"
      },
      "career_site_events.new_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.returning_visitors": {
          "value": 1,
          "filterable_value": "1.0"
      },
      "career_site_events.returning_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      }
  },
  {
      "career_site_events.prev_current": {
          "value": "Current"
      },
      "career_site_events.event_country": {
          "value": "Saint Lucia"
      },
      "career_site_events.event_state": {
          "value": "Castries"
      },
      "career_site_events.hc_key": {
          "value": "lc-6594",
          "filterable_value": "\"lc-6594\""
      },
      "traffic_and_reach.unique_visitors": {
          "value": 1,
          "filterable_value": "1.0"
      },
      "career_site_events.unique_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.total_visitors": {
          "value": 2,
          "filterable_value": "2.0"
      },
      "career_site_events.total_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.new_visitors": {
          "value": 1,
          "filterable_value": "1.0"
      },
      "career_site_events.new_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.returning_visitors": {
          "value": 1,
          "filterable_value": "1.0"
      },
      "career_site_events.returning_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      }
  },
  {
      "career_site_events.prev_current": {
          "value": "Current"
      },
      "career_site_events.event_country": {
          "value": "India"
      },
      "career_site_events.event_state": {
          "value": "Gujarat"
      },
      "career_site_events.hc_key": {
          "value": "in-2984",
          "filterable_value": "\"in-2984\""
      },
      "traffic_and_reach.unique_visitors": {
          "value": 3,
          "filterable_value": "3.0"
      },
      "career_site_events.unique_visitors_diff": {
          "value": 2,
          "rendered": "200.00%",
          "filterable_value": "2.0"
      },
      "traffic_and_reach.total_visitors": {
          "value": 8,
          "filterable_value": "8.0"
      },
      "career_site_events.total_visitors_diff": {
          "value": 3,
          "rendered": "300.00%",
          "filterable_value": "3.0"
      },
      "traffic_and_reach.new_visitors": {
          "value": 2,
          "filterable_value": "2.0"
      },
      "career_site_events.new_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.returning_visitors": {
          "value": 5,
          "filterable_value": "5.0"
      },
      "career_site_events.returning_visitors_diff": {
          "value": 4,
          "rendered": "400.00%",
          "filterable_value": "4.0"
      }
  },
  {
      "career_site_events.prev_current": {
          "value": "Current"
      },
      "career_site_events.event_country": {
          "value": "Canada"
      },
      "career_site_events.event_state": {
          "value": "New Brunswick"
      },
      "career_site_events.hc_key": {
          "value": "ca-nb",
          "filterable_value": "\"ca-nb\""
      },
      "traffic_and_reach.unique_visitors": {
          "value": 161,
          "filterable_value": "161.0"
      },
      "career_site_events.unique_visitors_diff": {
          "value": 0.7888888888888889,
          "rendered": "78.89%"
      },
      "traffic_and_reach.total_visitors": {
          "value": 317,
          "filterable_value": "317.0"
      },
      "career_site_events.total_visitors_diff": {
          "value": 0.6861702127659575,
          "rendered": "68.62%"
      },
      "traffic_and_reach.new_visitors": {
          "value": 143,
          "filterable_value": "143.0"
      },
      "career_site_events.new_visitors_diff": {
          "value": 0.9066666666666666,
          "rendered": "90.67%"
      },
      "traffic_and_reach.returning_visitors": {
          "value": 156,
          "filterable_value": "156.0"
      },
      "career_site_events.returning_visitors_diff": {
          "value": 0.5918367346938775,
          "rendered": "59.18%"
      }
  },
  {
      "career_site_events.prev_current": {
          "value": "Current"
      },
      "career_site_events.event_country": {
          "value": "Colombia"
      },
      "career_site_events.event_state": {
          "value": "Bogota D.C."
      },
      "career_site_events.hc_key": {
          "value": "co-1136",
          "filterable_value": "\"co-1136\""
      },
      "traffic_and_reach.unique_visitors": {
          "value": 1,
          "filterable_value": "1.0"
      },
      "career_site_events.unique_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.total_visitors": {
          "value": 2,
          "filterable_value": "2.0"
      },
      "career_site_events.total_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.new_visitors": {
          "value": 0,
          "filterable_value": "0.0"
      },
      "career_site_events.new_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.returning_visitors": {
          "value": 1,
          "filterable_value": "1.0"
      },
      "career_site_events.returning_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      }
  },
  {
      "career_site_events.prev_current": {
          "value": "Current"
      },
      "career_site_events.event_country": {
          "value": "Germany"
      },
      "career_site_events.event_state": {
          "value": "Schleswig-Holstein",
          "filterable_value": "\"Schleswig-Holstein\""
      },
      "career_site_events.hc_key": {
          "value": "de-sh",
          "filterable_value": "\"de-sh\""
      },
      "traffic_and_reach.unique_visitors": {
          "value": 1,
          "filterable_value": "1.0"
      },
      "career_site_events.unique_visitors_diff": {
          "value": 0,
          "rendered": "0.00%",
          "filterable_value": "0.0"
      },
      "traffic_and_reach.total_visitors": {
          "value": 2,
          "filterable_value": "2.0"
      },
      "career_site_events.total_visitors_diff": {
          "value": 1,
          "rendered": "100.00%",
          "filterable_value": "1.0"
      },
      "traffic_and_reach.new_visitors": {
          "value": 1,
          "filterable_value": "1.0"
      },
      "career_site_events.new_visitors_diff": {
          "value": 0,
          "rendered": "0.00%",
          "filterable_value": "0.0"
      },
      "traffic_and_reach.returning_visitors": {
          "value": 1,
          "filterable_value": "1.0"
      },
      "career_site_events.returning_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      }
  },
  {
      "career_site_events.prev_current": {
          "value": "Current"
      },
      "career_site_events.event_country": {
          "value": "United States"
      },
      "career_site_events.event_state": {
          "value": "New Jersey"
      },
      "career_site_events.hc_key": {
          "value": "us-nj",
          "filterable_value": "\"us-nj\""
      },
      "traffic_and_reach.unique_visitors": {
          "value": 2,
          "filterable_value": "2.0"
      },
      "career_site_events.unique_visitors_diff": {
          "value": 0,
          "rendered": "0.00%",
          "filterable_value": "0.0"
      },
      "traffic_and_reach.total_visitors": {
          "value": 3,
          "filterable_value": "3.0"
      },
      "career_site_events.total_visitors_diff": {
          "value": 0.5,
          "rendered": "50.00%"
      },
      "traffic_and_reach.new_visitors": {
          "value": 2,
          "filterable_value": "2.0"
      },
      "career_site_events.new_visitors_diff": {
          "value": 0,
          "rendered": "0.00%",
          "filterable_value": "0.0"
      },
      "traffic_and_reach.returning_visitors": {
          "value": 1,
          "filterable_value": "1.0"
      },
      "career_site_events.returning_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      }
  },
  {
      "career_site_events.prev_current": {
          "value": "Current"
      },
      "career_site_events.event_country": {
          "value": "Spain"
      },
      "career_site_events.event_state": {
          "value": "Catalonia"
      },
      "career_site_events.hc_key": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.unique_visitors": {
          "value": 2,
          "filterable_value": "2.0"
      },
      "career_site_events.unique_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.total_visitors": {
          "value": 3,
          "filterable_value": "3.0"
      },
      "career_site_events.total_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.new_visitors": {
          "value": 2,
          "filterable_value": "2.0"
      },
      "career_site_events.new_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.returning_visitors": {
          "value": 1,
          "filterable_value": "1.0"
      },
      "career_site_events.returning_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      }
  },
  {
      "career_site_events.prev_current": {
          "value": "Current"
      },
      "career_site_events.event_country": {
          "value": "United States"
      },
      "career_site_events.event_state": {
          "value": "North Carolina"
      },
      "career_site_events.hc_key": {
          "value": "us-nc",
          "filterable_value": "\"us-nc\""
      },
      "traffic_and_reach.unique_visitors": {
          "value": 4,
          "filterable_value": "4.0"
      },
      "career_site_events.unique_visitors_diff": {
          "value": 1,
          "rendered": "100.00%",
          "filterable_value": "1.0"
      },
      "traffic_and_reach.total_visitors": {
          "value": 6,
          "filterable_value": "6.0"
      },
      "career_site_events.total_visitors_diff": {
          "value": 1,
          "rendered": "100.00%",
          "filterable_value": "1.0"
      },
      "traffic_and_reach.new_visitors": {
          "value": 4,
          "filterable_value": "4.0"
      },
      "career_site_events.new_visitors_diff": {
          "value": 1,
          "rendered": "100.00%",
          "filterable_value": "1.0"
      },
      "traffic_and_reach.returning_visitors": {
          "value": 2,
          "filterable_value": "2.0"
      },
      "career_site_events.returning_visitors_diff": {
          "value": 1,
          "rendered": "100.00%",
          "filterable_value": "1.0"
      }
  },
  {
      "career_site_events.prev_current": {
          "value": "Current"
      },
      "career_site_events.event_country": {
          "value": "United States"
      },
      "career_site_events.event_state": {
          "value": "Arizona"
      },
      "career_site_events.hc_key": {
          "value": "us-az",
          "filterable_value": "\"us-az\""
      },
      "traffic_and_reach.unique_visitors": {
          "value": 1,
          "filterable_value": "1.0"
      },
      "career_site_events.unique_visitors_diff": {
          "value": 0,
          "rendered": "0.00%",
          "filterable_value": "0.0"
      },
      "traffic_and_reach.total_visitors": {
          "value": 1,
          "filterable_value": "1.0"
      },
      "career_site_events.total_visitors_diff": {
          "value": 0,
          "rendered": "0.00%",
          "filterable_value": "0.0"
      },
      "traffic_and_reach.new_visitors": {
          "value": 1,
          "filterable_value": "1.0"
      },
      "career_site_events.new_visitors_diff": {
          "value": 0,
          "rendered": "0.00%",
          "filterable_value": "0.0"
      },
      "traffic_and_reach.returning_visitors": {
          "value": 0,
          "filterable_value": "0.0"
      },
      "career_site_events.returning_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      }
  },
  {
      "career_site_events.prev_current": {
          "value": "Current"
      },
      "career_site_events.event_country": {
          "value": "Ireland"
      },
      "career_site_events.event_state": {
          "value": "Leinster"
      },
      "career_site_events.hc_key": {
          "value": "ie-7035",
          "filterable_value": "\"ie-7035\""
      },
      "traffic_and_reach.unique_visitors": {
          "value": 1,
          "filterable_value": "1.0"
      },
      "career_site_events.unique_visitors_diff": {
          "value": -0.8333333333333334,
          "rendered": "-83.33%"
      },
      "traffic_and_reach.total_visitors": {
          "value": 2,
          "filterable_value": "2.0"
      },
      "career_site_events.total_visitors_diff": {
          "value": -0.7777777777777778,
          "rendered": "-77.78%"
      },
      "traffic_and_reach.new_visitors": {
          "value": 1,
          "filterable_value": "1.0"
      },
      "career_site_events.new_visitors_diff": {
          "value": -0.8333333333333334,
          "rendered": "-83.33%"
      },
      "traffic_and_reach.returning_visitors": {
          "value": 1,
          "filterable_value": "1.0"
      },
      "career_site_events.returning_visitors_diff": {
          "value": -0.6666666666666666,
          "rendered": "-66.67%"
      }
  },
  {
      "career_site_events.prev_current": {
          "value": "Current"
      },
      "career_site_events.event_country": {
          "value": "United States"
      },
      "career_site_events.event_state": {
          "value": "Indiana"
      },
      "career_site_events.hc_key": {
          "value": "us-in",
          "filterable_value": "\"us-in\""
      },
      "traffic_and_reach.unique_visitors": {
          "value": 2,
          "filterable_value": "2.0"
      },
      "career_site_events.unique_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.total_visitors": {
          "value": 4,
          "filterable_value": "4.0"
      },
      "career_site_events.total_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.new_visitors": {
          "value": 2,
          "filterable_value": "2.0"
      },
      "career_site_events.new_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.returning_visitors": {
          "value": 2,
          "filterable_value": "2.0"
      },
      "career_site_events.returning_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      }
  },
  {
      "career_site_events.prev_current": {
          "value": "Current"
      },
      "career_site_events.event_country": {
          "value": "Canada"
      },
      "career_site_events.event_state": {
          "value": "Saskatchewan"
      },
      "career_site_events.hc_key": {
          "value": "ca-sk",
          "filterable_value": "\"ca-sk\""
      },
      "traffic_and_reach.unique_visitors": {
          "value": 400,
          "filterable_value": "400.0"
      },
      "career_site_events.unique_visitors_diff": {
          "value": 0.3468013468013468,
          "rendered": "34.68%"
      },
      "traffic_and_reach.total_visitors": {
          "value": 792,
          "filterable_value": "792.0"
      },
      "career_site_events.total_visitors_diff": {
          "value": 0.3515358361774744,
          "rendered": "35.15%"
      },
      "traffic_and_reach.new_visitors": {
          "value": 334,
          "filterable_value": "334.0"
      },
      "career_site_events.new_visitors_diff": {
          "value": 0.42127659574468085,
          "rendered": "42.13%"
      },
      "traffic_and_reach.returning_visitors": {
          "value": 392,
          "filterable_value": "392.0"
      },
      "career_site_events.returning_visitors_diff": {
          "value": 0.356401384083045,
          "rendered": "35.64%"
      }
  },
  {
      "career_site_events.prev_current": {
          "value": "Current"
      },
      "career_site_events.event_country": {
          "value": "India"
      },
      "career_site_events.event_state": {
          "value": "Karnataka"
      },
      "career_site_events.hc_key": {
          "value": "in-ka",
          "filterable_value": "\"in-ka\""
      },
      "traffic_and_reach.unique_visitors": {
          "value": 12,
          "filterable_value": "12.0"
      },
      "career_site_events.unique_visitors_diff": {
          "value": 0.5,
          "rendered": "50.00%"
      },
      "traffic_and_reach.total_visitors": {
          "value": 42,
          "filterable_value": "42.0"
      },
      "career_site_events.total_visitors_diff": {
          "value": 1.2105263157894737,
          "rendered": "121.05%"
      },
      "traffic_and_reach.new_visitors": {
          "value": 3,
          "filterable_value": "3.0"
      },
      "career_site_events.new_visitors_diff": {
          "value": 0.5,
          "rendered": "50.00%"
      },
      "traffic_and_reach.returning_visitors": {
          "value": 30,
          "filterable_value": "30.0"
      },
      "career_site_events.returning_visitors_diff": {
          "value": 1.7272727272727273,
          "rendered": "172.73%"
      }
  },
  {
      "career_site_events.prev_current": {
          "value": "Current"
      },
      "career_site_events.event_country": {
          "value": "France"
      },
      "career_site_events.event_state": {
          "value": "Île-de-France",
          "filterable_value": "\"Île-de-France\""
      },
      "career_site_events.hc_key": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.unique_visitors": {
          "value": 3,
          "filterable_value": "3.0"
      },
      "career_site_events.unique_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.total_visitors": {
          "value": 4,
          "filterable_value": "4.0"
      },
      "career_site_events.total_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.new_visitors": {
          "value": 3,
          "filterable_value": "3.0"
      },
      "career_site_events.new_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.returning_visitors": {
          "value": 1,
          "filterable_value": "1.0"
      },
      "career_site_events.returning_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      }
  },
  {
      "career_site_events.prev_current": {
          "value": "Current"
      },
      "career_site_events.event_country": {
          "value": "Canada"
      },
      "career_site_events.event_state": {
          "value": "Nova Scotia"
      },
      "career_site_events.hc_key": {
          "value": "ca-ns",
          "filterable_value": "\"ca-ns\""
      },
      "traffic_and_reach.unique_visitors": {
          "value": 323,
          "filterable_value": "323.0"
      },
      "career_site_events.unique_visitors_diff": {
          "value": 0.7845303867403315,
          "rendered": "78.45%"
      },
      "traffic_and_reach.total_visitors": {
          "value": 638,
          "filterable_value": "638.0"
      },
      "career_site_events.total_visitors_diff": {
          "value": 0.8600583090379009,
          "rendered": "86.01%"
      },
      "traffic_and_reach.new_visitors": {
          "value": 275,
          "filterable_value": "275.0"
      },
      "career_site_events.new_visitors_diff": {
          "value": 0.8456375838926175,
          "rendered": "84.56%"
      },
      "traffic_and_reach.returning_visitors": {
          "value": 315,
          "filterable_value": "315.0"
      },
      "career_site_events.returning_visitors_diff": {
          "value": 0.9444444444444444,
          "rendered": "94.44%"
      }
  },
  {
      "career_site_events.prev_current": {
          "value": "Current"
      },
      "career_site_events.event_country": {
          "value": "Ireland"
      },
      "career_site_events.event_state": {
          "value": "Leinster"
      },
      "career_site_events.hc_key": {
          "value": "ie-mh",
          "filterable_value": "\"ie-mh\""
      },
      "traffic_and_reach.unique_visitors": {
          "value": 4,
          "filterable_value": "4.0"
      },
      "career_site_events.unique_visitors_diff": {
          "value": 3,
          "rendered": "300.00%",
          "filterable_value": "3.0"
      },
      "traffic_and_reach.total_visitors": {
          "value": 7,
          "filterable_value": "7.0"
      },
      "career_site_events.total_visitors_diff": {
          "value": 2.5,
          "rendered": "250.00%"
      },
      "traffic_and_reach.new_visitors": {
          "value": 4,
          "filterable_value": "4.0"
      },
      "career_site_events.new_visitors_diff": {
          "value": 3,
          "rendered": "300.00%",
          "filterable_value": "3.0"
      },
      "traffic_and_reach.returning_visitors": {
          "value": 3,
          "filterable_value": "3.0"
      },
      "career_site_events.returning_visitors_diff": {
          "value": 2,
          "rendered": "200.00%",
          "filterable_value": "2.0"
      }
  },
  {
      "career_site_events.prev_current": {
          "value": "Current"
      },
      "career_site_events.event_country": {
          "value": "Pakistan"
      },
      "career_site_events.event_state": {
          "value": "Sindh"
      },
      "career_site_events.hc_key": {
          "value": "pk-sd",
          "filterable_value": "\"pk-sd\""
      },
      "traffic_and_reach.unique_visitors": {
          "value": 1,
          "filterable_value": "1.0"
      },
      "career_site_events.unique_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.total_visitors": {
          "value": 2,
          "filterable_value": "2.0"
      },
      "career_site_events.total_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.new_visitors": {
          "value": 1,
          "filterable_value": "1.0"
      },
      "career_site_events.new_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.returning_visitors": {
          "value": 1,
          "filterable_value": "1.0"
      },
      "career_site_events.returning_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      }
  },
  {
      "career_site_events.prev_current": {
          "value": "Current"
      },
      "career_site_events.event_country": {
          "value": "Bangladesh"
      },
      "career_site_events.event_state": {
          "value": "Mymensingh Division"
      },
      "career_site_events.hc_key": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.unique_visitors": {
          "value": 1,
          "filterable_value": "1.0"
      },
      "career_site_events.unique_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.total_visitors": {
          "value": 2,
          "filterable_value": "2.0"
      },
      "career_site_events.total_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.new_visitors": {
          "value": 1,
          "filterable_value": "1.0"
      },
      "career_site_events.new_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.returning_visitors": {
          "value": 1,
          "filterable_value": "1.0"
      },
      "career_site_events.returning_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      }
  },
  {
      "career_site_events.prev_current": {
          "value": "Current"
      },
      "career_site_events.event_country": {
          "value": "Canada"
      },
      "career_site_events.event_state": {
          "value": "Alberta"
      },
      "career_site_events.hc_key": {
          "value": "ca-ab",
          "filterable_value": "\"ca-ab\""
      },
      "traffic_and_reach.unique_visitors": {
          "value": 2247,
          "rendered": "2,247",
          "filterable_value": "2247.0"
      },
      "career_site_events.unique_visitors_diff": {
          "value": 0.5275322909585316,
          "rendered": "52.75%"
      },
      "traffic_and_reach.total_visitors": {
          "value": 4460,
          "rendered": "4,460",
          "filterable_value": "4460.0"
      },
      "career_site_events.total_visitors_diff": {
          "value": 0.5185563500170242,
          "rendered": "51.86%"
      },
      "traffic_and_reach.new_visitors": {
          "value": 1864,
          "rendered": "1,864",
          "filterable_value": "1864.0"
      },
      "career_site_events.new_visitors_diff": {
          "value": 0.6082830025884383,
          "rendered": "60.83%"
      },
      "traffic_and_reach.returning_visitors": {
          "value": 2213,
          "rendered": "2,213",
          "filterable_value": "2213.0"
      },
      "career_site_events.returning_visitors_diff": {
          "value": 0.509549795361528,
          "rendered": "50.95%"
      }
  },
  {
      "career_site_events.prev_current": {
          "value": "Current"
      },
      "career_site_events.event_country": {
          "value": "Canada"
      },
      "career_site_events.event_state": {
          "value": "Manitoba"
      },
      "career_site_events.hc_key": {
          "value": "ca-mb",
          "filterable_value": "\"ca-mb\""
      },
      "traffic_and_reach.unique_visitors": {
          "value": 483,
          "filterable_value": "483.0"
      },
      "career_site_events.unique_visitors_diff": {
          "value": 0.4375,
          "rendered": "43.75%"
      },
      "traffic_and_reach.total_visitors": {
          "value": 991,
          "filterable_value": "991.0"
      },
      "career_site_events.total_visitors_diff": {
          "value": 0.44250363901018924,
          "rendered": "44.25%"
      },
      "traffic_and_reach.new_visitors": {
          "value": 402,
          "filterable_value": "402.0"
      },
      "career_site_events.new_visitors_diff": {
          "value": 0.608,
          "rendered": "60.80%"
      },
      "traffic_and_reach.returning_visitors": {
          "value": 508,
          "filterable_value": "508.0"
      },
      "career_site_events.returning_visitors_diff": {
          "value": 0.4472934472934473,
          "rendered": "44.73%"
      }
  },
  {
      "career_site_events.prev_current": {
          "value": "Current"
      },
      "career_site_events.event_country": {
          "value": "India"
      },
      "career_site_events.event_state": {
          "value": "Tamil Nadu"
      },
      "career_site_events.hc_key": {
          "value": "in-tn",
          "filterable_value": "\"in-tn\""
      },
      "traffic_and_reach.unique_visitors": {
          "value": 2,
          "filterable_value": "2.0"
      },
      "career_site_events.unique_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.total_visitors": {
          "value": 4,
          "filterable_value": "4.0"
      },
      "career_site_events.total_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.new_visitors": {
          "value": 2,
          "filterable_value": "2.0"
      },
      "career_site_events.new_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.returning_visitors": {
          "value": 2,
          "filterable_value": "2.0"
      },
      "career_site_events.returning_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      }
  },
  {
      "career_site_events.prev_current": {
          "value": "Current"
      },
      "career_site_events.event_country": {
          "value": "Canada"
      },
      "career_site_events.event_state": {
          "value": "British Columbia"
      },
      "career_site_events.hc_key": {
          "value": "ca-bc",
          "filterable_value": "\"ca-bc\""
      },
      "traffic_and_reach.unique_visitors": {
          "value": 1589,
          "rendered": "1,589",
          "filterable_value": "1589.0"
      },
      "career_site_events.unique_visitors_diff": {
          "value": 0.2621127879269261,
          "rendered": "26.21%"
      },
      "traffic_and_reach.total_visitors": {
          "value": 3176,
          "rendered": "3,176",
          "filterable_value": "3176.0"
      },
      "career_site_events.total_visitors_diff": {
          "value": 0.2734562951082598,
          "rendered": "27.35%"
      },
      "traffic_and_reach.new_visitors": {
          "value": 1318,
          "rendered": "1,318",
          "filterable_value": "1318.0"
      },
      "career_site_events.new_visitors_diff": {
          "value": 0.28085519922254615,
          "rendered": "28.09%"
      },
      "traffic_and_reach.returning_visitors": {
          "value": 1587,
          "rendered": "1,587",
          "filterable_value": "1587.0"
      },
      "career_site_events.returning_visitors_diff": {
          "value": 0.28502024291497974,
          "rendered": "28.50%"
      }
  },
  {
      "career_site_events.prev_current": {
          "value": "Current"
      },
      "career_site_events.event_country": {
          "value": "United States"
      },
      "career_site_events.event_state": {
          "value": "Nebraska"
      },
      "career_site_events.hc_key": {
          "value": "us-ne",
          "filterable_value": "\"us-ne\""
      },
      "traffic_and_reach.unique_visitors": {
          "value": 1,
          "filterable_value": "1.0"
      },
      "career_site_events.unique_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.total_visitors": {
          "value": 2,
          "filterable_value": "2.0"
      },
      "career_site_events.total_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.new_visitors": {
          "value": 1,
          "filterable_value": "1.0"
      },
      "career_site_events.new_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.returning_visitors": {
          "value": 1,
          "filterable_value": "1.0"
      },
      "career_site_events.returning_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      }
  },
  {
      "career_site_events.prev_current": {
          "value": "Current"
      },
      "career_site_events.event_country": {
          "value": "Kuwait"
      },
      "career_site_events.event_state": {
          "value": "Al Asimah"
      },
      "career_site_events.hc_key": {
          "value": "kw-ku",
          "filterable_value": "\"kw-ku\""
      },
      "traffic_and_reach.unique_visitors": {
          "value": 1,
          "filterable_value": "1.0"
      },
      "career_site_events.unique_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.total_visitors": {
          "value": 2,
          "filterable_value": "2.0"
      },
      "career_site_events.total_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.new_visitors": {
          "value": 1,
          "filterable_value": "1.0"
      },
      "career_site_events.new_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.returning_visitors": {
          "value": 1,
          "filterable_value": "1.0"
      },
      "career_site_events.returning_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      }
  },
  {
      "career_site_events.prev_current": {
          "value": "Current"
      },
      "career_site_events.event_country": {
          "value": "United States"
      },
      "career_site_events.event_state": {
          "value": "New York"
      },
      "career_site_events.hc_key": {
          "value": "us-ny",
          "filterable_value": "\"us-ny\""
      },
      "traffic_and_reach.unique_visitors": {
          "value": 6,
          "filterable_value": "6.0"
      },
      "career_site_events.unique_visitors_diff": {
          "value": 1,
          "rendered": "100.00%",
          "filterable_value": "1.0"
      },
      "traffic_and_reach.total_visitors": {
          "value": 9,
          "filterable_value": "9.0"
      },
      "career_site_events.total_visitors_diff": {
          "value": 0.5,
          "rendered": "50.00%"
      },
      "traffic_and_reach.new_visitors": {
          "value": 6,
          "filterable_value": "6.0"
      },
      "career_site_events.new_visitors_diff": {
          "value": 1,
          "rendered": "100.00%",
          "filterable_value": "1.0"
      },
      "traffic_and_reach.returning_visitors": {
          "value": 3,
          "filterable_value": "3.0"
      },
      "career_site_events.returning_visitors_diff": {
          "value": 0,
          "rendered": "0.00%",
          "filterable_value": "0.0"
      }
  },
  {
      "career_site_events.prev_current": {
          "value": "Current"
      },
      "career_site_events.event_country": {
          "value": "Poland"
      },
      "career_site_events.event_state": {
          "value": "Mazovia"
      },
      "career_site_events.hc_key": {
          "value": "pl-mz",
          "filterable_value": "\"pl-mz\""
      },
      "traffic_and_reach.unique_visitors": {
          "value": 1,
          "filterable_value": "1.0"
      },
      "career_site_events.unique_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.total_visitors": {
          "value": 1,
          "filterable_value": "1.0"
      },
      "career_site_events.total_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.new_visitors": {
          "value": 1,
          "filterable_value": "1.0"
      },
      "career_site_events.new_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.returning_visitors": {
          "value": 0,
          "filterable_value": "0.0"
      },
      "career_site_events.returning_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      }
  },
  {
      "career_site_events.prev_current": {
          "value": "Current"
      },
      "career_site_events.event_country": {
          "value": "Morocco"
      },
      "career_site_events.event_state": {
          "value": "Rabat-Salé-Kénitra",
          "filterable_value": "\"Rabat-Salé-Kénitra\""
      },
      "career_site_events.hc_key": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.unique_visitors": {
          "value": 1,
          "filterable_value": "1.0"
      },
      "career_site_events.unique_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.total_visitors": {
          "value": 2,
          "filterable_value": "2.0"
      },
      "career_site_events.total_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.new_visitors": {
          "value": 1,
          "filterable_value": "1.0"
      },
      "career_site_events.new_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.returning_visitors": {
          "value": 1,
          "filterable_value": "1.0"
      },
      "career_site_events.returning_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      }
  },
  {
      "career_site_events.prev_current": {
          "value": "Current"
      },
      "career_site_events.event_country": {
          "value": "United States"
      },
      "career_site_events.event_state": {
          "value": "Mississippi"
      },
      "career_site_events.hc_key": {
          "value": "us-ms",
          "filterable_value": "\"us-ms\""
      },
      "traffic_and_reach.unique_visitors": {
          "value": 1,
          "filterable_value": "1.0"
      },
      "career_site_events.unique_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.total_visitors": {
          "value": 2,
          "filterable_value": "2.0"
      },
      "career_site_events.total_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.new_visitors": {
          "value": 1,
          "filterable_value": "1.0"
      },
      "career_site_events.new_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.returning_visitors": {
          "value": 1,
          "filterable_value": "1.0"
      },
      "career_site_events.returning_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      }
  },
  {
      "career_site_events.prev_current": {
          "value": "Current"
      },
      "career_site_events.event_country": {
          "value": "United Kingdom"
      },
      "career_site_events.event_state": {
          "value": "England"
      },
      "career_site_events.hc_key": {
          "value": "gb-eng",
          "filterable_value": "\"gb-eng\""
      },
      "traffic_and_reach.unique_visitors": {
          "value": 5,
          "filterable_value": "5.0"
      },
      "career_site_events.unique_visitors_diff": {
          "value": 0,
          "rendered": "0.00%",
          "filterable_value": "0.0"
      },
      "traffic_and_reach.total_visitors": {
          "value": 10,
          "filterable_value": "10.0"
      },
      "career_site_events.total_visitors_diff": {
          "value": 0.42857142857142855,
          "rendered": "42.86%"
      },
      "traffic_and_reach.new_visitors": {
          "value": 5,
          "filterable_value": "5.0"
      },
      "career_site_events.new_visitors_diff": {
          "value": 0.25,
          "rendered": "25.00%"
      },
      "traffic_and_reach.returning_visitors": {
          "value": 5,
          "filterable_value": "5.0"
      },
      "career_site_events.returning_visitors_diff": {
          "value": 1.5,
          "rendered": "150.00%"
      }
  },
  {
      "career_site_events.prev_current": {
          "value": "Current"
      },
      "career_site_events.event_country": {
          "value": "United States"
      },
      "career_site_events.event_state": {
          "value": "Florida"
      },
      "career_site_events.hc_key": {
          "value": "us-fl",
          "filterable_value": "\"us-fl\""
      },
      "traffic_and_reach.unique_visitors": {
          "value": 5,
          "filterable_value": "5.0"
      },
      "career_site_events.unique_visitors_diff": {
          "value": 0.25,
          "rendered": "25.00%"
      },
      "traffic_and_reach.total_visitors": {
          "value": 9,
          "filterable_value": "9.0"
      },
      "career_site_events.total_visitors_diff": {
          "value": 0.5,
          "rendered": "50.00%"
      },
      "traffic_and_reach.new_visitors": {
          "value": 4,
          "filterable_value": "4.0"
      },
      "career_site_events.new_visitors_diff": {
          "value": 0,
          "rendered": "0.00%",
          "filterable_value": "0.0"
      },
      "traffic_and_reach.returning_visitors": {
          "value": 4,
          "filterable_value": "4.0"
      },
      "career_site_events.returning_visitors_diff": {
          "value": 1,
          "rendered": "100.00%",
          "filterable_value": "1.0"
      }
  },
  {
      "career_site_events.prev_current": {
          "value": "Current"
      },
      "career_site_events.event_country": {
          "value": "Bahrain"
      },
      "career_site_events.event_state": {
          "value": "Manama"
      },
      "career_site_events.hc_key": {
          "value": "bh-6453",
          "filterable_value": "\"bh-6453\""
      },
      "traffic_and_reach.unique_visitors": {
          "value": 1,
          "filterable_value": "1.0"
      },
      "career_site_events.unique_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.total_visitors": {
          "value": 1,
          "filterable_value": "1.0"
      },
      "career_site_events.total_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.new_visitors": {
          "value": 1,
          "filterable_value": "1.0"
      },
      "career_site_events.new_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.returning_visitors": {
          "value": 0,
          "filterable_value": "0.0"
      },
      "career_site_events.returning_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      }
  },
  {
      "career_site_events.prev_current": {
          "value": "Current"
      },
      "career_site_events.event_country": {
          "value": "United States"
      },
      "career_site_events.event_state": {
          "value": "Alabama"
      },
      "career_site_events.hc_key": {
          "value": "us-al",
          "filterable_value": "\"us-al\""
      },
      "traffic_and_reach.unique_visitors": {
          "value": 2,
          "filterable_value": "2.0"
      },
      "career_site_events.unique_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.total_visitors": {
          "value": 4,
          "filterable_value": "4.0"
      },
      "career_site_events.total_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.new_visitors": {
          "value": 2,
          "filterable_value": "2.0"
      },
      "career_site_events.new_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.returning_visitors": {
          "value": 2,
          "filterable_value": "2.0"
      },
      "career_site_events.returning_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      }
  },
  {
      "career_site_events.prev_current": {
          "value": "Current"
      },
      "career_site_events.event_country": {
          "value": "Canada"
      },
      "career_site_events.event_state": {
          "value": "Quebec"
      },
      "career_site_events.hc_key": {
          "value": "ca-qc",
          "filterable_value": "\"ca-qc\""
      },
      "traffic_and_reach.unique_visitors": {
          "value": 623,
          "filterable_value": "623.0"
      },
      "career_site_events.unique_visitors_diff": {
          "value": 0.5232273838630807,
          "rendered": "52.32%"
      },
      "traffic_and_reach.total_visitors": {
          "value": 1164,
          "rendered": "1,164",
          "filterable_value": "1164.0"
      },
      "career_site_events.total_visitors_diff": {
          "value": 0.5396825396825397,
          "rendered": "53.97%"
      },
      "traffic_and_reach.new_visitors": {
          "value": 557,
          "filterable_value": "557.0"
      },
      "career_site_events.new_visitors_diff": {
          "value": 0.5260273972602739,
          "rendered": "52.60%"
      },
      "traffic_and_reach.returning_visitors": {
          "value": 541,
          "filterable_value": "541.0"
      },
      "career_site_events.returning_visitors_diff": {
          "value": 0.5590778097982709,
          "rendered": "55.91%"
      }
  },
  {
      "career_site_events.prev_current": {
          "value": "Current"
      },
      "career_site_events.event_country": {
          "value": "Brazil"
      },
      "career_site_events.event_state": {
          "value": "Minas Gerais"
      },
      "career_site_events.hc_key": {
          "value": "br-mg",
          "filterable_value": "\"br-mg\""
      },
      "traffic_and_reach.unique_visitors": {
          "value": 1,
          "filterable_value": "1.0"
      },
      "career_site_events.unique_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.total_visitors": {
          "value": 2,
          "filterable_value": "2.0"
      },
      "career_site_events.total_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.new_visitors": {
          "value": 1,
          "filterable_value": "1.0"
      },
      "career_site_events.new_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.returning_visitors": {
          "value": 1,
          "filterable_value": "1.0"
      },
      "career_site_events.returning_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      }
  },
  {
      "career_site_events.prev_current": {
          "value": "Current"
      },
      "career_site_events.event_country": {
          "value": "United States"
      },
      "career_site_events.event_state": {
          "value": "Michigan"
      },
      "career_site_events.hc_key": {
          "value": "us-mi",
          "filterable_value": "\"us-mi\""
      },
      "traffic_and_reach.unique_visitors": {
          "value": 2,
          "filterable_value": "2.0"
      },
      "career_site_events.unique_visitors_diff": {
          "value": 1,
          "rendered": "100.00%",
          "filterable_value": "1.0"
      },
      "traffic_and_reach.total_visitors": {
          "value": 3,
          "filterable_value": "3.0"
      },
      "career_site_events.total_visitors_diff": {
          "value": 0.5,
          "rendered": "50.00%"
      },
      "traffic_and_reach.new_visitors": {
          "value": 2,
          "filterable_value": "2.0"
      },
      "career_site_events.new_visitors_diff": {
          "value": 1,
          "rendered": "100.00%",
          "filterable_value": "1.0"
      },
      "traffic_and_reach.returning_visitors": {
          "value": 1,
          "filterable_value": "1.0"
      },
      "career_site_events.returning_visitors_diff": {
          "value": 0,
          "rendered": "0.00%",
          "filterable_value": "0.0"
      }
  },
  {
      "career_site_events.prev_current": {
          "value": "Current"
      },
      "career_site_events.event_country": {
          "value": "United States"
      },
      "career_site_events.event_state": {
          "value": "Massachusetts"
      },
      "career_site_events.hc_key": {
          "value": "us-ma",
          "filterable_value": "\"us-ma\""
      },
      "traffic_and_reach.unique_visitors": {
          "value": 3,
          "filterable_value": "3.0"
      },
      "career_site_events.unique_visitors_diff": {
          "value": 2,
          "rendered": "200.00%",
          "filterable_value": "2.0"
      },
      "traffic_and_reach.total_visitors": {
          "value": 5,
          "filterable_value": "5.0"
      },
      "career_site_events.total_visitors_diff": {
          "value": 1.5,
          "rendered": "150.00%"
      },
      "traffic_and_reach.new_visitors": {
          "value": 3,
          "filterable_value": "3.0"
      },
      "career_site_events.new_visitors_diff": {
          "value": 2,
          "rendered": "200.00%",
          "filterable_value": "2.0"
      },
      "traffic_and_reach.returning_visitors": {
          "value": 2,
          "filterable_value": "2.0"
      },
      "career_site_events.returning_visitors_diff": {
          "value": 1,
          "rendered": "100.00%",
          "filterable_value": "1.0"
      }
  },
  {
      "career_site_events.prev_current": {
          "value": "Current"
      },
      "career_site_events.event_country": {
          "value": "India"
      },
      "career_site_events.event_state": {
          "value": "Punjab"
      },
      "career_site_events.hc_key": {
          "value": "in-pb",
          "filterable_value": "\"in-pb\""
      },
      "traffic_and_reach.unique_visitors": {
          "value": 2,
          "filterable_value": "2.0"
      },
      "career_site_events.unique_visitors_diff": {
          "value": -0.3333333333333333,
          "rendered": "-33.33%"
      },
      "traffic_and_reach.total_visitors": {
          "value": 6,
          "filterable_value": "6.0"
      },
      "career_site_events.total_visitors_diff": {
          "value": 0.5,
          "rendered": "50.00%"
      },
      "traffic_and_reach.new_visitors": {
          "value": 2,
          "filterable_value": "2.0"
      },
      "career_site_events.new_visitors_diff": {
          "value": 0,
          "rendered": "0.00%",
          "filterable_value": "0.0"
      },
      "traffic_and_reach.returning_visitors": {
          "value": 4,
          "filterable_value": "4.0"
      },
      "career_site_events.returning_visitors_diff": {
          "value": 3,
          "rendered": "300.00%",
          "filterable_value": "3.0"
      }
  },
  {
      "career_site_events.prev_current": {
          "value": "Current"
      },
      "career_site_events.event_country": {
          "value": "United Arab Emirates"
      },
      "career_site_events.event_state": {
          "value": "Sharjah"
      },
      "career_site_events.hc_key": {
          "value": "ae-sh",
          "filterable_value": "\"ae-sh\""
      },
      "traffic_and_reach.unique_visitors": {
          "value": 2,
          "filterable_value": "2.0"
      },
      "career_site_events.unique_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.total_visitors": {
          "value": 3,
          "filterable_value": "3.0"
      },
      "career_site_events.total_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.new_visitors": {
          "value": 1,
          "filterable_value": "1.0"
      },
      "career_site_events.new_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.returning_visitors": {
          "value": 1,
          "filterable_value": "1.0"
      },
      "career_site_events.returning_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      }
  },
  {
      "career_site_events.prev_current": {
          "value": "Current"
      },
      "career_site_events.event_country": {
          "value": "United Kingdom"
      },
      "career_site_events.event_state": {
          "value": "Scotland"
      },
      "career_site_events.hc_key": {
          "value": "gb-sct",
          "filterable_value": "\"gb-sct\""
      },
      "traffic_and_reach.unique_visitors": {
          "value": 1,
          "filterable_value": "1.0"
      },
      "career_site_events.unique_visitors_diff": {
          "value": 0,
          "rendered": "0.00%",
          "filterable_value": "0.0"
      },
      "traffic_and_reach.total_visitors": {
          "value": 2,
          "filterable_value": "2.0"
      },
      "career_site_events.total_visitors_diff": {
          "value": 0,
          "rendered": "0.00%",
          "filterable_value": "0.0"
      },
      "traffic_and_reach.new_visitors": {
          "value": 1,
          "filterable_value": "1.0"
      },
      "career_site_events.new_visitors_diff": {
          "value": 0,
          "rendered": "0.00%",
          "filterable_value": "0.0"
      },
      "traffic_and_reach.returning_visitors": {
          "value": 1,
          "filterable_value": "1.0"
      },
      "career_site_events.returning_visitors_diff": {
          "value": 0,
          "rendered": "0.00%",
          "filterable_value": "0.0"
      }
  },
  {
      "career_site_events.prev_current": {
          "value": "Current"
      },
      "career_site_events.event_country": {
          "value": "Philippines"
      },
      "career_site_events.event_state": {
          "value": "Metro Manila"
      },
      "career_site_events.hc_key": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.unique_visitors": {
          "value": 3,
          "filterable_value": "3.0"
      },
      "career_site_events.unique_visitors_diff": {
          "value": 2,
          "rendered": "200.00%",
          "filterable_value": "2.0"
      },
      "traffic_and_reach.total_visitors": {
          "value": 7,
          "filterable_value": "7.0"
      },
      "career_site_events.total_visitors_diff": {
          "value": 6,
          "rendered": "600.00%",
          "filterable_value": "6.0"
      },
      "traffic_and_reach.new_visitors": {
          "value": 3,
          "filterable_value": "3.0"
      },
      "career_site_events.new_visitors_diff": {
          "value": 2,
          "rendered": "200.00%",
          "filterable_value": "2.0"
      },
      "traffic_and_reach.returning_visitors": {
          "value": 4,
          "filterable_value": "4.0"
      },
      "career_site_events.returning_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      }
  },
  {
      "career_site_events.prev_current": {
          "value": "Current"
      },
      "career_site_events.event_country": {
          "value": "Philippines"
      },
      "career_site_events.event_state": {
          "value": "Northern Mindanao"
      },
      "career_site_events.hc_key": {
          "value": "ph-mn",
          "filterable_value": "\"ph-mn\""
      },
      "traffic_and_reach.unique_visitors": {
          "value": 1,
          "filterable_value": "1.0"
      },
      "career_site_events.unique_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.total_visitors": {
          "value": 2,
          "filterable_value": "2.0"
      },
      "career_site_events.total_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.new_visitors": {
          "value": 1,
          "filterable_value": "1.0"
      },
      "career_site_events.new_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.returning_visitors": {
          "value": 1,
          "filterable_value": "1.0"
      },
      "career_site_events.returning_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      }
  },
  {
      "career_site_events.prev_current": {
          "value": "Current"
      },
      "career_site_events.event_country": {
          "value": "France"
      },
      "career_site_events.event_state": {
          "value": "Normandy"
      },
      "career_site_events.hc_key": {
          "value": "fr-nor",
          "filterable_value": "\"fr-nor\""
      },
      "traffic_and_reach.unique_visitors": {
          "value": 1,
          "filterable_value": "1.0"
      },
      "career_site_events.unique_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.total_visitors": {
          "value": 2,
          "filterable_value": "2.0"
      },
      "career_site_events.total_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.new_visitors": {
          "value": 1,
          "filterable_value": "1.0"
      },
      "career_site_events.new_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.returning_visitors": {
          "value": 1,
          "filterable_value": "1.0"
      },
      "career_site_events.returning_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      }
  },
  {
      "career_site_events.prev_current": {
          "value": "Current"
      },
      "career_site_events.event_country": {
          "value": "India"
      },
      "career_site_events.event_state": {
          "value": "Uttarakhand"
      },
      "career_site_events.hc_key": {
          "value": "in-ut",
          "filterable_value": "\"in-ut\""
      },
      "traffic_and_reach.unique_visitors": {
          "value": 1,
          "filterable_value": "1.0"
      },
      "career_site_events.unique_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.total_visitors": {
          "value": 3,
          "filterable_value": "3.0"
      },
      "career_site_events.total_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.new_visitors": {
          "value": 1,
          "filterable_value": "1.0"
      },
      "career_site_events.new_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.returning_visitors": {
          "value": 2,
          "filterable_value": "2.0"
      },
      "career_site_events.returning_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      }
  },
  {
      "career_site_events.prev_current": {
          "value": "Current"
      },
      "career_site_events.event_country": {
          "value": "Mexico"
      },
      "career_site_events.event_state": {
          "value": "Nuevo León"
      },
      "career_site_events.hc_key": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.unique_visitors": {
          "value": 5,
          "filterable_value": "5.0"
      },
      "career_site_events.unique_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.total_visitors": {
          "value": 9,
          "filterable_value": "9.0"
      },
      "career_site_events.total_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.new_visitors": {
          "value": 5,
          "filterable_value": "5.0"
      },
      "career_site_events.new_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.returning_visitors": {
          "value": 4,
          "filterable_value": "4.0"
      },
      "career_site_events.returning_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      }
  },
  {
      "career_site_events.prev_current": {
          "value": "Current"
      },
      "career_site_events.event_country": {
          "value": "India"
      },
      "career_site_events.event_state": {
          "value": "Kerala"
      },
      "career_site_events.hc_key": {
          "value": "in-kl",
          "filterable_value": "\"in-kl\""
      },
      "traffic_and_reach.unique_visitors": {
          "value": 1,
          "filterable_value": "1.0"
      },
      "career_site_events.unique_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.total_visitors": {
          "value": 2,
          "filterable_value": "2.0"
      },
      "career_site_events.total_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.new_visitors": {
          "value": 1,
          "filterable_value": "1.0"
      },
      "career_site_events.new_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.returning_visitors": {
          "value": 1,
          "filterable_value": "1.0"
      },
      "career_site_events.returning_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      }
  },
  {
      "career_site_events.prev_current": {
          "value": "Current"
      },
      "career_site_events.event_country": {
          "value": "Brazil"
      },
      "career_site_events.event_state": {
          "value": "Rio de Janeiro"
      },
      "career_site_events.hc_key": {
          "value": "br-rj",
          "filterable_value": "\"br-rj\""
      },
      "traffic_and_reach.unique_visitors": {
          "value": 1,
          "filterable_value": "1.0"
      },
      "career_site_events.unique_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.total_visitors": {
          "value": 2,
          "filterable_value": "2.0"
      },
      "career_site_events.total_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.new_visitors": {
          "value": 1,
          "filterable_value": "1.0"
      },
      "career_site_events.new_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      },
      "traffic_and_reach.returning_visitors": {
          "value": 1,
          "filterable_value": "1.0"
      },
      "career_site_events.returning_visitors_diff": {
          "value": null,
          "filterable_value": "NULL"
      }
  },
  {
      "career_site_events.prev_current": {
          "value": "Current"
      },
      "career_site_events.event_country": {
          "value": "Canada"
      },
      "career_site_events.event_state": {
          "value": "Newfoundland and Labrador"
      },
      "career_site_events.hc_key": {
          "value": "ca-nl",
          "filterable_value": "\"ca-nl\""
      },
      "traffic_and_reach.unique_visitors": {
          "value": 75,
          "filterable_value": "75.0"
      },
      "career_site_events.unique_visitors_diff": {
          "value": 0.5306122448979592,
          "rendered": "53.06%"
      },
      "traffic_and_reach.total_visitors": {
          "value": 142,
          "filterable_value": "142.0"
      },
      "career_site_events.total_visitors_diff": {
          "value": 0.6705882352941176,
          "rendered": "67.06%"
      },
      "traffic_and_reach.new_visitors": {
          "value": 64,
          "filterable_value": "64.0"
      },
      "career_site_events.new_visitors_diff": {
          "value": 0.6410256410256411,
          "rendered": "64.10%"
      },
      "traffic_and_reach.returning_visitors": {
          "value": 67,
          "filterable_value": "67.0"
      },
      "career_site_events.returning_visitors_diff": {
          "value": 0.8611111111111112,
          "rendered": "86.11%"
      }
  },
  {
      "career_site_events.prev_current": {
          "value": "Current"
      },
      "career_site_events.event_country": {
          "value": "Canada"
      },
      "career_site_events.event_state": {
          "value": "Prince Edward Island"
      },
      "career_site_events.hc_key": {
          "value": "ca-pe",
          "filterable_value": "\"ca-pe\""
      },
      "traffic_and_reach.unique_visitors": {
          "value": 45,
          "filterable_value": "45.0"
      },
      "career_site_events.unique_visitors_diff": {
          "value": 0.7307692307692307,
          "rendered": "73.08%"
      },
      "traffic_and_reach.total_visitors": {
          "value": 82,
          "filterable_value": "82.0"
      },
      "career_site_events.total_visitors_diff": {
          "value": 0.6078431372549019,
          "rendered": "60.78%"
      },
      "traffic_and_reach.new_visitors": {
          "value": 39,
          "filterable_value": "39.0"
      },
      "career_site_events.new_visitors_diff": {
          "value": 1.6,
          "rendered": "160.00%"
      },
      "traffic_and_reach.returning_visitors": {
          "value": 37,
          "filterable_value": "37.0"
      },
      "career_site_events.returning_visitors_diff": {
          "value": 0.48,
          "rendered": "48.00%"
      }
  },
  {
      "career_site_events.prev_current": {
          "value": "Current"
      },
      "career_site_events.event_country": {
          "value": "United States"
      },
      "career_site_events.event_state": {
          "value": "Maryland"
      },
      "career_site_events.hc_key": {
          "value": "us-md",
          "filterable_value": "\"us-md\""
      },
      "traffic_and_reach.unique_visitors": {
          "value": 1,
          "filterable_value": "1.0"
      },
      "career_site_events.unique_visitors_diff": {
          "value": -0.5,
          "rendered": "-50.00%"
      },
      "traffic_and_reach.total_visitors": {
          "value": 3,
          "filterable_value": "3.0"
      },
      "career_site_events.total_visitors_diff": {
          "value": 0,
          "rendered": "0.00%",
          "filterable_value": "0.0"
      },
      "traffic_and_reach.new_visitors": {
          "value": 1,
          "filterable_value": "1.0"
      },
      "career_site_events.new_visitors_diff": {
          "value": -0.5,
          "rendered": "-50.00%"
      },
      "traffic_and_reach.returning_visitors": {
          "value": 2,
          "filterable_value": "2.0"
      },
      "career_site_events.returning_visitors_diff": {
          "value": 1,
          "rendered": "100.00%",
          "filterable_value": "1.0"
      }
  }
]