import {
  CAREER_SITE_IDENTIFIERS,
  CHATBOT_ANALYTICS_IDENTIFIERS,
  CRM_IDENTIFIERS,
  JOB_SITE_IDENTIFIERS,
  GLOBAL_FILTER_KEYS,
  PREDICTIVE_ANALYTICS_IDENTIFIERS,
  PROGRAMMATIC_IDENTIFIERS,
  SOCIAL_ANALYTICS_IDENTIFIERS,
  OVERVIEW_IDENTIFIERS,
  MARKET_INSIGHTS_IDENTIFIERS,
  COMPETITOR_INSIGHTS_IDENTIFIERS,
  REPORTS_IDENTIFIERS,
} from "../constants/AppConstants";
import {
  CAREER_SITE_ROUTE_IDENTIFIER,
  CRM_ROUTE_IDENTIFIER,
  PROGRAMMATIC_REPORT_ROUTE_IDENTIFIER,
  REPORTS_ROUTE_IDENTIFIER,
  SOCIAL_ANALYTICS_ROUTE_IDENTIFIER,
} from "../constants/AppRoutes";

const searchProgrammatic = (hierarchy, filters) => {
  let {
    [GLOBAL_FILTER_KEYS.ACCOUNT_ID]: accountId = "",
    [GLOBAL_FILTER_KEYS.SUB_ACCOUNT_ID]: subAccountId = "",
    [GLOBAL_FILTER_KEYS.CLIENT_ID]: clientId = "",
    [GLOBAL_FILTER_KEYS.CAMPAIGN_ID]: campaignId = "",
    [GLOBAL_FILTER_KEYS.JOB_GROUP_ID]: jobgroupId = "",
  } = filters || {};
  if (!!accountId && !!hierarchy) {
    for (const account of hierarchy) {
      if (!!accountId && account.id !== accountId) continue;
      if (!subAccountId) {
        if (!!clientId) {
          let matchingSubAccount,
            matchingClient,
            matchingAgency,
            matchingCampaign,
            matchingJobGroup;
          for (const hierarchyItem of hierarchy) {
            matchingSubAccount = hierarchyItem?.subAccounts?.find((subAccount) =>
              subAccount?.clients?.some((client) => client?.id === clientId)
            );
            if (!!matchingSubAccount) {
              matchingClient = matchingSubAccount?.clients?.find(
                (client) => client?.id === clientId
              );
              if (matchingClient) {
                matchingAgency = matchingClient?.agencyId;
                matchingCampaign = matchingClient?.campaigns?.find(
                  (campaign) => campaign?.id === campaignId
                );
                matchingJobGroup = matchingCampaign?.jobGroups?.find(
                  (jobGroup) => jobGroup?.id === jobgroupId
                );
              }
              break;
            }
          }
          if (!!matchingSubAccount && !!matchingClient) {
            return {
              id: {
                [GLOBAL_FILTER_KEYS.ACCOUNT_ID]: account.id,
                [GLOBAL_FILTER_KEYS.SUB_ACCOUNT_ID]: matchingSubAccount.id,
                [GLOBAL_FILTER_KEYS.CLIENT_ID]: matchingClient.id,
                [GLOBAL_FILTER_KEYS.AGENCY_ID]: matchingSubAccount?.agencyId,
                [GLOBAL_FILTER_KEYS.CAMPAIGN_ID]: matchingCampaign?.id,
                [GLOBAL_FILTER_KEYS.JOB_GROUP_ID]: matchingJobGroup?.id,
              },
              name: {
                [GLOBAL_FILTER_KEYS.ACCOUNT_ID]: account.name,
                [GLOBAL_FILTER_KEYS.SUB_ACCOUNT_ID]: matchingSubAccount?.name,
                [GLOBAL_FILTER_KEYS.CLIENT_ID]: matchingClient.name,
                [GLOBAL_FILTER_KEYS.AGENCY_ID]: matchingAgency?.name,
                [GLOBAL_FILTER_KEYS.CAMPAIGN_ID]: matchingCampaign?.name,
                [GLOBAL_FILTER_KEYS.JOB_GROUP_ID]: matchingJobGroup?.name,
              },
            };
          }
        }
        return {
          id: {
            [GLOBAL_FILTER_KEYS.ACCOUNT_ID]: account.id,
          },
          name: {
            [GLOBAL_FILTER_KEYS.ACCOUNT_ID]: account.name,
          },
        };
      }
      for (const subAccount of account.subAccounts) {
        if (!!subAccountId && subAccount.id !== subAccountId) continue;
        if (!clientId) {
          return {
            id: {
              [GLOBAL_FILTER_KEYS.ACCOUNT_ID]: account.id,
              [GLOBAL_FILTER_KEYS.SUB_ACCOUNT_ID]: subAccount.id,
            },
            name: {
              [GLOBAL_FILTER_KEYS.ACCOUNT_ID]: account.name,
              [GLOBAL_FILTER_KEYS.SUB_ACCOUNT_ID]: subAccount.name,
            },
          };
        }
        for (const client of subAccount.clients) {
          if (!!clientId && client.id !== clientId) continue;
          if (!campaignId) {
            return {
              id: {
                [GLOBAL_FILTER_KEYS.ACCOUNT_ID]: account.id,
                [GLOBAL_FILTER_KEYS.SUB_ACCOUNT_ID]: subAccount.id,
                [GLOBAL_FILTER_KEYS.CLIENT_ID]: client.id,
                [GLOBAL_FILTER_KEYS.AGENCY_ID]: client.agencyId,
              },
              name: {
                [GLOBAL_FILTER_KEYS.ACCOUNT_ID]: account.name,
                [GLOBAL_FILTER_KEYS.SUB_ACCOUNT_ID]: subAccount.name,
                [GLOBAL_FILTER_KEYS.CLIENT_ID]: client.name,
              },
            };
          }
          for (const campaign of client.campaigns) {
            campaignId = decodeURIComponent(campaignId);
            if (!!campaignId && campaign.id !== campaignId) continue;
            if (!jobgroupId) {
              return {
                id: {
                  [GLOBAL_FILTER_KEYS.ACCOUNT_ID]: account.id,
                  [GLOBAL_FILTER_KEYS.SUB_ACCOUNT_ID]: subAccount.id,
                  [GLOBAL_FILTER_KEYS.CLIENT_ID]: client.id,
                  [GLOBAL_FILTER_KEYS.AGENCY_ID]: client.agencyId,
                  [GLOBAL_FILTER_KEYS.CAMPAIGN_ID]: campaign.id,
                },
                name: {
                  [GLOBAL_FILTER_KEYS.ACCOUNT_ID]: account.name,
                  [GLOBAL_FILTER_KEYS.SUB_ACCOUNT_ID]: subAccount.name,
                  [GLOBAL_FILTER_KEYS.CLIENT_ID]: client.name,
                  [GLOBAL_FILTER_KEYS.CAMPAIGN_ID]: campaign.name,
                },
              };
            }
            for (const jobGroup of campaign.jobGroups) {
              jobgroupId = decodeURIComponent(jobgroupId);
              if (!!jobgroupId && jobGroup.id !== jobgroupId) continue;
              return {
                id: {
                  [GLOBAL_FILTER_KEYS.ACCOUNT_ID]: account.id,
                  [GLOBAL_FILTER_KEYS.SUB_ACCOUNT_ID]: subAccount.id,
                  [GLOBAL_FILTER_KEYS.CLIENT_ID]: client.id,
                  [GLOBAL_FILTER_KEYS.AGENCY_ID]: client.agencyId,
                  [GLOBAL_FILTER_KEYS.CAMPAIGN_ID]: campaign.id,
                  [GLOBAL_FILTER_KEYS.JOB_GROUP_ID]: jobGroup.id,
                },
                name: {
                  [GLOBAL_FILTER_KEYS.ACCOUNT_ID]: account.name,
                  [GLOBAL_FILTER_KEYS.SUB_ACCOUNT_ID]: subAccount.name,
                  [GLOBAL_FILTER_KEYS.CLIENT_ID]: client.name,
                  [GLOBAL_FILTER_KEYS.CAMPAIGN_ID]: campaign.name,
                  [GLOBAL_FILTER_KEYS.JOB_GROUP_ID]: jobGroup.name,
                },
              };
            }
          }
        }
      }
    }
  }
  return null;
};

