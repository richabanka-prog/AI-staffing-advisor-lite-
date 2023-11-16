import { UNIFIED_ANALYTICS_ORIGIN, LOOKER_FILTER_KEYS } from "../../constants/AppConstants";
import {
  UNIFIED_ANALYTICS_REPORT_MODEL,
} from "../../constants/ReportsConstants"

const getModel = () => {
  const model =
    UNIFIED_ANALYTICS_REPORT_MODEL[window.location.origin] ||
    UNIFIED_ANALYTICS_REPORT_MODEL[UNIFIED_ANALYTICS_ORIGIN.STAGING];
  return model;
}

export const buildPayload = ({
  filters, view, parserMap, field, filterKey, term
}) => {
  if (!filters) return filters

  const payload = {
    "model": getModel(),
    "view": view,
    "pivots": null,
    "filters": {
      [parserMap.AGENCY_ID]: filters?.[LOOKER_FILTER_KEYS.AGENCY_ID] || "",
      [parserMap.CLIENT_ID]: filters?.[LOOKER_FILTER_KEYS.CLIENT_ID] || "",
      [parserMap.CAMPAIGN_ID]: filters?.[LOOKER_FILTER_KEYS.CAMPAIGN_ID] || "",
      [parserMap.JOB_GROUP_ID]: filters?.[LOOKER_FILTER_KEYS.JOB_GROUP_ID] || "",
      [parserMap.DATE]: filters?.[LOOKER_FILTER_KEYS.DATE] || "this month",
      [filterKey]: `%${term}%`
    },
    "fill_fields": null,
    "limit": "25",
    "sorts": null,
    "column_limit": "100",
    "total": false,
    "row_total": null,
    "subtotals": null,
    "fields": [field],
    "cache": true
  }
  return payload
}

export const parseSuggestions = (suggestions, field) => {
  return suggestions?.map(item => item[field])
}

export const getSuggestionsFromHierarchy = (hierarchy, search, type = "campaign") => {
  const results = []
  for (const agency of hierarchy) {
    for (const client of agency.clients) {
      for (const campaign of client.campaigns) {
        if (type.startsWith("campaign")) {
          if (campaign.name.toLocaleLowerCase().includes(search.toLocaleLowerCase())) {
            results.push(campaign)
          }
        }
        if (type.startsWith("job")) {
          for (const jobGroup of campaign.jobGroups) {
            if (jobGroup.name.toLocaleLowerCase().includes(search.toLocaleLowerCase())) {
              results.push(jobGroup)
            }
          }
        }
      }
    }
  }
  return results
}