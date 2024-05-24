import {
  EXCHANGE_VISIBILITY,
  LOOKER_FILTER_KEYS,
  PROGRAMMATIC_IDENTIFIERS,
  STATUS_OPTIONS,
  CAREER_SITE_IDENTIFIERS,
  CRM_IDENTIFIERS,
  UNIFIED_VIEW_IDENTIFIERS
} from "../../constants/AppConstants";

const ACCOUNTS = [{ id: "", value: "All Accounts" }]

const SUB_ACCOUNTS = [{ id: "", value: "All Subaccounts" }];

const SITES = [{ id: "", value: "All Sites" }];

const AGENCIES = [{ id: "", value: "All Instances" }];

const CLIENTS = [{ id: "", value: "All Clients" }];

const CAMPAIGNS = [{ id: "", value: "All Campaigns" }];

const JOB_GROUPS = [{ id: "", value: "All Job Groups" }];

export const DROPDOWN_ENTITY = {
  ACCOUNTS: "Accounts",
  SUB_ACCOUNTS: "Subaccounts",
  SITES: "Sites",
  AGENCY: "Instances",
  CLIENT: "Clients",
  CAMPAIGN: "Campaigns",
  JOB_GROUP: "Job Groups",
};

export const getAccounts = (hierarchyData = []) => {
  return ACCOUNTS.concat(hierarchyData.map(item => ({ ...item, value: item.accountName, id: item.accountId })));
}

export const getSubAccounts = (accountId, accounts) => {
  if (!accountId || !accounts?.length) {
    return SUB_ACCOUNTS;
  }

  const account = accounts.find(acc => acc.id === accountId)
  if (!!account?.subAccounts?.length) {
    return SUB_ACCOUNTS.concat(account.subAccounts.map(item => ({ ...item, value: item.subAccountName, id: item.subAccountId })))
  }

  return SUB_ACCOUNTS
};

export const getSites = (subAccountId, subAccounts) => {
  if (!subAccountId || !subAccounts?.length) {
    return SITES;
  }

  const subAccount = subAccounts.find(acc => acc.id === subAccountId)
  if (!!subAccount?.sites?.length) {
    return SITES.concat(subAccount.sites.map(item => ({ ...item, value: item.name, id: item.id })))
  }

  return SITES
}

