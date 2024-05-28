import { CAREER_SITE_IDENTIFIERS, CRM_IDENTIFIERS, LOOKER_FILTER_KEYS, PROGRAMMATIC_IDENTIFIERS, UNIFIED_VIEW_IDENTIFIERS } from "../constants/AppConstants";

const searchProgrammatic = (hierarchy, filters) => {
  let {
    [LOOKER_FILTER_KEYS.AGENCY_ID]: agencyId = "",
    [LOOKER_FILTER_KEYS.CLIENT_ID]: clientId = "",
    [LOOKER_FILTER_KEYS.CAMPAIGN_ID]: campaignId = "",
    [LOOKER_FILTER_KEYS.JOB_GROUP_ID]: jobgroupId = "",
  } = filters || {};
  if (!!agencyId && !!hierarchy) {
    for (const agency of hierarchy) {
      if (!!agencyId && agency.id !== agencyId) continue;
      if (!clientId) {
        return {
          id: {
            [LOOKER_FILTER_KEYS.AGENCY_ID]: agency.id,
          },
          name: {
            [LOOKER_FILTER_KEYS.AGENCY_ID]: agency.value,
          },
        };
      }
      for (const client of agency.clients) {
        if (!!clientId && client.id !== clientId) continue;
        if (!campaignId) {
          return {
            id: {
              [LOOKER_FILTER_KEYS.AGENCY_ID]: agency.id,
              [LOOKER_FILTER_KEYS.CLIENT_ID]: client.id,
            },
            name: {
              [LOOKER_FILTER_KEYS.AGENCY_ID]: agency.value,
              [LOOKER_FILTER_KEYS.CLIENT_ID]: client.name,
            },
          };
        }
        for (const campaign of client.campaigns) {
          campaignId = decodeURIComponent(campaignId)
          if (!!campaignId && campaign.id !== campaignId) continue
          if (!jobgroupId) {
            return {
              id: {
                [LOOKER_FILTER_KEYS.AGENCY_ID]: agency.id,
                [LOOKER_FILTER_KEYS.CLIENT_ID]: client.id,
                [LOOKER_FILTER_KEYS.CAMPAIGN_ID]: campaign.id
              },
              name: {
                [LOOKER_FILTER_KEYS.AGENCY_ID]: agency.value,
                [LOOKER_FILTER_KEYS.CLIENT_ID]: client.name,
                [LOOKER_FILTER_KEYS.CAMPAIGN_ID]: campaign.name
              }
            }
          }
          for (const jobGroup of campaign.jobGroups) {
            jobgroupId = decodeURIComponent(jobgroupId)
            if (!!jobgroupId && jobGroup.id !== jobgroupId) continue
            return {
              id: {
                [LOOKER_FILTER_KEYS.AGENCY_ID]: agency.id,
                [LOOKER_FILTER_KEYS.CLIENT_ID]: client.id,
                [LOOKER_FILTER_KEYS.CAMPAIGN_ID]: campaign.id,
              },
              name: {
                [LOOKER_FILTER_KEYS.AGENCY_ID]: agency.value,
                [LOOKER_FILTER_KEYS.CLIENT_ID]: client.name,
                [LOOKER_FILTER_KEYS.CAMPAIGN_ID]: campaign.name,
              },
            };
          }
          for (const jobGroup of campaign.jobGroups) {
            if (!!jobgroupId && jobGroup.id !== jobgroupId) continue;
            return {
              id: {
                [LOOKER_FILTER_KEYS.AGENCY_ID]: agency.id,
                [LOOKER_FILTER_KEYS.CLIENT_ID]: client.id,
                [LOOKER_FILTER_KEYS.CAMPAIGN_ID]: campaign.id,
                [LOOKER_FILTER_KEYS.JOB_GROUP_ID]: jobGroup.id,
              },
              name: {
                [LOOKER_FILTER_KEYS.AGENCY_ID]: agency.value,
                [LOOKER_FILTER_KEYS.CLIENT_ID]: client.name,
                [LOOKER_FILTER_KEYS.CAMPAIGN_ID]: campaign.name,
                [LOOKER_FILTER_KEYS.JOB_GROUP_ID]: jobGroup.name,
              },
            };
          }
        }
      }
    }
  }
  return null;
};

