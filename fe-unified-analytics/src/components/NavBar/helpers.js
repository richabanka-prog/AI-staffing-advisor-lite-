import { DASHBOARD_MAP, LOOKER_FILTER_KEYS } from "../../constants/AppConstants";
import { REPORTS_TABS } from "../../constants/ReportsConstants";
import { getFiltersFromQueryString } from "../../utils/helpers";
import { alert } from "../common/Toast";

export const filterApiUtil = async ({
  option,
  searchParams,
  payload,
  editFilter,
  deleteFilter,
  dashboards,
  navigate,
  setSearchParams
}) => {
  switch (option) {
    case "select":
      const filters = getFiltersFromQueryString(payload?.value)
      const dashboardId = payload?.dashboardId
      const report = REPORTS_TABS.find(item => item.title === dashboardId)
      const pathname = !!report ? report.route : "/"
      const params = {
        ...Object.fromEntries([...searchParams]),
        [LOOKER_FILTER_KEYS.AGENCY_ID]: filters?.[LOOKER_FILTER_KEYS.AGENCY_ID] || "",
        [LOOKER_FILTER_KEYS.CLIENT_ID]: filters?.[LOOKER_FILTER_KEYS.CLIENT_ID] || "",
        [LOOKER_FILTER_KEYS.CAMPAIGN_ID]: filters?.[LOOKER_FILTER_KEYS.CAMPAIGN_ID] || "",
        [LOOKER_FILTER_KEYS.JOB_GROUP_ID]: filters?.[LOOKER_FILTER_KEYS.JOB_GROUP_ID] || "",
        ...(!!filters?.filterId && { [LOOKER_FILTER_KEYS.FILTER_ID]: filters?.filterId }),
        ...(!!filters?.[LOOKER_FILTER_KEYS.CURRENCY_RATE] && { [LOOKER_FILTER_KEYS.CURRENCY_RATE]: filters[LOOKER_FILTER_KEYS.CURRENCY_RATE] }),
        ...(!!filters?.[LOOKER_FILTER_KEYS.EXCHANGE_VISIBILITY] && { [LOOKER_FILTER_KEYS.EXCHANGE_VISIBILITY]: filters[LOOKER_FILTER_KEYS.EXCHANGE_VISIBILITY] })
      }
      navigate({
        pathname,
        search: new URLSearchParams(params).toString()
      });
      break

    case "edit":
      try {
        await editFilter({
          filterId: payload.filterId,
          payload: {
            ...payload,
            dashboardId: payload?.[LOOKER_FILTER_KEYS.DASHBOARD_ID] || dashboards?.[DASHBOARD_MAP.client]?.id
          }
        });
        alert("View updated successfully")
      } catch (error) {
        const { message } = error;
        console.error("Error when editing view", message)
        alert("Error in editing view", "error")
      }
      break
    case "delete":
      try {
        await deleteFilter({
          filterId: payload.filterId,
          params: {
            [LOOKER_FILTER_KEYS.DASHBOARD_ID]: payload?.[LOOKER_FILTER_KEYS.DASHBOARD_ID] || dashboards?.[DASHBOARD_MAP.client]?.id
          }
        });
        const params = Object.fromEntries([...searchParams])
        if (payload.filterId === params[LOOKER_FILTER_KEYS.FILTER_ID]) {
          delete params[LOOKER_FILTER_KEYS.FILTER_ID]
          setSearchParams(params)
        }
        alert("View deleted successfully")
      } catch (error) {
        const { message } = error;
        console.error("Error when deleting view", message)
        alert("Error in deleting view", "error")
      }
      break

    default:
  }
}