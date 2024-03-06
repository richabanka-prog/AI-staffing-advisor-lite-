import { LOOKER_FILTER_KEYS } from "../../constants/AppConstants";

export const filterApiUtil = async ({
  option,
  searchParams,
  setSearchParams,
  payload,
  editFilter,
  deleteFilter
}) => {
  switch (option) {
    case "select":
      const filters = payload?.value.split("&").reduce((acc, item) => {
        const [key, value] = item.split("=")
        return {
          ...acc,
          [key]: value
        }
      }, {})
      setSearchParams({
        ...Object.fromEntries([...searchParams]),
        [LOOKER_FILTER_KEYS.AGENCY_ID]: filters?.[LOOKER_FILTER_KEYS.AGENCY_ID] || "",
        [LOOKER_FILTER_KEYS.CLIENT_ID]: filters?.[LOOKER_FILTER_KEYS.CLIENT_ID] || "",
        [LOOKER_FILTER_KEYS.CAMPAIGN_ID]: filters?.[LOOKER_FILTER_KEYS.CAMPAIGN_ID] || "",
        [LOOKER_FILTER_KEYS.JOB_GROUP_ID]: filters?.[LOOKER_FILTER_KEYS.JOB_GROUP_ID] || "",
      });
      break

    case "edit":
      try {
        const { data } = await editFilter({
          filterId: payload.filterId,
          payload,
          params: {
            [LOOKER_FILTER_KEYS.DASHBOARD_ID]: payload?.[LOOKER_FILTER_KEYS.DASHBOARD_ID]
          }
        });
      } catch (error) {
        const { message } = error;
        console.error("Error when editing view", message)
      }
      break
    case "delete":
      try {
        const { data } = await deleteFilter({
          filterId: payload.filterId,
          params: {
            [LOOKER_FILTER_KEYS.DASHBOARD_ID]: payload?.[LOOKER_FILTER_KEYS.DASHBOARD_ID]
          }
        });
      } catch (error) {
        const { message } = error;
        console.error("Error when deleting view", message)
      }
      break

    default:
      break
  }
}