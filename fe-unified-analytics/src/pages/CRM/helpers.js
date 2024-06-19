import { LOOKER_FILTER_KEYS } from "../../constants/AppConstants";

export const parsePayloadFilters = (params) => {
  const payload = {
    [LOOKER_FILTER_KEYS.DATE]: params[LOOKER_FILTER_KEYS.DATE],
  };
  return payload;
};
