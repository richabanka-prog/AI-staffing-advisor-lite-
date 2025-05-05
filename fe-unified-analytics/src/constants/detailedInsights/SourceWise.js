export const FILTER_CONFIG = {
  title: "",
  inputType: "radio",
  metricTargetKey: "filter_data.attributes",
  metricValueKey: "value",
  filterTargetKey: "filter_data.keys",
  filterValueKey: "value",
  groupSeparator: true,
  groupedFilters: true,
  filtersToUpdate: [
    {
      name: "source",
    },
    {
      name: "compareBy",
    },
    {
      name: "metric",
    },
  ],
  defaultFilters: [
    {
      name: "Joveo",
    },
    {
      name: "Campaign",
    },
    {
      name: "Clicks",
    }
  ],
}

export const WIDGET_CONFIG = {
  "showTitle": false,
  "optionSelection": false,
  "plotRatio": false,
  "legends": false,
  "viewMore": false,
  "xAxisKey": "source_wise.dynamic_dimension",
  "xAxisKeyType": "string",
  "multiColor": false,
  "dataColumns": [
    {
      "dataTargetKey": "source_wise.dimension_1",
      "dataValueKey": "value"
    }
  ]
}

export const TABLE_CONFIG = {
  "pagination": false,
  "fillEmptyRows": true,
  "dynamicColumns": true,
  "dynamicRows": false,
  "columns": [
    {
      "title": "$$1",
      "dataTargetKey": "source_wise.dynamic_dimension",
      "dataValueKey": "value"
    },
    {
      "title": "$$2",
      "dataTargetKey": "source_wise.dimension_1",
      "dataValueKey": "value",
      "type": "number"
    }
  ],
  "lookerFilters": [
    {
      "name": "source_wise.compare_by_label"
    },
    {
      "name": "source_wise.parameter_1"
    }
  ],
  "units": [
    {
      "name": "spend",
      "type": "currency"
    },
    {
      "name": "cta",
      "type": "percentage"
    },
    {
      "name": "cpc",
      "type": "currency"
    },
    {
      "name": "cpa",
      "type": "currency"
    },
    {
      "name": "cph",
      "type": "currency"
    },
    {
      "name": "ath",
      "type": "percentage"
    }
  ]
}