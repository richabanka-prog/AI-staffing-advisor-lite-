const AGENCIES = [{ id: "", value: "All Instances" }];

const CLIENTS = [{ id: "", value: "All Clients" }];

const CAMPAIGNS = [{ id: "", value: "All Campaigns" }];

const JOB_GROUPS = [{ id: "", value: "All Job Groups" }];

const STATUS_OPTIONS = {
  ACTIVE: "ACTIVE",
  INACTIVE: "INACTIVE",
};

export const getAgencyOptions = (hierarchyData) => {
  if (!hierarchyData || hierarchyData.length === 0) {
    return AGENCIES;
  }

  const activeAgencyOptions = hierarchyData.filter(
    (hierarchyDataObj) => hierarchyDataObj.status === STATUS_OPTIONS.ACTIVE
  );
  const mappedAgencyOptions = activeAgencyOptions.map((hierarchyDataObj) => ({
    ...hierarchyDataObj,
    value: hierarchyDataObj.name,
  }));
  return AGENCIES.concat(mappedAgencyOptions);
};

export const getClientOptions = (clientOptions) => {
  if (!clientOptions || clientOptions.length === 0) {
    return CLIENTS;
  }

  const activeClientOptions = clientOptions.filter(
    (companyDataObj) => companyDataObj.status === STATUS_OPTIONS.ACTIVE
  );

  const mappedClientOptions = activeClientOptions.map((companyDataObj) => ({
    ...companyDataObj,
    value: companyDataObj.name,
  }));
  return CLIENTS.concat(mappedClientOptions);
};

export const getCampaignOptions = (campaignOptions) => {
  if (!campaignOptions || campaignOptions.length === 0) {
    return CAMPAIGNS;
  }

  const activeCampaignOptions = campaignOptions.filter(
    (campaignDataObj) => campaignDataObj.status === STATUS_OPTIONS.ACTIVE
  );

  const mappedCampaignOptions = activeCampaignOptions.map(
    (campaignDataObj) => ({
      ...campaignDataObj,
      value: campaignDataObj.name,
    })
  );

  return CAMPAIGNS.concat(mappedCampaignOptions);
};

export const getJobGroupOptions = (jobGroupOptions) => {
  if (!jobGroupOptions || jobGroupOptions.length === 0) {
    return JOB_GROUPS;
  }

  console.log("jobGroupOptions", jobGroupOptions);

  const activeJobGroupOptions = jobGroupOptions.filter(
    (jobGroupDataObj) => jobGroupDataObj.status === STATUS_OPTIONS.ACTIVE
  );

  const mappedJobGroupOptions = activeJobGroupOptions.map(
    (jobGroupDataObj) => ({
      ...jobGroupDataObj,
      value: jobGroupDataObj.name,
    })
  );

  return JOB_GROUPS.concat(mappedJobGroupOptions);
};
