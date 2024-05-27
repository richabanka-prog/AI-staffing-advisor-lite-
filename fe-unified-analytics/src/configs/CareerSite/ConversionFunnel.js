export const CONVERSION_FUNNEL_CONFIG = {
  "showTitle": true,
  "title": "Conversion funnel",
  "viewMore": false,
  "dataConfig": {
    "titleTargetKey": "conversion_funnel.metric",
    "titleValueKey": "value",
    "statTargetKey": "conversion_funnel.value",
    "statValueKey": "value",
    "dropTargetKey": "conversion_funnel.drop_from_prev_state",
    "dropValueKey": "rendered"
  },
  "viewMoreDisabled": false
}

export const CONVERSION_FUNNEL_DATA = [
  {
    "conversion_funnel.sortBy": {
      "value": 0
    },
    "conversion_funnel.metric": {
      "value": "CS Visit"
    },
    "conversion_funnel.value": {
      "value": 1965060241,
      "rendered": "1,965,060,241",
      "filterable_value": "1965060241.0"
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
      "value": 1300790176,
      "rendered": "1,300,790,176",
      "filterable_value": "1300790176.0"
    },
    "conversion_funnel.conversion_from_previous_state": {
      "value": 0.6619594396444766,
      "rendered": "66.20%"
    },
    "conversion_funnel.drop_from_prev_state": {
      "value": "33.8%",
      "filterable_value": "\"33.8%\""
    }
  },
  {
    "conversion_funnel.sortBy": {
      "value": 2
    },
    "conversion_funnel.metric": {
      "value": "Apply started"
    },
    "conversion_funnel.value": {
      "value": 56829778,
      "rendered": "56,829,778",
      "filterable_value": "56829778.0"
    },
    "conversion_funnel.conversion_from_previous_state": {
      "value": 0.0436886586695747,
      "rendered": "4.37%"
    },
    "conversion_funnel.drop_from_prev_state": {
      "value": "95.63%",
      "filterable_value": "\"95.63%\""
    }
  },
  {
    "conversion_funnel.sortBy": {
      "value": 3
    },
    "conversion_funnel.metric": {
      "value": "Apply Finish"
    },
    "conversion_funnel.value": {
      "value": 44329,
      "rendered": "44,329",
      "filterable_value": "44329.0"
    },
    "conversion_funnel.conversion_from_previous_state": {
      "value": 0.00078003120124805,
      "rendered": "0.08%"
    },
    "conversion_funnel.drop_from_prev_state": {
      "value": "99.92%",
      "filterable_value": "\"99.92%\""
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
      "value": 44329,
      "rendered": "44,329",
      "filterable_value": "44329.0"
    },
    "conversion_funnel.conversion_from_previous_state": {
      "value": 1,
      "rendered": "100.00%",
      "filterable_value": "1.0"
    },
    "conversion_funnel.drop_from_prev_state": {
      "value": "No Drop"
    }
  }
]