const searchCareerSites = (hierarchy, filters) => {
  let {
    [GLOBAL_FILTER_KEYS.ACCOUNT_ID]: accountId = "",
    [GLOBAL_FILTER_KEYS.SUB_ACCOUNT_ID]: subAccountId = "",
    [GLOBAL_FILTER_KEYS.SITE_ID]: siteId = "",
  } = filters || {};
  if (!!accountId && !!hierarchy) {
    for (const account of hierarchy) {
      if (!!accountId && account.id !== accountId) continue;
      if (!subAccountId) {
        if (!!siteId) {
          const subAccount = account.subAccounts?.find((item) =>
            item.sites?.some((site) => site?.id === siteId)
          );
          if (!!subAccount) {
            const site = subAccount?.sites?.find((site) => site?.id === siteId);
            if (!!site) {
              return {
                id: {
                  [GLOBAL_FILTER_KEYS.ACCOUNT_ID]: account.id,
                  [GLOBAL_FILTER_KEYS.SUB_ACCOUNT_ID]: subAccount.id,
                  [GLOBAL_FILTER_KEYS.SITE_ID]: site.id,
                },
                name: {
                  [GLOBAL_FILTER_KEYS.ACCOUNT_ID]: account.name,
                  [GLOBAL_FILTER_KEYS.SUB_ACCOUNT_ID]: subAccount.name,
                  [GLOBAL_FILTER_KEYS.SITE_ID]: site.name,
                },
              };
            }
          }
        }
        return {
          id: {
            [GLOBAL_FILTER_KEYS.ACCOUNT_ID]: account.id,
          },
          name: {
            [GLOBAL_FILTER_KEYS.ACCOUNT_ID]: account.name,
          },
        };
      }
      for (const subAccount of account.subAccounts) {
        if (!!subAccountId && subAccount.id !== subAccountId) continue;
        if (!siteId) {
          return {
            id: {
              [GLOBAL_FILTER_KEYS.ACCOUNT_ID]: account.id,
              [GLOBAL_FILTER_KEYS.SUB_ACCOUNT_ID]: subAccount.id,
            },
            name: {
              [GLOBAL_FILTER_KEYS.ACCOUNT_ID]: account.name,
              [GLOBAL_FILTER_KEYS.SUB_ACCOUNT_ID]: subAccount.name,
            },
          };
        }
        for (const site of subAccount.sites) {
          if (!!siteId && site.id !== siteId) continue;
          return {
            id: {
              [GLOBAL_FILTER_KEYS.ACCOUNT_ID]: account.id,
              [GLOBAL_FILTER_KEYS.SUB_ACCOUNT_ID]: subAccount.id,
              [GLOBAL_FILTER_KEYS.SITE_ID]: site.id,
            },
            name: {
              [GLOBAL_FILTER_KEYS.ACCOUNT_ID]: account.name,
              [GLOBAL_FILTER_KEYS.SUB_ACCOUNT_ID]: subAccount.name,
              [GLOBAL_FILTER_KEYS.SITE_ID]: site.name,
            },
          };
        }
      }
    }
  }
  return null;
};

