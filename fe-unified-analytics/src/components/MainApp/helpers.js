const PAGE_TYPE = {
  AGENCY_SUMMARY: "AGENCY_SUMMARY",
  CLIENT_SUMMARY: "CLIENT_SUMMARY",
  CAMPAIGN_SUMMARY: "CAMPAIGN_SUMMARY",
  JOB_GROUP_SUMMARY: "JOB_GROUP_SUMMARY",
};

export const getEntityCountPayload = (entityDataObj) => {
  const nonEmptyEntities = Object.keys(entityDataObj).filter(
    (entityKey) => entityDataObj[entityKey] !== ""
  );

  const entityPayload = {
    filters: nonEmptyEntities.map((entityKey) => ({
      operator: "IN",
      field: entityKey,
      values: entityDataObj[entityKey].split(","),
    })),
    projectionFields: [],
  };
  return entityPayload;
};

export const getPageType = ({ clientId, campaignId, jobGroupId }) => {
  if (!!jobGroupId) {
    return PAGE_TYPE.JOB_GROUP_SUMMARY;
  }
  if (!!campaignId) {
    return PAGE_TYPE.CAMPAIGN_SUMMARY;
  }
  if (!!clientId) {
    return PAGE_TYPE.CLIENT_SUMMARY;
  }
  return PAGE_TYPE.AGENCY_SUMMARY;
};
