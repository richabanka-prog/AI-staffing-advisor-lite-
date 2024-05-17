import {
  EXCHANGE_VISIBILITY,
  LOOKER_FILTER_KEYS,
  STATUS_OPTIONS,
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
  return ACCOUNTS.concat(hierarchyData);
}

export const getSubAccounts = (accountId, accounts) => {
  if (!accountId || !accounts?.length) {
    return SUB_ACCOUNTS;
  }

  const account = accounts.filter(acc => acc.accountId === accountId)

  if (!!account?.subAccounts?.length) {
    return SUB_ACCOUNTS.concat(account.subAccounts)
  }

  return SUB_ACCOUNTS
};

export const getSites = (subAccountId, subAccounts) => {
  if (!subAccountId || !subAccounts?.length) {
    return SITES;
  }

  const subAccount = subAccounts.filter(acc => acc.subAccountId === subAccountId)
  if (!!subAccount?.sites?.length) {
    return SITES.concat(subAccount.sites)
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

export const searchHierarchyAndViews = ({ hierarchyData = [], views = [], searchValue = "" }) => {
  let results = []
  const viewResults = views?.filter(item => item.name.toLocaleLowerCase().includes(searchValue.toLocaleLowerCase()))
  if (!!viewResults?.length) {
    results.push(...viewResults)
  }
  const agencies = hierarchyData.filter(item => item.name.toLocaleLowerCase().includes(searchValue.toLocaleLowerCase()))
  if (!!agencies?.length) {
    results = [...results, ...agencies.map(item => ({
      name: item.name, value: new URLSearchParams({ [LOOKER_FILTER_KEYS.AGENCY_ID]: item.id }).toString()
    }))]
  }

  for (const agency of hierarchyData) {
    const clients = agency.clients
    if (!!clients?.length) {
      for (const client of clients) {
        if (client.name.toLocaleLowerCase().includes(searchValue.toLocaleLowerCase())) {
          const filters = {
            [LOOKER_FILTER_KEYS.AGENCY_ID]: agency.id,
            [LOOKER_FILTER_KEYS.CLIENT_ID]: client.id,
          }
          results.push({ name: client.name, value: new URLSearchParams(filters).toString() })
        }
        const campaigns = client.campaigns
        if (!!campaigns?.length) {
          for (const campaign of campaigns) {
            if (campaign.name.toLocaleLowerCase().includes(searchValue.toLocaleLowerCase())) {
              const filters = {
                [LOOKER_FILTER_KEYS.AGENCY_ID]: agency.id,
                [LOOKER_FILTER_KEYS.CLIENT_ID]: client.id,
                [LOOKER_FILTER_KEYS.CAMPAIGN_ID]: campaign.id
              }
              results.push({ name: campaign.name, value: new URLSearchParams(filters).toString() })
            }
            const jobgroups = campaign.jobGroups
            if (!!jobgroups?.length) {
              for (const jobgroup of jobgroups) {
                if (jobgroup.name.toLocaleLowerCase().includes(searchValue.toLocaleLowerCase())) {
                  const filters = {
                    [LOOKER_FILTER_KEYS.AGENCY_ID]: agency.id,
                    [LOOKER_FILTER_KEYS.CLIENT_ID]: client.id,
                    [LOOKER_FILTER_KEYS.CAMPAIGN_ID]: campaign.id,
                    [LOOKER_FILTER_KEYS.JOB_GROUP_ID]: jobgroup.id
                  }
                  results.push({ name: jobgroup.name, value: new URLSearchParams(filters).toString() })
                }
              }
            }
          }
        }
      }
    }
  }
  return results
}