const searchCRM = (hierarchy, filters) => {
  let {
    [GLOBAL_FILTER_KEYS.ACCOUNT_ID]: accountId = "",
    [GLOBAL_FILTER_KEYS.SUB_ACCOUNT_ID]: subAccountId = "",
    [GLOBAL_FILTER_KEYS.SITE_ID]: siteId = "",
  } = filters || {};
  if (!!accountId && !!hierarchy) {
    for (const account of hierarchy) {
      if (!!accountId && account.id !== accountId) continue;
      if (!subAccountId) {
        return {
          id: {
            [GLOBAL_FILTER_KEYS.ACCOUNT_ID]: account.id,
          },
          name: {
            [GLOBAL_FILTER_KEYS.ACCOUNT_ID]: account.name,
          },
        };
      }
      for (const subAccount of account.subAccounts) {
        if (!!subAccountId && subAccount.id !== subAccountId) continue;
        if (!siteId) {
          return {
            id: {
              [GLOBAL_FILTER_KEYS.ACCOUNT_ID]: account.id,
              [GLOBAL_FILTER_KEYS.SUB_ACCOUNT_ID]: subAccount.id,
            },
            name: {
              [GLOBAL_FILTER_KEYS.ACCOUNT_ID]: account.name,
              [GLOBAL_FILTER_KEYS.SUB_ACCOUNT_ID]: subAccount.name,
            },
          };
        }
      }
    }
  }
  return null;
};

const searchUnifiedView = (hierarchy, filters) => {
  let {
    [GLOBAL_FILTER_KEYS.ACCOUNT_ID]: accountId = "",
    [GLOBAL_FILTER_KEYS.SUB_ACCOUNT_ID]: subAccountId = "",
    [GLOBAL_FILTER_KEYS.SITE_ID]: siteId = "",
  } = filters || {};
  if (!!accountId && !!hierarchy) {
    for (const account of hierarchy) {
      if (!!accountId && account.id !== accountId) continue;
      if (!subAccountId) {
        return {
          id: {
            [GLOBAL_FILTER_KEYS.ACCOUNT_ID]: account.id,
          },
          name: {
            [GLOBAL_FILTER_KEYS.ACCOUNT_ID]: account.name,
          },
        };
      }
      for (const subAccount of account.subAccounts) {
        if (!!subAccountId && subAccount.id !== subAccountId) continue;
        return {
          id: {
            [GLOBAL_FILTER_KEYS.ACCOUNT_ID]: account.id,
            [GLOBAL_FILTER_KEYS.SUB_ACCOUNT_ID]: subAccount.id,
          },
          name: {
            [GLOBAL_FILTER_KEYS.ACCOUNT_ID]: account.name,
            [GLOBAL_FILTER_KEYS.SUB_ACCOUNT_ID]: subAccount.name,
          },
        };
      }
    }
  }
  return null;
};

