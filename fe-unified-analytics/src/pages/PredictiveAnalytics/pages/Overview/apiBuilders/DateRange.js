import { LOOKER_FILTER_KEYS } from "../../../../../constants/AppConstants";

const WIDGET_IDENTIFIER = "predictive_analytics_date_range";

export const buildQueryKey = ({ filters, suffix = "" }) => {
  const filterMap = {
    [LOOKER_FILTER_KEYS.ACCOUNT_ID]: filters?.[LOOKER_FILTER_KEYS.ACCOUNT_ID],
    [LOOKER_FILTER_KEYS.SUB_ACCOUNT_ID]: filters?.[LOOKER_FILTER_KEYS.SUB_ACCOUNT_ID],
    [LOOKER_FILTER_KEYS.CLIENT_ID]: filters?.[LOOKER_FILTER_KEYS.CLIENT_ID],
    [LOOKER_FILTER_KEYS.AGENCY_ID]: filters?.[LOOKER_FILTER_KEYS.AGENCY_ID],
  };

  return [WIDGET_IDENTIFIER, filterMap, suffix];
};

export const buildPayload = ({ filters }) => {
  if (!filters?.[LOOKER_FILTER_KEYS.CLIENT_ID]) return null;
  
  return {
    filters: {
      [LOOKER_FILTER_KEYS.ACCOUNT_ID]: filters?.[LOOKER_FILTER_KEYS.ACCOUNT_ID],
      [LOOKER_FILTER_KEYS.SUB_ACCOUNT_ID]: filters?.[LOOKER_FILTER_KEYS.SUB_ACCOUNT_ID],
      [LOOKER_FILTER_KEYS.CLIENT_ID]: filters?.[LOOKER_FILTER_KEYS.CLIENT_ID],
      [LOOKER_FILTER_KEYS.AGENCY_ID]: filters?.[LOOKER_FILTER_KEYS.AGENCY_ID],
    },
  };
};

export const DATE_RANGE_CONFIG_MAP = {
  buildPayload,
  buildQueryKey,
  identifierKey: WIDGET_IDENTIFIER,
  Component: null,
  config: {
    showTitle: false,
  },
};