const searchCareerSites = (hierarchy, filters) => {
  let {
    [LOOKER_FILTER_KEYS.ACCOUNT_ID]: accountId = "",
    [LOOKER_FILTER_KEYS.SUB_ACCOUNT_ID]: subAccountId = "",
    [LOOKER_FILTER_KEYS.SITE_ID]: siteId = "",
  } = filters || {};
  if (!!accountId && !!hierarchy) {
    for (const account of hierarchy) {
      if (!!accountId && account.accountId !== accountId) continue;
      if (!subAccountId) {
        return {
          id: {
            [LOOKER_FILTER_KEYS.ACCOUNT_ID]: account.accountId,
          },
          name: {
            [LOOKER_FILTER_KEYS.ACCOUNT_ID]: account.accountName,
          },
        };
      }
      for (const subAccount of account.subAccounts) {
        if (!!subAccountId && subAccount.subAccountId !== subAccountId) continue;
        if (!siteId) {
          return {
            id: {
              [LOOKER_FILTER_KEYS.ACCOUNT_ID]: account.accountId,
              [LOOKER_FILTER_KEYS.SUB_ACCOUNT_ID]: subAccount.subAccountId,
            },
            name: {
              [LOOKER_FILTER_KEYS.ACCOUNT_ID]: account.accountName,
              [LOOKER_FILTER_KEYS.SUB_ACCOUNT_ID]: subAccount.subAccountName,
            },
          };
        }
        for (const site of subAccount.sites) {
          if (!!siteId && site.id !== siteId) continue
          return {
            id: {
              [LOOKER_FILTER_KEYS.ACCOUNT_ID]: account.accountId,
              [LOOKER_FILTER_KEYS.SUB_ACCOUNT_ID]: subAccount.subAccountId,
              [LOOKER_FILTER_KEYS.SITE_ID]: site.id,
            },
            name: {
              [LOOKER_FILTER_KEYS.ACCOUNT_ID]: account.accountName,
              [LOOKER_FILTER_KEYS.SUB_ACCOUNT_ID]: subAccount.subAccountName,
              [LOOKER_FILTER_KEYS.SITE_ID]: site.name,
            },
          };
        }
      }
    }
  }
  return null;
}

const searchCRM = (hierarchy, filters) => {
  let {
    [LOOKER_FILTER_KEYS.ACCOUNT_ID]: accountId = "",
    [LOOKER_FILTER_KEYS.SUB_ACCOUNT_ID]: subAccountId = "",
    [LOOKER_FILTER_KEYS.SITE_ID]: siteId = "",
  } = filters || {};
  if (!!accountId && !!hierarchy) {
    for (const account of hierarchy) {
      if (!!accountId && account.accountId !== accountId) continue;
      if (!subAccountId) {
        return {
          id: {
            [LOOKER_FILTER_KEYS.ACCOUNT_ID]: account.accountId,
          },
          name: {
            [LOOKER_FILTER_KEYS.ACCOUNT_ID]: account.accountName,
          },
        };
      }
      for (const subAccount of account.subAccounts) {
        if (!!subAccountId && subAccount.subAccountId !== subAccountId) continue;
        if (!siteId) {
          return {
            id: {
              [LOOKER_FILTER_KEYS.ACCOUNT_ID]: account.accountId,
              [LOOKER_FILTER_KEYS.SUB_ACCOUNT_ID]: subAccount.subAccountId,
            },
            name: {
              [LOOKER_FILTER_KEYS.ACCOUNT_ID]: account.accountName,
              [LOOKER_FILTER_KEYS.SUB_ACCOUNT_ID]: subAccount.subAccountName,
            },
          };
        }
        for (const site of subAccount.sites) {
          if (!!siteId && site.id !== siteId) continue
          return {
            id: {
              [LOOKER_FILTER_KEYS.ACCOUNT_ID]: account.accountId,
              [LOOKER_FILTER_KEYS.SUB_ACCOUNT_ID]: subAccount.subAccountId,
              [LOOKER_FILTER_KEYS.SITE_ID]: site.id,
            },
            name: {
              [LOOKER_FILTER_KEYS.ACCOUNT_ID]: account.accountName,
              [LOOKER_FILTER_KEYS.SUB_ACCOUNT_ID]: subAccount.subAccountName,
              [LOOKER_FILTER_KEYS.SITE_ID]: site.name,
            },
          };
        }
      }
    }
  }
  return null;
}