const searchJobSite = (hierarchy, filters) => {
  let {
    [GLOBAL_FILTER_KEYS.ACCOUNT_ID]: accountId = "",
    [GLOBAL_FILTER_KEYS.SUB_ACCOUNT_ID]: subAccountId = "",
    [GLOBAL_FILTER_KEYS.SITE_ID]: siteId = "",
  } = filters || {};
  if (!!accountId && !!hierarchy) {
    for (const account of hierarchy) {
      if (!!accountId && account.id !== accountId) continue;
      if (!subAccountId) {
        if (!!siteId) {
          let matchingSubAccount, matchingSite;
          for (const hierarchyItem of hierarchy) {
            matchingSubAccount = hierarchyItem?.subAccounts?.find((subAccount) =>
              subAccount?.sites?.some((site) => site?.id === siteId)
            );
            if (!!matchingSubAccount) {
              matchingSite = matchingSubAccount?.sites?.find((site) => site?.id === siteId);
              break;
            }
          }
          if (!!matchingSubAccount && !!matchingSite) {
            return {
              id: {
                [GLOBAL_FILTER_KEYS.ACCOUNT_ID]: account.id,
                [GLOBAL_FILTER_KEYS.SUB_ACCOUNT_ID]: matchingSubAccount.id,
                [GLOBAL_FILTER_KEYS.SITE_ID]: matchingSite.id,
              },
              name: {
                [GLOBAL_FILTER_KEYS.ACCOUNT_ID]: account.name,
                [GLOBAL_FILTER_KEYS.SUB_ACCOUNT_ID]: matchingSubAccount.name,
                [GLOBAL_FILTER_KEYS.SITE_ID]: matchingSite.name,
              },
            };
          }
        }
        return {
          id: {
            [GLOBAL_FILTER_KEYS.ACCOUNT_ID]: account.id,
          },
          name: {
            [GLOBAL_FILTER_KEYS.ACCOUNT_ID]: account.name,
          },
        };
      }
      for (const subAccount of account.subAccounts) {
        if (!!subAccountId && subAccount.id !== subAccountId) continue;
        if (!siteId) {
          return {
            id: {
              [GLOBAL_FILTER_KEYS.ACCOUNT_ID]: account.id,
              [GLOBAL_FILTER_KEYS.SUB_ACCOUNT_ID]: subAccount.id,
            },
            name: {
              [GLOBAL_FILTER_KEYS.ACCOUNT_ID]: account.name,
              [GLOBAL_FILTER_KEYS.SUB_ACCOUNT_ID]: subAccount.name,
            },
          };
        }
        for (const site of subAccount.sites) {
          if (!!siteId && site.id !== siteId) continue;
          return {
            id: {
              [GLOBAL_FILTER_KEYS.ACCOUNT_ID]: account.id,
              [GLOBAL_FILTER_KEYS.SUB_ACCOUNT_ID]: subAccount.id,
              [GLOBAL_FILTER_KEYS.SITE_ID]: site.id,
            },
            name: {
              [GLOBAL_FILTER_KEYS.ACCOUNT_ID]: account.name,
              [GLOBAL_FILTER_KEYS.SUB_ACCOUNT_ID]: subAccount.name,
              [GLOBAL_FILTER_KEYS.SITE_ID]: site.name,
            },
          };
        }
      }
    }
  }
  return null;
};

