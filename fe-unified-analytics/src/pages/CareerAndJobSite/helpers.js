import { CAREER_SITE_IDENTIFIERS, COMMON_GLOBAL_FILTERS, LOOKER_FILTER_KEYS } from "../../constants/AppConstants"
import { getModel } from "../../utils/helpers"

export const getFiltersForDashboard = (filters) => {
  const csFilterKeys = [
    ...CAREER_SITE_IDENTIFIERS.globalFilters,
    ...COMMON_GLOBAL_FILTERS.filter(item => ![LOOKER_FILTER_KEYS.DASHBOARD_ID, LOOKER_FILTER_KEYS.FILTER_ID].includes(item))
  ]

  const csFilters = csFilterKeys.reduce((acc, key) => {
    if (!!filters?.[key]) {
      acc[key] = filters[key]
    }
    return acc
  }, {})

  return csFilters
}

export const buildPayload = (filters, field, models, identifiers) => {
  if (!models) return null
  const payload = {
    "model": getModel(models, CAREER_SITE_IDENTIFIERS.modelKey),
    "view": "career_site_events",
    "fields": [
      field
    ],
    "filters": {
      "career_site_events.event_month": filters["career_site_events.event_month"] || "this month",
      "career_site_events.account_id": filters["career_site_events.account_id"],
      "career_site_events.sub_account_id": filters["career_site_events.sub_account_id"],
      "career_site_events.website_id": filters["career_site_events.website_id"],
    },
    "sorts": [],
    "limit": "-1",
    "total": false,
    "cache": true
  }

  return payload
}