const searchUnifiedView = (hierarchy, filters) => {
  let {
    [LOOKER_FILTER_KEYS.ACCOUNT_ID]: accountId = "",
    [LOOKER_FILTER_KEYS.SUB_ACCOUNT_ID]: subAccountId = "",
    [LOOKER_FILTER_KEYS.SITE_ID]: siteId = "",
  } = filters || {};
  if (!!accountId && !!hierarchy) {
    for (const account of hierarchy) {
      if (!!accountId && account.accountId !== accountId) continue;
      if (!subAccountId) {
        return {
          id: {
            [LOOKER_FILTER_KEYS.ACCOUNT_ID]: account.accountId,
          },
          name: {
            [LOOKER_FILTER_KEYS.ACCOUNT_ID]: account.accountName,
          },
        };
      }
      for (const subAccount of account.subAccounts) {
        if (!!subAccountId && subAccount.subAccountId !== subAccountId) continue;
        if (!siteId) {
          return {
            id: {
              [LOOKER_FILTER_KEYS.ACCOUNT_ID]: account.accountId,
              [LOOKER_FILTER_KEYS.SUB_ACCOUNT_ID]: subAccount.subAccountId,
            },
            name: {
              [LOOKER_FILTER_KEYS.ACCOUNT_ID]: account.accountName,
              [LOOKER_FILTER_KEYS.SUB_ACCOUNT_ID]: subAccount.subAccountName,
            },
          };
        }
        for (const site of subAccount.sites) {
          if (!!siteId && site.id !== siteId) continue
          return {
            id: {
              [LOOKER_FILTER_KEYS.ACCOUNT_ID]: account.accountId,
              [LOOKER_FILTER_KEYS.SUB_ACCOUNT_ID]: subAccount.subAccountId,
              [LOOKER_FILTER_KEYS.SITE_ID]: site.id,
            },
            name: {
              [LOOKER_FILTER_KEYS.ACCOUNT_ID]: account.accountName,
              [LOOKER_FILTER_KEYS.SUB_ACCOUNT_ID]: subAccount.subAccountName,
              [LOOKER_FILTER_KEYS.SITE_ID]: site.name,
            },
          };
        }
      }
    }
  }
  return null;
}

export const searchHierarchyData = (hierarchy, filters, product = PROGRAMMATIC_IDENTIFIERS) => {
  if (!product?.productKey || !hierarchy) return []

  const hierarchyData = hierarchy[product.productKey]

  switch (product.productKey) {
    case PROGRAMMATIC_IDENTIFIERS.productKey:
      return searchProgrammatic(hierarchyData, filters)
    case CAREER_SITE_IDENTIFIERS.productKey:
      return searchCareerSites(hierarchyData, filters)
    case CRM_IDENTIFIERS.productKey:
      return searchCRM(hierarchyData, filters)
    case UNIFIED_VIEW_IDENTIFIERS.productKey:
      return searchUnifiedView(hierarchyData, filters)
    default:
      return []
  }
}