const searchSocialAnalytics = (hierarchy, filters) => {
  let {
    [GLOBAL_FILTER_KEYS.ACCOUNT_ID]: accountId = "",
    [GLOBAL_FILTER_KEYS.SUB_ACCOUNT_ID]: subAccountId = "",
    [GLOBAL_FILTER_KEYS.CLIENT_ID]: clientId = "",
  } = filters || {};
  if (!!accountId && !!hierarchy) {
    for (const account of hierarchy) {
      if (!!accountId && account.id !== accountId) continue;
      if (!subAccountId) {
        if (!!clientId) {
          const subAccount = account.subAccounts?.find((item) =>
            item.clients?.some((client) => client?.id === clientId)
          );
          if (!!subAccount) {
            const client = subAccount?.clients?.find((client) => client?.id === clientId);
            if (!!client) {
              return {
                id: {
                  [GLOBAL_FILTER_KEYS.ACCOUNT_ID]: account.id,
                  [GLOBAL_FILTER_KEYS.SUB_ACCOUNT_ID]: subAccount.id,
                  [GLOBAL_FILTER_KEYS.CLIENT_ID]: client.id,
                },
                name: {
                  [GLOBAL_FILTER_KEYS.ACCOUNT_ID]: account.name,
                  [GLOBAL_FILTER_KEYS.SUB_ACCOUNT_ID]: subAccount.name,
                  [GLOBAL_FILTER_KEYS.CLIENT_ID]: client.name,
                },
              };
            }
          }
        }
        return {
          id: {
            [GLOBAL_FILTER_KEYS.ACCOUNT_ID]: account.id,
          },
          name: {
            [GLOBAL_FILTER_KEYS.ACCOUNT_ID]: account.name,
          },
        };
      }
      for (const subAccount of account.subAccounts) {
        if (!!subAccountId && subAccount.id !== subAccountId) continue;
        if (!clientId) {
          return {
            id: {
              [GLOBAL_FILTER_KEYS.ACCOUNT_ID]: account.id,
              [GLOBAL_FILTER_KEYS.SUB_ACCOUNT_ID]: subAccount.id,
            },
            name: {
              [GLOBAL_FILTER_KEYS.ACCOUNT_ID]: account.name,
              [GLOBAL_FILTER_KEYS.SUB_ACCOUNT_ID]: subAccount.name,
            },
          };
        }
        for (const client of subAccount.clients) {
          if (!!clientId && client.id !== clientId) continue;
          return {
            id: {
              [GLOBAL_FILTER_KEYS.ACCOUNT_ID]: account.id,
              [GLOBAL_FILTER_KEYS.SUB_ACCOUNT_ID]: subAccount.id,
              [GLOBAL_FILTER_KEYS.CLIENT_ID]: client.id,
            },
            name: {
              [GLOBAL_FILTER_KEYS.ACCOUNT_ID]: account.name,
              [GLOBAL_FILTER_KEYS.SUB_ACCOUNT_ID]: subAccount.name,
              [GLOBAL_FILTER_KEYS.CLIENT_ID]: client.name,
            },
          };
        }
      }
    }
  }
  return null;
};

const searchPredictiveAnalytics = (hierarchy, filters) => {
  let {
    [GLOBAL_FILTER_KEYS.ACCOUNT_ID]: accountId = "",
    [GLOBAL_FILTER_KEYS.SUB_ACCOUNT_ID]: subAccountId = "",
    [GLOBAL_FILTER_KEYS.CLIENT_ID]: clientId = "",
    [GLOBAL_FILTER_KEYS.CAMPAIGN_ID]: campaignId = "",
    [GLOBAL_FILTER_KEYS.JOB_GROUP_ID]: jobgroupId = "",
  } = filters || {};
  if (!!accountId && !!hierarchy) {
    for (const account of hierarchy) {
      if (!!accountId && account.id !== accountId) continue;
      if (!subAccountId) {
        if (!!clientId) {
          let matchingSubAccount,
            matchingClient,
            matchingAgency,
            matchingCampaign,
            matchingJobGroup;
          for (const hierarchyItem of hierarchy) {
            matchingSubAccount = hierarchyItem?.subAccounts?.find((subAccount) =>
              subAccount?.clients?.some((client) => client?.id === clientId)
            );
            if (!!matchingSubAccount) {
              matchingClient = matchingSubAccount?.clients?.find(
                (client) => client?.id === clientId
              );
              if (matchingClient) {
                matchingAgency = matchingClient?.agencyId;
                matchingCampaign = matchingClient?.campaigns?.find(
                  (campaign) => campaign?.id === campaignId
                );
                matchingJobGroup = matchingCampaign?.jobGroups?.find(
                  (jobGroup) => jobGroup?.id === jobgroupId
                );
              }
              break;
            }
          }
          if (!!matchingSubAccount && !!matchingClient) {
            return {
              id: {
                [GLOBAL_FILTER_KEYS.ACCOUNT_ID]: account.id,
                [GLOBAL_FILTER_KEYS.SUB_ACCOUNT_ID]: matchingSubAccount.id,
                [GLOBAL_FILTER_KEYS.CLIENT_ID]: matchingClient.id,
                [GLOBAL_FILTER_KEYS.AGENCY_ID]: matchingSubAccount?.agencyId,
                [GLOBAL_FILTER_KEYS.CAMPAIGN_ID]: matchingCampaign?.id,
                [GLOBAL_FILTER_KEYS.JOB_GROUP_ID]: matchingJobGroup?.id,
              },
              name: {
                [GLOBAL_FILTER_KEYS.ACCOUNT_ID]: account.name,
                [GLOBAL_FILTER_KEYS.SUB_ACCOUNT_ID]: matchingSubAccount?.name,
                [GLOBAL_FILTER_KEYS.CLIENT_ID]: matchingClient.name,
                [GLOBAL_FILTER_KEYS.AGENCY_ID]: matchingAgency?.name,
                [GLOBAL_FILTER_KEYS.CAMPAIGN_ID]: matchingCampaign?.name,
                [GLOBAL_FILTER_KEYS.JOB_GROUP_ID]: matchingJobGroup?.name,
              },
            };
          }
        }
        return {
          id: {
            [GLOBAL_FILTER_KEYS.ACCOUNT_ID]: account.id,
          },
          name: {
            [GLOBAL_FILTER_KEYS.ACCOUNT_ID]: account.name,
          },
        };
      }
      for (const subAccount of account.subAccounts) {
        if (!!subAccountId && subAccount.id !== subAccountId) continue;
        if (!clientId) {
          return {
            id: {
              [GLOBAL_FILTER_KEYS.ACCOUNT_ID]: account.id,
              [GLOBAL_FILTER_KEYS.SUB_ACCOUNT_ID]: subAccount.id,
            },
            name: {
              [GLOBAL_FILTER_KEYS.ACCOUNT_ID]: account.name,
              [GLOBAL_FILTER_KEYS.SUB_ACCOUNT_ID]: subAccount.name,
            },
          };
        }
        for (const client of subAccount.clients) {
          if (!!clientId && client.id !== clientId) continue;
          if (!campaignId) {
            return {
              id: {
                [GLOBAL_FILTER_KEYS.ACCOUNT_ID]: account.id,
                [GLOBAL_FILTER_KEYS.SUB_ACCOUNT_ID]: subAccount.id,
                [GLOBAL_FILTER_KEYS.CLIENT_ID]: client.id,
                [GLOBAL_FILTER_KEYS.AGENCY_ID]: client.agencyId,
              },
              name: {
                [GLOBAL_FILTER_KEYS.ACCOUNT_ID]: account.name,
                [GLOBAL_FILTER_KEYS.SUB_ACCOUNT_ID]: subAccount.name,
                [GLOBAL_FILTER_KEYS.CLIENT_ID]: client.name,
              },
            };
          }
        }
      }
    }
  }
  return null;
};

