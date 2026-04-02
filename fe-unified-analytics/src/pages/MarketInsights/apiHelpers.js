import { GLOBAL_FILTER_KEYS } from "../../constants/AppConstants";

export const buildCategoriesPayload = ({ filters }) => {
  if (!Object.entries(filters || {})?.length) return null;
  let accountId, subAccountId, clientId, agencyId;

  accountId = filters?.[GLOBAL_FILTER_KEYS.ACCOUNT_ID] || "";
  subAccountId = filters?.[GLOBAL_FILTER_KEYS.SUB_ACCOUNT_ID] || "";
  agencyId = filters?.[GLOBAL_FILTER_KEYS.AGENCY_ID] || "";
  clientId = filters?.[GLOBAL_FILTER_KEYS.CLIENT_ID] || "";

  if (!accountId) return null;

  const payload = {
    filters: {
      [GLOBAL_FILTER_KEYS.ACCOUNT_ID]: accountId,
      ...(subAccountId && { [GLOBAL_FILTER_KEYS.SUB_ACCOUNT_ID]: subAccountId }),
      ...(agencyId && { [GLOBAL_FILTER_KEYS.AGENCY_ID]: agencyId }),
      ...(clientId && { [GLOBAL_FILTER_KEYS.CLIENT_ID]: clientId }),
    },
  };
  return payload;
};

export const buildMILocationsPayload = ({ categoryId, filters }) => {
  if (!categoryId || !filters?.[GLOBAL_FILTER_KEYS.ACCOUNT_ID]) return null;

  const payload = {
    filters: {
      talentProfileId: categoryId,
      [GLOBAL_FILTER_KEYS.ACCOUNT_ID]: filters[GLOBAL_FILTER_KEYS.ACCOUNT_ID],
      ...(filters?.[GLOBAL_FILTER_KEYS.SUB_ACCOUNT_ID] && {
        [GLOBAL_FILTER_KEYS.SUB_ACCOUNT_ID]: filters[GLOBAL_FILTER_KEYS.SUB_ACCOUNT_ID],
      }),
      ...(filters?.[GLOBAL_FILTER_KEYS.AGENCY_ID] && {
        [GLOBAL_FILTER_KEYS.AGENCY_ID]: filters[GLOBAL_FILTER_KEYS.AGENCY_ID],
      }),
      ...(filters?.[GLOBAL_FILTER_KEYS.CLIENT_ID] && {
        [GLOBAL_FILTER_KEYS.CLIENT_ID]: filters[GLOBAL_FILTER_KEYS.CLIENT_ID],
      }),
    },
  };
  return payload;
};

export const buildCompetitorsLocationsPayload = ({ filters }) => {
  if (!filters?.[GLOBAL_FILTER_KEYS.CLIENT_ID] || !filters?.[GLOBAL_FILTER_KEYS.AGENCY_ID])
    return null;

  const payload = {
    filters: {
      [GLOBAL_FILTER_KEYS.ACCOUNT_ID]: filters[GLOBAL_FILTER_KEYS.ACCOUNT_ID],
      [GLOBAL_FILTER_KEYS.SUB_ACCOUNT_ID]: filters[GLOBAL_FILTER_KEYS.SUB_ACCOUNT_ID],
      [GLOBAL_FILTER_KEYS.AGENCY_ID]: filters[GLOBAL_FILTER_KEYS.AGENCY_ID] || "",
      [GLOBAL_FILTER_KEYS.CLIENT_ID]: filters[GLOBAL_FILTER_KEYS.CLIENT_ID] || "",
    },
  };
  return payload;
};

export const buildCompetitorsPayload = ({ filters }) => {
  if (!filters?.[GLOBAL_FILTER_KEYS.CLIENT_ID] || !filters?.[GLOBAL_FILTER_KEYS.AGENCY_ID])
    return null;

  const payload = {
    filters: {
      [GLOBAL_FILTER_KEYS.ACCOUNT_ID]: filters[GLOBAL_FILTER_KEYS.ACCOUNT_ID],
      [GLOBAL_FILTER_KEYS.SUB_ACCOUNT_ID]: filters[GLOBAL_FILTER_KEYS.SUB_ACCOUNT_ID],
      [GLOBAL_FILTER_KEYS.AGENCY_ID]: filters[GLOBAL_FILTER_KEYS.AGENCY_ID] || "",
      [GLOBAL_FILTER_KEYS.CLIENT_ID]: filters[GLOBAL_FILTER_KEYS.CLIENT_ID] || "",
    },
  };
  return payload;
};

export const buildLastUpdatedAtPayload = ({ filters }) => {
  if (!filters?.[GLOBAL_FILTER_KEYS.CLIENT_ID] || !filters?.[GLOBAL_FILTER_KEYS.AGENCY_ID])
    return null;

  const payload = {
    filters: {
      [GLOBAL_FILTER_KEYS.ACCOUNT_ID]: filters[GLOBAL_FILTER_KEYS.ACCOUNT_ID],
      [GLOBAL_FILTER_KEYS.SUB_ACCOUNT_ID]: filters[GLOBAL_FILTER_KEYS.SUB_ACCOUNT_ID],
      [GLOBAL_FILTER_KEYS.AGENCY_ID]: filters[GLOBAL_FILTER_KEYS.AGENCY_ID] || "",
      [GLOBAL_FILTER_KEYS.CLIENT_ID]: filters[GLOBAL_FILTER_KEYS.CLIENT_ID] || "",
    },
  };
  return payload;
};
