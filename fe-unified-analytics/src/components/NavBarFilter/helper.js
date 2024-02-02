import {
  EXCHANGE_VISIBILITY,
  STATUS_OPTIONS,
} from "../../constants/AppConstants";

const AGENCIES = [{ id: "", value: "All Instances" }];

const CLIENTS = [{ id: "", value: "All Clients" }];

const CAMPAIGNS = [{ id: "", value: "All Campaigns" }];

const JOB_GROUPS = [{ id: "", value: "All Job Groups" }];

export const getAgencyOptions = (hierarchyData, exchangeVisibility) => {
  if (!hierarchyData || hierarchyData.length === 0) {
    return AGENCIES;
  }

  const activeAgencyOptions = hierarchyData.filter(
    (hierarchyDataObj) =>
      hierarchyDataObj.status === STATUS_OPTIONS.ACTIVE ||
      hierarchyDataObj.status === STATUS_OPTIONS.PAUSED
  );
  const mappedAgencyOptions = activeAgencyOptions.map((hierarchyDataObj) => {
    let value = hierarchyDataObj.name
    if (!!hierarchyDataObj?.subAccount) {
      value += ` - ${hierarchyDataObj.subAccount}`
    }
    if (!!hierarchyDataObj?.currency?.name && !!hierarchyDataObj?.currency?.unicode) {
      value += ` - ${hierarchyDataObj.currency.unicode} ${hierarchyDataObj.currency.name}`
    }
    return {
      ...hierarchyDataObj,
      value,
    }
  });

  if (exchangeVisibility === EXCHANGE_VISIBILITY.OPEN) {
    return mappedAgencyOptions;
  }

  return AGENCIES.concat(mappedAgencyOptions);
};

export const getClientOptions = (agencyFilter, agencyOptions) => {
  if (!agencyFilter) {
    return CLIENTS;
  }

  const clientOptions = agencyFilter.split(",").reduce((acc, curr) => {
    const currentAgency = agencyOptions.find((agency) => agency.id === curr);
    if (currentAgency?.clients?.length > 0) {
      acc = acc.concat(currentAgency?.clients);
    }
    return acc;
  }, []);

  if (!clientOptions || clientOptions.length === 0) {
    return CLIENTS;
  }

  const activeClientOptions = clientOptions.filter(
    (companyDataObj) =>
      companyDataObj.status === STATUS_OPTIONS.ACTIVE ||
      companyDataObj.status === STATUS_OPTIONS.PAUSED
  );

  const mappedClientOptions = activeClientOptions.map((companyDataObj) => ({
    ...companyDataObj,
    value: companyDataObj.name,
  }));
  return CLIENTS.concat(mappedClientOptions);
};

export const getCampaignOptions = (clientFilter, clientOptions) => {
  if (!clientFilter) {
    return CAMPAIGNS;
  }

  const campaignOptions = clientFilter.split(",").reduce((acc, curr) => {
    const currentClient = clientOptions.find((agency) => agency.id === curr);
    if (currentClient?.campaigns?.length > 0) {
      acc = acc.concat(currentClient?.campaigns);
    }
    return acc;
  }, []);

  if (!campaignOptions || campaignOptions.length === 0) {
    return CAMPAIGNS;
  }

  const activeCampaignOptions = campaignOptions.filter(
    (campaignDataObj) =>
      campaignDataObj.status === STATUS_OPTIONS.ACTIVE ||
      campaignDataObj.status === STATUS_OPTIONS.PAUSED
  );

  const mappedCampaignOptions = activeCampaignOptions.map(
    (campaignDataObj) => ({
      ...campaignDataObj,
      value: campaignDataObj.name,
    })
  );

  return CAMPAIGNS.concat(mappedCampaignOptions);
};

export const getJobGroupOptions = (campaignFilter, campaignOptions) => {
  if (!campaignFilter) {
    return JOB_GROUPS;
  }

  const jobGroupOptions = campaignFilter.split(",").reduce((acc, curr) => {
    const currentJobGroup = campaignOptions.find(
      (agency) => agency.id === curr
    );
    if (currentJobGroup?.jobGroups?.length > 0) {
      acc = acc.concat(currentJobGroup?.jobGroups);
    }
    return acc;
  }, []);

  if (!jobGroupOptions || jobGroupOptions.length === 0) {
    return JOB_GROUPS;
  }

  const activeJobGroupOptions = jobGroupOptions.filter(
    (jobGroupDataObj) =>
      jobGroupDataObj.status === STATUS_OPTIONS.ACTIVE ||
      jobGroupDataObj.status === STATUS_OPTIONS.PAUSED
  );

  const mappedJobGroupOptions = activeJobGroupOptions.map(
    (jobGroupDataObj) => ({
      ...jobGroupDataObj,
      value: jobGroupDataObj.name,
    })
  );

  return JOB_GROUPS.concat(mappedJobGroupOptions);
};