const searchChatbotAnalytics = (hierarchy, filters) => {
  let {
    [GLOBAL_FILTER_KEYS.ACCOUNT_ID]: accountId = "",
    [GLOBAL_FILTER_KEYS.SUB_ACCOUNT_ID]: subAccountId = "",
    [GLOBAL_FILTER_KEYS.SITE_ID]: siteId = "",
  } = filters || {};
  if (!!accountId && !!hierarchy) {
    for (const account of hierarchy) {
      if (!!accountId && account.id !== accountId) continue;
      if (!subAccountId) {
        return {
          id: {
            [GLOBAL_FILTER_KEYS.ACCOUNT_ID]: account.id,
          },
          name: {
            [GLOBAL_FILTER_KEYS.ACCOUNT_ID]: account.name,
          },
        };
      }
      for (const subAccount of account.subAccounts) {
        if (!!subAccountId && subAccount.id !== subAccountId) continue;
        if (!siteId) {
          return {
            id: {
              [GLOBAL_FILTER_KEYS.ACCOUNT_ID]: account.id,
              [GLOBAL_FILTER_KEYS.SUB_ACCOUNT_ID]: subAccount.id,
            },
            name: {
              [GLOBAL_FILTER_KEYS.ACCOUNT_ID]: account.name,
              [GLOBAL_FILTER_KEYS.SUB_ACCOUNT_ID]: subAccount.name,
            },
          };
        }
      }
    }
  }
  return null;
};

