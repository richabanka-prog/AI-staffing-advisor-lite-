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
      console.log("select")
      setSearchParams({
        ...Object.fromEntries([...searchParams]),
        [LOOKER_FILTER_KEYS.AGENCY_ID]: "",
        [LOOKER_FILTER_KEYS.CLIENT_ID]: "",
        [LOOKER_FILTER_KEYS.CAMPAIGN_ID]: "",
        [LOOKER_FILTER_KEYS.JOB_GROUP_ID]: "",
        [LOOKER_FILTER_KEYS.DATE]: "",
      });
      break

    case "edit":
      console.log("edit", option, payload)
      try {
        const { data } = await editFilter(payload);
        console.log({ data })
      } catch (error) {
        const { message } = error;
        console.error("Error when editing view", message)
      }
      break
    case "delete":
      console.log("delete")
      try {
        const { data } = await deleteFilter(payload);
        console.log({ data })
      } catch (error) {
        const { message } = error;
        console.error("Error when deleting view", message)
      }
      break

    default:
      console.log("default")
      break
  }
}