import { LOOKER_FILTER_KEYS, PROGRAMMATIC_IDENTIFIERS } from "../../constants/AppConstants";
import { searchHierarchyData } from "../../utils/searchHelpers";

export const getAgencyId = ({ hierarchy, filters }) => {
  const result = searchHierarchyData(hierarchy, filters, PROGRAMMATIC_IDENTIFIERS);
  return result?.id?.[LOOKER_FILTER_KEYS.AGENCY_ID] || ""
}
