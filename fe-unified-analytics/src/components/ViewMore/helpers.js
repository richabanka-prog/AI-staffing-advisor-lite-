import { DATE_OPTIONS, LOOKER_FILTER_KEYS } from "../../constants/AppConstants";

export const getLookerFilteWithoutDashboardId = (lookerFilter) => {
  if (!lookerFilter) return {};
  const lookerFilterCopy = { ...lookerFilter };
  delete lookerFilterCopy[LOOKER_FILTER_KEYS.DASHBOARD_ID];
  return lookerFilterCopy;
};

export const LOOKER_KEYS_CONV = {
  "agencyId": "agency_id",
  "clientId": "client_id",
  "campaignId": "campaign_id",
  "jobgroupId": "job_group_id",
  "Date": "event_publisher_date"
}

export const getLookFilters = (filters) => {
  const finalFilters = {}
  for (let [key, value] of Object.entries(filters)) {
    if (!!LOOKER_KEYS_CONV[key]) {
      finalFilters[`filter_data.${LOOKER_KEYS_CONV[key]}`] = value
    }
  }
  if (!filters['Date']) {
    const thisMonth = DATE_OPTIONS.find(item => item.key === 'this month');
    finalFilters[`filter_data.event_publisher_date`] = thisMonth.getDateFilterString();
  }
  return finalFilters
}
