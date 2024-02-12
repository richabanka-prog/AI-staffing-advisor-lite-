import { LOOKER_FILTER_KEYS } from "../../../constants/AppConstants";
import { getModel } from "../../../utils/helpers";

export const buildPayload = (filters, row, config) => {
  if (!Object.entries(filters || {})?.length || !config) return null

  const filterMap = config.FILTER_MAP

  const payload = {
    "model": getModel(),
    "view": config.VIEW,
    "pivots": null,
    "filters": {
      [filterMap.AGENCY_ID]: filters?.[LOOKER_FILTER_KEYS.AGENCY_ID] || "",
      [filterMap.CLIENT_ID]: filters?.[LOOKER_FILTER_KEYS.CLIENT_ID] || "",
      ...config.getAdditionalFilters(row)

    },
    "fill_fields": null,
    // "limit": "100",
    "sorts": config.SORTS,
    "column_limit": "100",
    "total": false,
    "row_total": null,
    "subtotals": null,
    "fields": config.FIELDS,
    "cache": true
  }
  return payload
}

export const parseFilters = (filters, fields) => {
  if (!Object.keys(filters || {})?.length) return null
  if (!filters.isExpanded) return null

  let agencyId, clientId

  agencyId = filters?.[LOOKER_FILTER_KEYS.AGENCY_ID] || "";
  clientId = filters?.[LOOKER_FILTER_KEYS.CLIENT_ID] || "";

  const payload = {
    [LOOKER_FILTER_KEYS.AGENCY_ID]: agencyId,
    [LOOKER_FILTER_KEYS.CLIENT_ID]: clientId,
    ...fields,
  }
  return payload
};
