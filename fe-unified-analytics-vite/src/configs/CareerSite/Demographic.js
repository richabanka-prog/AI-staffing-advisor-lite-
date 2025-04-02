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
	"lookerFilters": [
		{
			"key": "defaultCountry",
			"filterTargetKey": "career_site_events.default_country",
			"filterValueKey": "value"
		}
	],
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
			"value": 3,
			"filterable_value": "3.0"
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
			"value": "Virginia"
		},
		"career_site_events.hc_key": {
			"value": "us-va",
			"filterable_value": "\"us-va\""
		},
		"traffic_and_reach.unique_visitors": {
			"value": 7,
			"filterable_value": "7.0"
		},
		"career_site_events.unique_visitors_diff": {
			"value": null,
			"filterable_value": "NULL"
		},
		"traffic_and_reach.total_visitors": {
			"value": 36,
			"filterable_value": "36.0"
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
			"value": 29,
			"filterable_value": "29.0"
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
			"value": 2,
			"filterable_value": "2.0"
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
			"value": "Karnataka"
		},
		"career_site_events.hc_key": {
			"value": "in-ka",
			"filterable_value": "\"in-ka\""
		},
		"traffic_and_reach.unique_visitors": {
			"value": 9,
			"filterable_value": "9.0"
		},
		"career_site_events.unique_visitors_diff": {
			"value": null,
			"filterable_value": "NULL"
		},
		"traffic_and_reach.total_visitors": {
			"value": 18,
			"filterable_value": "18.0"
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
			"value": 9,
			"filterable_value": "9.0"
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
			"value": 2,
			"filterable_value": "2.0"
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
			"value": 0,
			"filterable_value": "0.0"
		},
		"career_site_events.new_visitors_diff": {
			"value": null,
			"filterable_value": "NULL"
		},
		"traffic_and_reach.returning_visitors": {
			"value": 9,
			"filterable_value": "9.0"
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
			"value": 12,
			"filterable_value": "12.0"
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
			"value": 10,
			"filterable_value": "10.0"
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
			"value": 0,
			"filterable_value": "0.0"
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
			"value": 0,
			"filterable_value": "0.0"
		},
		"career_site_events.new_visitors_diff": {
			"value": null,
			"filterable_value": "NULL"
		},
		"traffic_and_reach.returning_visitors": {
			"value": 8,
			"filterable_value": "8.0"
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
			"value": 1,
			"filterable_value": "1.0"
		},
		"career_site_events.unique_visitors_diff": {
			"value": null,
			"filterable_value": "NULL"
		},
		"traffic_and_reach.total_visitors": {
			"value": 12,
			"filterable_value": "12.0"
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
			"value": 7,
			"filterable_value": "7.0"
		},
		"career_site_events.unique_visitors_diff": {
			"value": null,
			"filterable_value": "NULL"
		},
		"traffic_and_reach.total_visitors": {
			"value": 23,
			"filterable_value": "23.0"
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
			"value": 16,
			"filterable_value": "16.0"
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
			"value": 5,
			"filterable_value": "5.0"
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
			"value": "Oregon"
		},
		"career_site_events.hc_key": {
			"value": "us-or",
			"filterable_value": "\"us-or\""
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
			"value": 11,
			"filterable_value": "11.0"
		},
		"career_site_events.total_visitors_diff": {
			"value": null,
			"filterable_value": "NULL"
		},
		"traffic_and_reach.new_visitors": {
			"value": 11,
			"filterable_value": "11.0"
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
			"value": "India"
		},
		"career_site_events.event_state": {
			"value": "Bihar"
		},
		"career_site_events.hc_key": {
			"value": "in-br",
			"filterable_value": "\"in-br\""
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
			"value": 6,
			"filterable_value": "6.0"
		},
		"career_site_events.unique_visitors_diff": {
			"value": -0.14285714285714285,
			"rendered": "-14.29%"
		},
		"traffic_and_reach.total_visitors": {
			"value": 18,
			"filterable_value": "18.0"
		},
		"career_site_events.total_visitors_diff": {
			"value": -0.21739130434782608,
			"rendered": "-21.74%"
		},
		"traffic_and_reach.new_visitors": {
			"value": 3,
			"filterable_value": "3.0"
		},
		"career_site_events.new_visitors_diff": {
			"value": 0,
			"rendered": "0.00%",
			"filterable_value": "0.0"
		},
		"traffic_and_reach.returning_visitors": {
			"value": 12,
			"filterable_value": "12.0"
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
			"value": "Colombia"
		},
		"career_site_events.event_state": {
			"value": "Antioquia"
		},
		"career_site_events.hc_key": {
			"value": "co-an",
			"filterable_value": "\"co-an\""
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
			"value": "Mexico"
		},
		"career_site_events.event_state": {
			"value": "México"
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
			"value": 5,
			"filterable_value": "5.0"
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
			"value": 9,
			"filterable_value": "9.0"
		},
		"career_site_events.unique_visitors_diff": {
			"value": 3.5,
			"rendered": "350.00%"
		},
		"traffic_and_reach.total_visitors": {
			"value": 26,
			"filterable_value": "26.0"
		},
		"career_site_events.total_visitors_diff": {
			"value": 1.3636363636363635,
			"rendered": "136.36%"
		},
		"traffic_and_reach.new_visitors": {
			"value": 7,
			"filterable_value": "7.0"
		},
		"career_site_events.new_visitors_diff": {
			"value": null,
			"filterable_value": "NULL"
		},
		"traffic_and_reach.returning_visitors": {
			"value": 17,
			"filterable_value": "17.0"
		},
		"career_site_events.returning_visitors_diff": {
			"value": 0.8888888888888888,
			"rendered": "88.89%"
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
			"value": 0,
			"filterable_value": "0.0"
		},
		"career_site_events.unique_visitors_diff": {
			"value": -1,
			"rendered": "-100.00%",
			"filterable_value": "-1.0"
		},
		"traffic_and_reach.total_visitors": {
			"value": 1,
			"filterable_value": "1.0"
		},
		"career_site_events.total_visitors_diff": {
			"value": -0.875,
			"rendered": "-87.50%"
		},
		"traffic_and_reach.new_visitors": {
			"value": 0,
			"filterable_value": "0.0"
		},
		"career_site_events.new_visitors_diff": {
			"value": -1,
			"rendered": "-100.00%",
			"filterable_value": "-1.0"
		},
		"traffic_and_reach.returning_visitors": {
			"value": 1,
			"filterable_value": "1.0"
		},
		"career_site_events.returning_visitors_diff": {
			"value": -0.8,
			"rendered": "-80.00%"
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
			"value": -0.25,
			"rendered": "-25.00%"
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
			"value": -0.5,
			"rendered": "-50.00%"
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
			"value": "Mexico City"
		},
		"career_site_events.hc_key": {
			"value": "mx-df",
			"filterable_value": "\"mx-df\""
		},
		"traffic_and_reach.unique_visitors": {
			"value": 13,
			"filterable_value": "13.0"
		},
		"career_site_events.unique_visitors_diff": {
			"value": null,
			"filterable_value": "NULL"
		},
		"traffic_and_reach.total_visitors": {
			"value": 15,
			"filterable_value": "15.0"
		},
		"career_site_events.total_visitors_diff": {
			"value": null,
			"filterable_value": "NULL"
		},
		"traffic_and_reach.new_visitors": {
			"value": 13,
			"filterable_value": "13.0"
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
			"value": "Virginia"
		},
		"career_site_events.hc_key": {
			"value": "us-va",
			"filterable_value": "\"us-va\""
		},
		"traffic_and_reach.unique_visitors": {
			"value": 7,
			"filterable_value": "7.0"
		},
		"career_site_events.unique_visitors_diff": {
			"value": 0,
			"rendered": "0.00%",
			"filterable_value": "0.0"
		},
		"traffic_and_reach.total_visitors": {
			"value": 15,
			"filterable_value": "15.0"
		},
		"career_site_events.total_visitors_diff": {
			"value": -0.5833333333333334,
			"rendered": "-58.33%"
		},
		"traffic_and_reach.new_visitors": {
			"value": 4,
			"filterable_value": "4.0"
		},
		"career_site_events.new_visitors_diff": {
			"value": -0.3333333333333333,
			"rendered": "-33.33%"
		},
		"traffic_and_reach.returning_visitors": {
			"value": 8,
			"filterable_value": "8.0"
		},
		"career_site_events.returning_visitors_diff": {
			"value": -0.7241379310344828,
			"rendered": "-72.41%"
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
			"value": 13,
			"filterable_value": "13.0"
		},
		"career_site_events.unique_visitors_diff": {
			"value": 0.18181818181818182,
			"rendered": "18.18%"
		},
		"traffic_and_reach.total_visitors": {
			"value": 13,
			"filterable_value": "13.0"
		},
		"career_site_events.total_visitors_diff": {
			"value": 0.18181818181818182,
			"rendered": "18.18%"
		},
		"traffic_and_reach.new_visitors": {
			"value": 13,
			"filterable_value": "13.0"
		},
		"career_site_events.new_visitors_diff": {
			"value": 0.18181818181818182,
			"rendered": "18.18%"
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
			"value": 3,
			"filterable_value": "3.0"
		},
		"career_site_events.unique_visitors_diff": {
			"value": -0.6666666666666666,
			"rendered": "-66.67%"
		},
		"traffic_and_reach.total_visitors": {
			"value": 3,
			"filterable_value": "3.0"
		},
		"career_site_events.total_visitors_diff": {
			"value": -0.8333333333333334,
			"rendered": "-83.33%"
		},
		"traffic_and_reach.new_visitors": {
			"value": 0,
			"filterable_value": "0.0"
		},
		"career_site_events.new_visitors_diff": {
			"value": -1,
			"rendered": "-100.00%",
			"filterable_value": "-1.0"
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
			"value": 1,
			"filterable_value": "1.0"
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
			"value": -0.5833333333333334,
			"rendered": "-58.33%"
		},
		"traffic_and_reach.new_visitors": {
			"value": 0,
			"filterable_value": "0.0"
		},
		"career_site_events.new_visitors_diff": {
			"value": -1,
			"rendered": "-100.00%",
			"filterable_value": "-1.0"
		},
		"traffic_and_reach.returning_visitors": {
			"value": 4,
			"filterable_value": "4.0"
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
			"value": 0,
			"filterable_value": "0.0"
		},
		"career_site_events.unique_visitors_diff": {
			"value": -1,
			"rendered": "-100.00%",
			"filterable_value": "-1.0"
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
			"value": 0,
			"filterable_value": "0.0"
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
			"value": 4,
			"filterable_value": "4.0"
		},
		"career_site_events.unique_visitors_diff": {
			"value": 1,
			"rendered": "100.00%",
			"filterable_value": "1.0"
		},
		"traffic_and_reach.total_visitors": {
			"value": 4,
			"filterable_value": "4.0"
		},
		"career_site_events.total_visitors_diff": {
			"value": -0.42857142857142855,
			"rendered": "-42.86%"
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
			"value": -0.9166666666666666,
			"rendered": "-91.67%"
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
			"value": "Current"
		},
		"career_site_events.event_country": {
			"value": "India"
		},
		"career_site_events.event_state": {
			"value": "West Bengal"
		},
		"career_site_events.hc_key": {
			"value": "in-wb",
			"filterable_value": "\"in-wb\""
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
	}
]