import { LOOKER_FILTER_KEYS } from "../../constants/AppConstants";
import { DEVICE_TYPES } from "../../constants/ReportsConstants";
import { fetchSuggestions } from '../../helpers/commonHelper';

const HIERARCHY_FIELDS = [
  "Campaign name",
  "Job group name"
]

export const parseSuggestions = (suggestions, field) => {
  return suggestions?.map(item => item[field])
}

export const getSuggestionsFromHierarchy = (hierarchy, filters, search, type = "campaign") => {
  const results = []
  const {
    [LOOKER_FILTER_KEYS.AGENCY_ID]: agencyId = "",
    [LOOKER_FILTER_KEYS.CLIENT_ID]: clientId = "",
  } = filters || {};
  for (const agency of hierarchy) {
    if (!!agencyId && agency.id !== agencyId) continue
    for (const client of agency.clients) {
      if (!!clientId && client.id !== clientId) continue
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

export async function getSuggestions({
  searchParams,
  filters,
  currentFilter,
  search,
  hierarchyData,
  publishers
}) {
  const params = Object.fromEntries([...searchParams]);
  let filterKey = ""
  if (HIERARCHY_FIELDS.includes(currentFilter.name)) {
    const sugs = getSuggestionsFromHierarchy(hierarchyData, params, search, currentFilter.name.toLocaleLowerCase())
    return sugs.map(item => item.name)
  } else if (currentFilter.name.toLocaleLowerCase() === "publisher name") {
    return publishers.filter(item => item.toLocaleLowerCase().includes(search.toLocaleLowerCase()))
  } else if (currentFilter.name === "Device Type") {
    return DEVICE_TYPES.filter(item => item.toLocaleLowerCase().includes(search.toLocaleLowerCase()))
  } else {
    filterKey = currentFilter?.mojoKey || currentFilter.name
    const payload = {
      clientId: params[LOOKER_FILTER_KEYS.CLIENT_ID],
      query: `${filterKey}:${search}`
    }
    const apiResponse = await fetchSuggestions(payload);
    return apiResponse?.data || []
  }
}

export const buildParams = (searchParams) => {
  const params = Object.fromEntries([...searchParams]);
  const payload = {
    ...(params[LOOKER_FILTER_KEYS.AGENCY_ID] && {
      agencyIds: params[LOOKER_FILTER_KEYS.AGENCY_ID],
    }),
    ...(params[LOOKER_FILTER_KEYS.CLIENT_ID] && {
      clientIds: params[LOOKER_FILTER_KEYS.CLIENT_ID],
    }),
  }
  return payload
}