export const getAgencyOptions = (hierarchyData, exchangeVisibility) => {
  if (!hierarchyData || hierarchyData.length === 0) {
    return AGENCIES;
  }

  const activeAgencyOptions = hierarchyData.filter(
    (hierarchyDataObj) =>
      hierarchyDataObj.status === STATUS_OPTIONS.ACTIVE ||
      hierarchyDataObj.status === STATUS_OPTIONS.PAUSED
  );

  if (exchangeVisibility === EXCHANGE_VISIBILITY.OPEN) {
    return activeAgencyOptions;
  }

  return AGENCIES.concat(activeAgencyOptions);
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

export const getCurrentLevel = (navFilters, product) => {
  if (!product) return ""

  switch (product.productKey) {
    case PROGRAMMATIC_IDENTIFIERS.productKey:
      if (!!navFilters[LOOKER_FILTER_KEYS.JOB_GROUP_ID]) return DROPDOWN_ENTITY.JOB_GROUP
      if (!!navFilters[LOOKER_FILTER_KEYS.CAMPAIGN_ID]) return DROPDOWN_ENTITY.CAMPAIGN
      if (!!navFilters[LOOKER_FILTER_KEYS.CLIENT_ID]) return DROPDOWN_ENTITY.CLIENT
      return DROPDOWN_ENTITY.AGENCY
    case CAREER_SITE_IDENTIFIERS.productKey:
      if (!!navFilters[LOOKER_FILTER_KEYS.SITE_ID]) return DROPDOWN_ENTITY.SITES
      if (!!navFilters[LOOKER_FILTER_KEYS.CLIENT_ID]) return DROPDOWN_ENTITY.CLIENT
      if (!!navFilters[LOOKER_FILTER_KEYS.SUB_ACCOUNT_ID]) return DROPDOWN_ENTITY.SUB_ACCOUNTS
      return DROPDOWN_ENTITY.ACCOUNTS
    case CRM_IDENTIFIERS.productKey:
      if (!!navFilters[LOOKER_FILTER_KEYS.SITE_ID]) return DROPDOWN_ENTITY.SITES
      if (!!navFilters[LOOKER_FILTER_KEYS.CLIENT_ID]) return DROPDOWN_ENTITY.CLIENT
      if (!!navFilters[LOOKER_FILTER_KEYS.SUB_ACCOUNT_ID]) return DROPDOWN_ENTITY.SUB_ACCOUNTS
      return DROPDOWN_ENTITY.ACCOUNTS
    case UNIFIED_VIEW_IDENTIFIERS.productKey:
      if (!!navFilters[LOOKER_FILTER_KEYS.SITE_ID]) return DROPDOWN_ENTITY.SITES
      if (!!navFilters[LOOKER_FILTER_KEYS.CLIENT_ID]) return DROPDOWN_ENTITY.CLIENT
      if (!!navFilters[LOOKER_FILTER_KEYS.SUB_ACCOUNT_ID]) return DROPDOWN_ENTITY.SUB_ACCOUNTS
      return DROPDOWN_ENTITY.ACCOUNTS
    default:
      return ""
  }
}

export const getInitialNavFilters = (globalFilters, navFilters, product) => {
  if (!product || !globalFilters || !navFilters) return null

  switch (product.productKey) {
    case PROGRAMMATIC_IDENTIFIERS.productKey:
      return {
        ...navFilters,
        [LOOKER_FILTER_KEYS.AGENCY_ID]: globalFilters[LOOKER_FILTER_KEYS.AGENCY_ID] || "",
        [LOOKER_FILTER_KEYS.CLIENT_ID]: globalFilters[LOOKER_FILTER_KEYS.CLIENT_ID] || "",
        [LOOKER_FILTER_KEYS.CAMPAIGN_ID]: globalFilters[LOOKER_FILTER_KEYS.CAMPAIGN_ID] || "",
        [LOOKER_FILTER_KEYS.JOB_GROUP_ID]: globalFilters[LOOKER_FILTER_KEYS.JOB_GROUP_ID] || "",
      }
    case CAREER_SITE_IDENTIFIERS.productKey:
      return {
        ...navFilters,
        [LOOKER_FILTER_KEYS.ACCOUNT_ID]: globalFilters[LOOKER_FILTER_KEYS.ACCOUNT_ID] || "",
        [LOOKER_FILTER_KEYS.SUB_ACCOUNT_ID]: globalFilters[LOOKER_FILTER_KEYS.SUB_ACCOUNT_ID] || "",
        [LOOKER_FILTER_KEYS.SITE_ID]: globalFilters[LOOKER_FILTER_KEYS.SITE_ID] || "",
      }
    case CRM_IDENTIFIERS.productKey:
      if (!!navFilters[LOOKER_FILTER_KEYS.SITE_ID]) return DROPDOWN_ENTITY.SITES
      if (!!navFilters[LOOKER_FILTER_KEYS.CLIENT_ID]) return DROPDOWN_ENTITY.CLIENT
      if (!!navFilters[LOOKER_FILTER_KEYS.SUB_ACCOUNT_ID]) return DROPDOWN_ENTITY.SUB_ACCOUNTS
      return DROPDOWN_ENTITY.ACCOUNTS
    case UNIFIED_VIEW_IDENTIFIERS.productKey:
      if (!!navFilters[LOOKER_FILTER_KEYS.SITE_ID]) return DROPDOWN_ENTITY.SITES
      if (!!navFilters[LOOKER_FILTER_KEYS.CLIENT_ID]) return DROPDOWN_ENTITY.CLIENT
      if (!!navFilters[LOOKER_FILTER_KEYS.SUB_ACCOUNT_ID]) return DROPDOWN_ENTITY.SUB_ACCOUNTS
      return DROPDOWN_ENTITY.ACCOUNTS
    default:
      return ""
  }
}

export const getCurrentEntity = (globalFilters, product) => {
  if (!product || !globalFilters) return null

  switch (product.productKey) {
    case PROGRAMMATIC_IDENTIFIERS.productKey:
      if (!globalFilters[LOOKER_FILTER_KEYS.AGENCY_ID]) return LOOKER_FILTER_KEYS.AGENCY_ID
      if (!globalFilters[LOOKER_FILTER_KEYS.CLIENT_ID]) return LOOKER_FILTER_KEYS.CLIENT_ID
      if (!globalFilters[LOOKER_FILTER_KEYS.CAMPAIGN_ID]) return LOOKER_FILTER_KEYS.CAMPAIGN_ID
      if (!globalFilters[LOOKER_FILTER_KEYS.JOB_GROUP_ID]) return LOOKER_FILTER_KEYS.JOB_GROUP_ID
    case CAREER_SITE_IDENTIFIERS.productKey:
      if (!globalFilters[LOOKER_FILTER_KEYS.ACCOUNT_ID]) return LOOKER_FILTER_KEYS.ACCOUNT_ID
      if (!globalFilters[LOOKER_FILTER_KEYS.SUB_ACCOUNT_ID]) return LOOKER_FILTER_KEYS.SUB_ACCOUNT_ID
      if (!globalFilters[LOOKER_FILTER_KEYS.SITE_ID]) return LOOKER_FILTER_KEYS.SITE_ID
    case CRM_IDENTIFIERS.productKey:
      if (!!globalFilters[LOOKER_FILTER_KEYS.SITE_ID]) return DROPDOWN_ENTITY.SITES
      if (!!globalFilters[LOOKER_FILTER_KEYS.CLIENT_ID]) return DROPDOWN_ENTITY.CLIENT
      if (!!globalFilters[LOOKER_FILTER_KEYS.SUB_ACCOUNT_ID]) return DROPDOWN_ENTITY.SUB_ACCOUNTS
      return DROPDOWN_ENTITY.ACCOUNTS
    case UNIFIED_VIEW_IDENTIFIERS.productKey:
      if (!!globalFilters[LOOKER_FILTER_KEYS.SITE_ID]) return DROPDOWN_ENTITY.SITES
      if (!!globalFilters[LOOKER_FILTER_KEYS.CLIENT_ID]) return DROPDOWN_ENTITY.CLIENT
      if (!!globalFilters[LOOKER_FILTER_KEYS.SUB_ACCOUNT_ID]) return DROPDOWN_ENTITY.SUB_ACCOUNTS
      return DROPDOWN_ENTITY.ACCOUNTS
    default:
      return ""
  }
}