export const searchHierarchyData = (hierarchy, filters, product = PROGRAMMATIC_IDENTIFIERS) => {
  if (!product?.productKey || !hierarchy) return [];

  const hierarchyData = hierarchy[product.productKey];

  switch (product.productKey) {
    case PROGRAMMATIC_IDENTIFIERS.productKey:
    case MARKET_INSIGHTS_IDENTIFIERS.productKey:
    case COMPETITOR_INSIGHTS_IDENTIFIERS.productKey: {
      return searchProgrammatic(hierarchyData, filters);
    }
    case REPORTS_IDENTIFIERS.productKey: {
      if (
        window.location.pathname.startsWith(
          `/${REPORTS_ROUTE_IDENTIFIER}/${CAREER_SITE_ROUTE_IDENTIFIER}`
        )
      ) {
        return searchCareerSites(hierarchy[CAREER_SITE_IDENTIFIERS.productKey], filters);
      }
      if (
        window.location.pathname.startsWith(`/${REPORTS_ROUTE_IDENTIFIER}/${CRM_ROUTE_IDENTIFIER}`)
      ) {
        return searchCRM(hierarchy[CRM_IDENTIFIERS.productKey], filters);
      }
      if (
        window.location.pathname.startsWith(
          `/${REPORTS_ROUTE_IDENTIFIER}/${SOCIAL_ANALYTICS_ROUTE_IDENTIFIER}`
        )
      ) {
        return searchSocialAnalytics(hierarchy[SOCIAL_ANALYTICS_IDENTIFIERS.productKey], filters);
      }
      return searchProgrammatic(hierarchyData, filters);
    }
    case CAREER_SITE_IDENTIFIERS.productKey:
      return searchCareerSites(hierarchyData, filters);
    case CRM_IDENTIFIERS.productKey:
      return searchCRM(hierarchyData, filters);
    case OVERVIEW_IDENTIFIERS.productKey:
      return searchUnifiedView(hierarchyData, filters);
    case JOB_SITE_IDENTIFIERS.productKey:
      return searchJobSite(hierarchyData, filters);
    case SOCIAL_ANALYTICS_IDENTIFIERS.productKey:
      return searchSocialAnalytics(hierarchyData, filters);
    case PREDICTIVE_ANALYTICS_IDENTIFIERS.productKey:
      return searchPredictiveAnalytics(hierarchyData, filters);
    case CHATBOT_ANALYTICS_IDENTIFIERS.productKey:
      return searchChatbotAnalytics(hierarchyData, filters);
    default:
      return [];
  }
};

