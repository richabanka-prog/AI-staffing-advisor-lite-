export const SUPPLY_DEMAND_CONFIG = {
  "showTitle": false,
  "plotRatio": true,
  "dateMonthTargetKey": "supply_demand.month",
  "dateMonthValueKey": "value",
  "dateYearTargetKey": "supply_demand.year",
  "dateYearValueKey": "value",
  "supplyTargetKey": "supply_demand.supply_count",
  "supplyValueKey": "value",
  "supplyRenderedKey": "rendered",
  "demandTargetKey": "supply_demand.demand_count",
  "demandValueKey": "value",
  "demandRenderedKey": "rendered"
}

export const SUPPLY_DEMAND_DATA = [
  {
    "supply_demand.month": {
      "value": 1
    },
    "supply_demand.year": {
      "value": 2025,
      "rendered": "2025"
    },
    "supply_demand.supply_count": {
      "value": 55,
      "filterable_value": "55.0"
    },
    "supply_demand.demand_count": {
      "value": 142,
      "filterable_value": "142.0"
    },
    "supply_difference": {
      "rendered": "",
      "value": null
    },
    "demand_difference": {
      "rendered": "",
      "value": null
    }
  }
]
