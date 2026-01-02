import { LOOKER_FILTER_KEYS } from "../../constants/AppConstants";

export const buildCategoriesPayload = ({ filters }) => {
  if (!Object.entries(filters || {})?.length) return null;
  let accountId, subAccountId, clientId, agencyId;

  accountId = filters?.[LOOKER_FILTER_KEYS.ACCOUNT_ID] || "";
  subAccountId = filters?.[LOOKER_FILTER_KEYS.SUB_ACCOUNT_ID] || "";
  agencyId = filters?.[LOOKER_FILTER_KEYS.AGENCY_ID] || ""
  clientId = filters?.[LOOKER_FILTER_KEYS.CLIENT_ID] || "";

  if (!accountId || !subAccountId) return null;

  const payload = {
    filters: {
      [LOOKER_FILTER_KEYS.ACCOUNT_ID]: accountId,
      [LOOKER_FILTER_KEYS.SUB_ACCOUNT_ID]: subAccountId,
      ...(agencyId && { [LOOKER_FILTER_KEYS.AGENCY_ID]: agencyId }),
      ...(clientId && { [LOOKER_FILTER_KEYS.CLIENT_ID]: clientId })
    }
  };
  return payload;
};

export const buildMILocationsPayload = ({ categoryId }) => {
  if (!categoryId) return null;

  const payload = {
    filters: {
      talentProfileId: categoryId
    }
  };
  return payload;
};

export const buildCompetitorsLocationsPayload = ({ filters }) => {
  if (!filters?.[LOOKER_FILTER_KEYS.CLIENT_ID] || !filters?.[LOOKER_FILTER_KEYS.AGENCY_ID]) return null;

  const payload = {
    filters: {
      [LOOKER_FILTER_KEYS.AGENCY_ID]: filters[LOOKER_FILTER_KEYS.AGENCY_ID] || "",
      [LOOKER_FILTER_KEYS.CLIENT_ID]: filters[LOOKER_FILTER_KEYS.CLIENT_ID] || ""
    },
  };
  return payload;
};

export const buildCompetitorsPayload = ({ filters }) => {
  if (!filters?.[LOOKER_FILTER_KEYS.CLIENT_ID] || !filters?.[LOOKER_FILTER_KEYS.AGENCY_ID]) return null;

  const payload = {
    filters: {
      [LOOKER_FILTER_KEYS.AGENCY_ID]: filters[LOOKER_FILTER_KEYS.AGENCY_ID] || "",
      [LOOKER_FILTER_KEYS.CLIENT_ID]: filters[LOOKER_FILTER_KEYS.CLIENT_ID] || ""
    },
  };
  return payload;
}

export const buildLastUpdatedAtPayload = ({ filters }) => {
  if (!filters?.[LOOKER_FILTER_KEYS.CLIENT_ID] || !filters?.[LOOKER_FILTER_KEYS.AGENCY_ID]) return null;

  const payload = {
    filters: {
      [LOOKER_FILTER_KEYS.AGENCY_ID]: filters[LOOKER_FILTER_KEYS.AGENCY_ID] || "",
      [LOOKER_FILTER_KEYS.CLIENT_ID]: filters[LOOKER_FILTER_KEYS.CLIENT_ID] || ""
    },
  };
  return payload;
}