export const getSelectedEntityName = (hierarchy, filters, product) => {
  if (!hierarchy || !filters || !product) return "";
  const searchResults = searchHierarchyData(hierarchy, filters, product);
  if (!searchResults) return "";
  let entityName = "",
    entityType = "";
  switch (product.productKey) {
    case PROGRAMMATIC_IDENTIFIERS.productKey:
    case MARKET_INSIGHTS_IDENTIFIERS.productKey:
    case COMPETITOR_INSIGHTS_IDENTIFIERS.productKey:
    case REPORTS_IDENTIFIERS.productKey: {
      entityName =
        searchResults.name[GLOBAL_FILTER_KEYS.JOB_GROUP_ID] ||
        searchResults.name[GLOBAL_FILTER_KEYS.CAMPAIGN_ID] ||
        searchResults.name[GLOBAL_FILTER_KEYS.CLIENT_ID] ||
        searchResults.name[GLOBAL_FILTER_KEYS.SUB_ACCOUNT_ID] ||
        searchResults.name[GLOBAL_FILTER_KEYS.ACCOUNT_ID] ||
        "";
      entityType = !!searchResults.name[GLOBAL_FILTER_KEYS.JOB_GROUP_ID]
        ? "Job Group"
        : !!searchResults.name[GLOBAL_FILTER_KEYS.CAMPAIGN_ID]
          ? "Campaign"
          : !!searchResults.name[GLOBAL_FILTER_KEYS.CLIENT_ID]
            ? "Client"
            : !!searchResults.name[GLOBAL_FILTER_KEYS.SUB_ACCOUNT_ID]
              ? "Sub Account"
              : !!searchResults.name[GLOBAL_FILTER_KEYS.ACCOUNT_ID]
                ? "Account"
                : "";
      break;
    }
    case CAREER_SITE_IDENTIFIERS.productKey:
      entityName =
        searchResults.name[GLOBAL_FILTER_KEYS.SITE_ID] ||
        searchResults.name[GLOBAL_FILTER_KEYS.SUB_ACCOUNT_ID] ||
        searchResults.name[GLOBAL_FILTER_KEYS.ACCOUNT_ID] ||
        "";
      entityType = !!searchResults.name[GLOBAL_FILTER_KEYS.SITE_ID]
        ? "Site"
        : !!searchResults.name[GLOBAL_FILTER_KEYS.SUB_ACCOUNT_ID]
          ? "Sub Account"
          : !!searchResults.name[GLOBAL_FILTER_KEYS.ACCOUNT_ID]
            ? "Account"
            : "";
      break;
    case CRM_IDENTIFIERS.productKey:
      entityName =
        searchResults.name[GLOBAL_FILTER_KEYS.SUB_ACCOUNT_ID] ||
        searchResults.name[GLOBAL_FILTER_KEYS.ACCOUNT_ID] ||
        "";
      entityType = !!searchResults.name[GLOBAL_FILTER_KEYS.SUB_ACCOUNT_ID]
        ? "Sub Account"
        : !!searchResults.name[GLOBAL_FILTER_KEYS.ACCOUNT_ID]
          ? "Account"
          : "";
      break;
    case OVERVIEW_IDENTIFIERS.productKey:
      entityName =
        searchResults.name[GLOBAL_FILTER_KEYS.SUB_ACCOUNT_ID] ||
        searchResults.name[GLOBAL_FILTER_KEYS.ACCOUNT_ID] ||
        "";
      entityType = !!searchResults.name[GLOBAL_FILTER_KEYS.SUB_ACCOUNT_ID]
        ? "Sub Account"
        : !!searchResults.name[GLOBAL_FILTER_KEYS.ACCOUNT_ID]
          ? "Account"
          : "";
      break;
    case JOB_SITE_IDENTIFIERS.productKey:
      entityName =
        searchResults.name[GLOBAL_FILTER_KEYS.SITE_ID] ||
        searchResults.name[GLOBAL_FILTER_KEYS.SUB_ACCOUNT_ID] ||
        searchResults.name[GLOBAL_FILTER_KEYS.ACCOUNT_ID] ||
        "";
      entityType = !!searchResults.name[GLOBAL_FILTER_KEYS.SITE_ID]
        ? "Site"
        : !!searchResults.name[GLOBAL_FILTER_KEYS.SUB_ACCOUNT_ID]
          ? "Sub Account"
          : !!searchResults.name[GLOBAL_FILTER_KEYS.ACCOUNT_ID]
            ? "Account"
            : "";
      break;
    case SOCIAL_ANALYTICS_IDENTIFIERS.productKey:
      entityName =
        searchResults.name[GLOBAL_FILTER_KEYS.CLIENT_ID] ||
        searchResults.name[GLOBAL_FILTER_KEYS.SUB_ACCOUNT_ID] ||
        searchResults.name[GLOBAL_FILTER_KEYS.ACCOUNT_ID] ||
        "";
      entityType = !!searchResults.name[GLOBAL_FILTER_KEYS.CLIENT_ID]
        ? "Client"
        : !!searchResults.name[GLOBAL_FILTER_KEYS.SUB_ACCOUNT_ID]
          ? "Sub Account"
          : !!searchResults.name[GLOBAL_FILTER_KEYS.ACCOUNT_ID]
            ? "Account"
            : "";
      break;
    case PREDICTIVE_ANALYTICS_IDENTIFIERS.productKey:
      entityName =
        searchResults.name[GLOBAL_FILTER_KEYS.JOB_GROUP_ID] ||
        searchResults.name[GLOBAL_FILTER_KEYS.CAMPAIGN_ID] ||
        searchResults.name[GLOBAL_FILTER_KEYS.CLIENT_ID] ||
        searchResults.name[GLOBAL_FILTER_KEYS.SUB_ACCOUNT_ID] ||
        searchResults.name[GLOBAL_FILTER_KEYS.ACCOUNT_ID] ||
        "";
      entityType = !!searchResults.name[GLOBAL_FILTER_KEYS.JOB_GROUP_ID]
        ? "Job Group"
        : !!searchResults.name[GLOBAL_FILTER_KEYS.CAMPAIGN_ID]
          ? "Campaign"
          : !!searchResults.name[GLOBAL_FILTER_KEYS.CLIENT_ID]
            ? "Client"
            : !!searchResults.name[GLOBAL_FILTER_KEYS.SUB_ACCOUNT_ID]
              ? "Sub Account"
              : !!searchResults.name[GLOBAL_FILTER_KEYS.ACCOUNT_ID]
                ? "Account"
                : "";
      break;
    case CHATBOT_ANALYTICS_IDENTIFIERS.productKey:
      entityName =
        searchResults.name[GLOBAL_FILTER_KEYS.SUB_ACCOUNT_ID] ||
        searchResults.name[GLOBAL_FILTER_KEYS.ACCOUNT_ID] ||
        "";
      entityType = !!searchResults.name[GLOBAL_FILTER_KEYS.SUB_ACCOUNT_ID]
        ? "Sub Account"
        : !!searchResults.name[GLOBAL_FILTER_KEYS.ACCOUNT_ID]
          ? "Account"
          : "";
      break;
    default:
      entityName = "";
      entityType = "";
  }
  return { name: entityName, type: entityType };
};

export const searchHierarchyAcrossProducts = (hierarchy, filters) => {
  const results = searchHierarchyData(hierarchy, filters, PROGRAMMATIC_IDENTIFIERS);
  if (!results) {
    const results = searchHierarchyData(hierarchy, filters, CAREER_SITE_IDENTIFIERS);
    if (!results) {
      const results = searchHierarchyData(hierarchy, filters, CRM_IDENTIFIERS);
      if (!results) {
        const results = searchHierarchyData(hierarchy, filters, OVERVIEW_IDENTIFIERS);
        if (!results) {
          return null;
        }
        return results;
      }
      return results;
    }
    return results;
  }
  return results;
};
