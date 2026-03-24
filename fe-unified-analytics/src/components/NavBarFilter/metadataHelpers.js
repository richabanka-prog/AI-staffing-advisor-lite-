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
} from "../../constants/AppConstants";
import {
  CAREER_SITE_ROUTE_IDENTIFIER,
  CRM_ROUTE_IDENTIFIER,
  PROGRAMMATIC_REPORT_ROUTE_IDENTIFIER,
  REPORTS_ROUTE_IDENTIFIER,
  SOCIAL_ANALYTICS_ROUTE_IDENTIFIER,
} from "../../constants/AppRoutes";
import { DROPDOWN_ENTITY } from "./helpers";

const getProgrammaticMetadata = ({
  accountOptions,
  subAccountOptions,
  clientOptions,
  campaignOptions,
  jobGroupOptions,
  setNavFilters,
  setSearchValue,
  setCurrentEntity,
  navFilters,
}) => {
  return {
    [GLOBAL_FILTER_KEYS.ACCOUNT_ID]: {
      title: DROPDOWN_ENTITY.ACCOUNTS,
      count: accountOptions?.length || 0,
      options: accountOptions,
      selected: navFilters[GLOBAL_FILTER_KEYS.ACCOUNT_ID],
      onSelect: (opt) => {
        setNavFilters({
          [GLOBAL_FILTER_KEYS.ACCOUNT_ID]: opt,
          [GLOBAL_FILTER_KEYS.SUB_ACCOUNT_ID]: "",
          [GLOBAL_FILTER_KEYS.CLIENT_ID]: "",
          [GLOBAL_FILTER_KEYS.CAMPAIGN_ID]: "",
          [GLOBAL_FILTER_KEYS.JOB_GROUP_ID]: "",
        });
        setSearchValue("");
        if (!!opt) {
          setCurrentEntity(GLOBAL_FILTER_KEYS.SUB_ACCOUNT_ID);
        }
      },
    },
    [GLOBAL_FILTER_KEYS.SUB_ACCOUNT_ID]: {
      title: DROPDOWN_ENTITY.SUB_ACCOUNTS,
      count: subAccountOptions?.length || 0,
      options: subAccountOptions,
      selected: navFilters[GLOBAL_FILTER_KEYS.SUB_ACCOUNT_ID],
      back: GLOBAL_FILTER_KEYS.ACCOUNT_ID,
      onSelect: (opt) => {
        setNavFilters((nf) => ({
          ...nf,
          [GLOBAL_FILTER_KEYS.SUB_ACCOUNT_ID]: opt,
          [GLOBAL_FILTER_KEYS.CLIENT_ID]: "",
          [GLOBAL_FILTER_KEYS.CAMPAIGN_ID]: "",
          [GLOBAL_FILTER_KEYS.JOB_GROUP_ID]: "",
        }));
        setSearchValue("");
        if (!!opt) {
          setCurrentEntity(GLOBAL_FILTER_KEYS.CLIENT_ID);
        }
      },
      onBack: () => {
        setSearchValue("");
        setCurrentEntity(GLOBAL_FILTER_KEYS.ACCOUNT_ID);
        setNavFilters((nf) => ({
          ...nf,
          [GLOBAL_FILTER_KEYS.SUB_ACCOUNT_ID]: "",
          [GLOBAL_FILTER_KEYS.CLIENT_ID]: "",
          [GLOBAL_FILTER_KEYS.CAMPAIGN_ID]: "",
          [GLOBAL_FILTER_KEYS.JOB_GROUP_ID]: "",
        }));
      },
    },
    [GLOBAL_FILTER_KEYS.CLIENT_ID]: {
      title: DROPDOWN_ENTITY.CLIENT,
      count: clientOptions?.length || 0,
      options: clientOptions,
      selected: navFilters[GLOBAL_FILTER_KEYS.CLIENT_ID],
      back: GLOBAL_FILTER_KEYS.SUB_ACCOUNT_ID,
      onSelect: (opt) => {
        setNavFilters((nf) => ({
          ...nf,
          [GLOBAL_FILTER_KEYS.CLIENT_ID]: opt,
          [GLOBAL_FILTER_KEYS.CAMPAIGN_ID]: "",
          [GLOBAL_FILTER_KEYS.JOB_GROUP_ID]: "",
        }));
        setSearchValue("");
        if (!!opt) {
          setCurrentEntity(GLOBAL_FILTER_KEYS.CAMPAIGN_ID);
        }
      },
      onBack: () => {
        setSearchValue("");
        setCurrentEntity(GLOBAL_FILTER_KEYS.SUB_ACCOUNT_ID);
        setNavFilters((nf) => ({
          ...nf,
          [GLOBAL_FILTER_KEYS.CLIENT_ID]: "",
          [GLOBAL_FILTER_KEYS.CAMPAIGN_ID]: "",
          [GLOBAL_FILTER_KEYS.JOB_GROUP_ID]: "",
        }));
      },
    },
    [GLOBAL_FILTER_KEYS.CAMPAIGN_ID]: {
      title: DROPDOWN_ENTITY.CAMPAIGN,
      count: campaignOptions?.length || 0,
      options: campaignOptions,
      selected: navFilters[GLOBAL_FILTER_KEYS.CAMPAIGN_ID],
      back: GLOBAL_FILTER_KEYS.CLIENT_ID,
      onSelect: (opt) => {
        setNavFilters((nf) => ({
          ...nf,
          [GLOBAL_FILTER_KEYS.CAMPAIGN_ID]: opt,
          [GLOBAL_FILTER_KEYS.JOB_GROUP_ID]: "",
        }));
        setSearchValue("");
        if (!!opt) {
          setCurrentEntity(GLOBAL_FILTER_KEYS.JOB_GROUP_ID);
        }
      },
      onBack: () => {
        setSearchValue("");
        setCurrentEntity(GLOBAL_FILTER_KEYS.CLIENT_ID);
        setNavFilters((nf) => ({
          ...nf,
          [GLOBAL_FILTER_KEYS.CAMPAIGN_ID]: "",
          [GLOBAL_FILTER_KEYS.JOB_GROUP_ID]: "",
        }));
      },
    },
    [GLOBAL_FILTER_KEYS.JOB_GROUP_ID]: {
      title: DROPDOWN_ENTITY.JOB_GROUP,
      count: jobGroupOptions?.length || 0,
      options: jobGroupOptions,
      selected: navFilters[GLOBAL_FILTER_KEYS.JOB_GROUP_ID],
      back: GLOBAL_FILTER_KEYS.CAMPAIGN_ID,
      onSelect: (opt) => {
        setNavFilters((nf) => ({
          ...nf,
          [GLOBAL_FILTER_KEYS.JOB_GROUP_ID]: opt,
        }));
        setSearchValue("");
      },
      onBack: () => {
        setSearchValue("");
        setCurrentEntity(GLOBAL_FILTER_KEYS.CAMPAIGN_ID);
        setNavFilters((nf) => ({
          ...nf,
          [GLOBAL_FILTER_KEYS.JOB_GROUP_ID]: "",
        }));
      },
    },
  };
};

const getReportsMetadata = ({
  accountOptions,
  subAccountOptions,
  clientOptions,
  campaignOptions,
  jobGroupOptions,
  siteOptions,
  setNavFilters,
  setSearchValue,
  setCurrentEntity,
  navFilters,
  location,
}) => {
  if (location.pathname.startsWith(PROGRAMMATIC_REPORT_ROUTE_IDENTIFIER)) {
    return getProgrammaticMetadata({
      accountOptions,
      subAccountOptions,
      clientOptions,
      campaignOptions,
      jobGroupOptions,
      setNavFilters,
      setSearchValue,
      setCurrentEntity,
      navFilters,
    });
  }
  if (
    location.pathname.startsWith(`/${REPORTS_ROUTE_IDENTIFIER}/${CAREER_SITE_ROUTE_IDENTIFIER}`)
  ) {
    return getCareerSiteMetadata({
      accountOptions,
      subAccountOptions,
      siteOptions,
      setNavFilters,
      setSearchValue,
      setCurrentEntity,
      navFilters,
    });
  }
  if (location.pathname.startsWith(`/${REPORTS_ROUTE_IDENTIFIER}/${CRM_ROUTE_IDENTIFIER}`)) {
    return getCRMMetadata({
      accountOptions,
      subAccountOptions,
      setNavFilters,
      setSearchValue,
      setCurrentEntity,
      navFilters,
    });
  }
  if (
    location.pathname.startsWith(
      `/${REPORTS_ROUTE_IDENTIFIER}/${SOCIAL_ANALYTICS_ROUTE_IDENTIFIER}`
    )
  ) {
    return getSocialAnalyticsMetadata({
      accountOptions,
      subAccountOptions,
      clientOptions,
      setNavFilters,
      setSearchValue,
      setCurrentEntity,
      navFilters,
    });
  }
  return getProgrammaticMetadata({
    accountOptions,
    subAccountOptions,
    clientOptions,
    campaignOptions,
    jobGroupOptions,
    setNavFilters,
    setSearchValue,
    setCurrentEntity,
    navFilters,
  });
};

const getCareerSiteMetadata = ({
  accountOptions,
  subAccountOptions,
  siteOptions,
  setNavFilters,
  setSearchValue,
  setCurrentEntity,
  navFilters,
}) => {
  return {
    [GLOBAL_FILTER_KEYS.ACCOUNT_ID]: {
      title: DROPDOWN_ENTITY.ACCOUNTS,
      count: accountOptions?.length || 0,
      options: accountOptions,
      selected: navFilters[GLOBAL_FILTER_KEYS.ACCOUNT_ID],
      onSelect: (opt) => {
        setNavFilters({
          [GLOBAL_FILTER_KEYS.ACCOUNT_ID]: opt,
          [GLOBAL_FILTER_KEYS.SUB_ACCOUNT_ID]: "",
          [GLOBAL_FILTER_KEYS.SITE_ID]: "",
        });
        setSearchValue("");
        if (!!opt) {
          setCurrentEntity(GLOBAL_FILTER_KEYS.SUB_ACCOUNT_ID);
        }
      },
    },
    [GLOBAL_FILTER_KEYS.SUB_ACCOUNT_ID]: {
      title: DROPDOWN_ENTITY.SUB_ACCOUNTS,
      count: subAccountOptions?.length || 0,
      options: subAccountOptions,
      selected: navFilters[GLOBAL_FILTER_KEYS.SUB_ACCOUNT_ID],
      back: GLOBAL_FILTER_KEYS.ACCOUNT_ID,
      onSelect: (opt) => {
        setNavFilters((nf) => ({
          ...nf,
          [GLOBAL_FILTER_KEYS.SUB_ACCOUNT_ID]: opt,
          [GLOBAL_FILTER_KEYS.SITE_ID]: "",
        }));
        setSearchValue("");
        if (!!opt) {
          setCurrentEntity(GLOBAL_FILTER_KEYS.SITE_ID);
        }
      },
      onBack: () => {
        setSearchValue("");
        setCurrentEntity(GLOBAL_FILTER_KEYS.ACCOUNT_ID);
        setNavFilters((nf) => ({
          ...nf,
          [GLOBAL_FILTER_KEYS.SUB_ACCOUNT_ID]: "",
          [GLOBAL_FILTER_KEYS.SITE_ID]: "",
        }));
      },
    },
    [GLOBAL_FILTER_KEYS.SITE_ID]: {
      title: DROPDOWN_ENTITY.SITES,
      count: siteOptions?.length || 0,
      options: siteOptions,
      selected: navFilters[GLOBAL_FILTER_KEYS.SITE_ID],
      back: GLOBAL_FILTER_KEYS.SUB_ACCOUNT_ID,
      onSelect: (opt) => {
        setNavFilters((nf) => ({
          ...nf,
          [GLOBAL_FILTER_KEYS.SITE_ID]: opt,
        }));
        setSearchValue("");
      },
      onBack: () => {
        setSearchValue("");
        setCurrentEntity(GLOBAL_FILTER_KEYS.SUB_ACCOUNT_ID);
        setNavFilters((nf) => ({
          ...nf,
          [GLOBAL_FILTER_KEYS.SITE_ID]: "",
        }));
      },
    },
  };
};

const getCRMMetadata = ({
  accountOptions,
  subAccountOptions,
  setNavFilters,
  setSearchValue,
  setCurrentEntity,
  navFilters,
}) => {
  return {
    [GLOBAL_FILTER_KEYS.ACCOUNT_ID]: {
      title: DROPDOWN_ENTITY.ACCOUNTS,
      count: accountOptions?.length || 0,
      options: accountOptions,
      selected: navFilters[GLOBAL_FILTER_KEYS.ACCOUNT_ID],
      onSelect: (opt) => {
        setNavFilters({
          [GLOBAL_FILTER_KEYS.ACCOUNT_ID]: opt,
          [GLOBAL_FILTER_KEYS.SUB_ACCOUNT_ID]: "",
        });
        setSearchValue("");
        if (!!opt) {
          setCurrentEntity(GLOBAL_FILTER_KEYS.SUB_ACCOUNT_ID);
        }
      },
    },
    [GLOBAL_FILTER_KEYS.SUB_ACCOUNT_ID]: {
      title: DROPDOWN_ENTITY.SUB_ACCOUNTS,
      count: subAccountOptions?.length || 0,
      options: subAccountOptions,
      selected: navFilters[GLOBAL_FILTER_KEYS.SUB_ACCOUNT_ID],
      back: GLOBAL_FILTER_KEYS.ACCOUNT_ID,
      onSelect: (opt) => {
        setNavFilters((nf) => ({
          ...nf,
          [GLOBAL_FILTER_KEYS.SUB_ACCOUNT_ID]: opt,
        }));
        setSearchValue("");
        if (!!opt) {
          setCurrentEntity(GLOBAL_FILTER_KEYS.SUB_ACCOUNT_ID);
        }
      },
      onBack: () => {
        setSearchValue("");
        setCurrentEntity(GLOBAL_FILTER_KEYS.ACCOUNT_ID);
        setNavFilters((nf) => ({
          ...nf,
          [GLOBAL_FILTER_KEYS.SUB_ACCOUNT_ID]: "",
        }));
      },
    },
  };
};

const getJobSiteMetaData = ({
  accountOptions,
  subAccountOptions,
  siteOptions,
  setNavFilters,
  setSearchValue,
  setCurrentEntity,
  navFilters,
}) => {
  return {
    [GLOBAL_FILTER_KEYS.ACCOUNT_ID]: {
      title: DROPDOWN_ENTITY.ACCOUNTS,
      count: accountOptions?.length || 0,
      options: accountOptions,
      selected: navFilters[GLOBAL_FILTER_KEYS.ACCOUNT_ID],
      onSelect: (opt) => {
        setNavFilters({
          [GLOBAL_FILTER_KEYS.ACCOUNT_ID]: opt,
          [GLOBAL_FILTER_KEYS.SUB_ACCOUNT_ID]: "",
          [GLOBAL_FILTER_KEYS.SITE_ID]: "",
        });
        setSearchValue("");
        if (!!opt) {
          setCurrentEntity(GLOBAL_FILTER_KEYS.SUB_ACCOUNT_ID);
        }
      },
    },
    [GLOBAL_FILTER_KEYS.SUB_ACCOUNT_ID]: {
      title: DROPDOWN_ENTITY.SUB_ACCOUNTS,
      count: subAccountOptions?.length || 0,
      options: subAccountOptions,
      selected: navFilters[GLOBAL_FILTER_KEYS.SUB_ACCOUNT_ID],
      back: GLOBAL_FILTER_KEYS.ACCOUNT_ID,
      onSelect: (opt) => {
        setNavFilters((nf) => ({
          ...nf,
          [GLOBAL_FILTER_KEYS.SUB_ACCOUNT_ID]: opt,
          [GLOBAL_FILTER_KEYS.SITE_ID]: "",
        }));
        setSearchValue("");
        if (!!opt) {
          setCurrentEntity(GLOBAL_FILTER_KEYS.SITE_ID);
        }
      },
      onBack: () => {
        setSearchValue("");
        setCurrentEntity(GLOBAL_FILTER_KEYS.ACCOUNT_ID);
        setNavFilters((nf) => ({
          ...nf,
          [GLOBAL_FILTER_KEYS.SUB_ACCOUNT_ID]: "",
          [GLOBAL_FILTER_KEYS.SITE_ID]: "",
        }));
      },
    },
    [GLOBAL_FILTER_KEYS.SITE_ID]: {
      title: DROPDOWN_ENTITY.SITES,
      count: siteOptions?.length || 0,
      options: siteOptions,
      selected: navFilters[GLOBAL_FILTER_KEYS.SITE_ID],
      back: GLOBAL_FILTER_KEYS.SUB_ACCOUNT_ID,
      onSelect: (opt) => {
        setNavFilters((nf) => ({
          ...nf,
          [GLOBAL_FILTER_KEYS.SITE_ID]: opt,
        }));
        setSearchValue("");
      },
      onBack: () => {
        setSearchValue("");
        setCurrentEntity(GLOBAL_FILTER_KEYS.SUB_ACCOUNT_ID);
        setNavFilters((nf) => ({
          ...nf,
          [GLOBAL_FILTER_KEYS.SITE_ID]: "",
        }));
      },
    },
  };
};

const getUnifiedViewMetadata = ({
  accountOptions,
  subAccountOptions,
  setNavFilters,
  setSearchValue,
  setCurrentEntity,
  navFilters,
}) => {
  return {
    [GLOBAL_FILTER_KEYS.ACCOUNT_ID]: {
      title: DROPDOWN_ENTITY.ACCOUNTS,
      count: accountOptions?.length || 0,
      options: accountOptions,
      selected: navFilters[GLOBAL_FILTER_KEYS.ACCOUNT_ID],
      onSelect: (opt) => {
        setNavFilters({
          [GLOBAL_FILTER_KEYS.ACCOUNT_ID]: opt,
          [GLOBAL_FILTER_KEYS.SUB_ACCOUNT_ID]: "",
        });
        setSearchValue("");
        if (!!opt) {
          setCurrentEntity(GLOBAL_FILTER_KEYS.SUB_ACCOUNT_ID);
        }
      },
    },
    [GLOBAL_FILTER_KEYS.SUB_ACCOUNT_ID]: {
      title: DROPDOWN_ENTITY.SUB_ACCOUNTS,
      count: subAccountOptions?.length || 0,
      options: subAccountOptions,
      selected: navFilters[GLOBAL_FILTER_KEYS.SUB_ACCOUNT_ID],
      back: GLOBAL_FILTER_KEYS.ACCOUNT_ID,
      onSelect: (opt) => {
        setNavFilters((nf) => ({
          ...nf,
          [GLOBAL_FILTER_KEYS.SUB_ACCOUNT_ID]: opt,
        }));
        setSearchValue("");
        if (!!opt) {
          setCurrentEntity(GLOBAL_FILTER_KEYS.SUB_ACCOUNT_ID);
        }
      },
      onBack: () => {
        setSearchValue("");
        setCurrentEntity(GLOBAL_FILTER_KEYS.ACCOUNT_ID);
        setNavFilters((nf) => ({
          ...nf,
          [GLOBAL_FILTER_KEYS.SUB_ACCOUNT_ID]: "",
        }));
      },
    },
  };
};

const getSocialAnalyticsMetadata = ({
  accountOptions,
  subAccountOptions,
  clientOptions,
  setNavFilters,
  setSearchValue,
  setCurrentEntity,
  navFilters,
}) => {
  return {
    [GLOBAL_FILTER_KEYS.ACCOUNT_ID]: {
      title: DROPDOWN_ENTITY.ACCOUNTS,
      count: accountOptions?.length || 0,
      options: accountOptions,
      selected: navFilters[GLOBAL_FILTER_KEYS.ACCOUNT_ID],
      onSelect: (opt) => {
        setNavFilters({
          [GLOBAL_FILTER_KEYS.ACCOUNT_ID]: opt,
          [GLOBAL_FILTER_KEYS.SUB_ACCOUNT_ID]: "",
          [GLOBAL_FILTER_KEYS.SITE_ID]: "",
        });
        setSearchValue("");
        if (!!opt) {
          setCurrentEntity(GLOBAL_FILTER_KEYS.SUB_ACCOUNT_ID);
        }
      },
    },
    [GLOBAL_FILTER_KEYS.SUB_ACCOUNT_ID]: {
      title: DROPDOWN_ENTITY.SUB_ACCOUNTS,
      count: subAccountOptions?.length || 0,
      options: subAccountOptions,
      selected: navFilters[GLOBAL_FILTER_KEYS.SUB_ACCOUNT_ID],
      back: GLOBAL_FILTER_KEYS.ACCOUNT_ID,
      onSelect: (opt) => {
        setNavFilters((nf) => ({
          ...nf,
          [GLOBAL_FILTER_KEYS.SUB_ACCOUNT_ID]: opt,
          [GLOBAL_FILTER_KEYS.SITE_ID]: "",
        }));
        setSearchValue("");
        if (!!opt) {
          setCurrentEntity(GLOBAL_FILTER_KEYS.SITE_ID);
        }
      },
      onBack: () => {
        setSearchValue("");
        setCurrentEntity(GLOBAL_FILTER_KEYS.ACCOUNT_ID);
        setNavFilters((nf) => ({
          ...nf,
          [GLOBAL_FILTER_KEYS.SUB_ACCOUNT_ID]: "",
          [GLOBAL_FILTER_KEYS.SITE_ID]: "",
        }));
      },
    },
    [GLOBAL_FILTER_KEYS.CLIENT_ID]: {
      title: DROPDOWN_ENTITY.CLIENT,
      count: clientOptions?.length || 0,
      options: clientOptions,
      selected: navFilters[GLOBAL_FILTER_KEYS.CLIENT_ID],
      back: GLOBAL_FILTER_KEYS.SUB_ACCOUNT_ID,
      onSelect: (opt) => {
        setNavFilters((nf) => ({
          ...nf,
          [GLOBAL_FILTER_KEYS.CLIENT_ID]: opt,
        }));
        setSearchValue("");
      },
      onBack: () => {
        setSearchValue("");
        setCurrentEntity(GLOBAL_FILTER_KEYS.SUB_ACCOUNT_ID);
        setNavFilters((nf) => ({
          ...nf,
          [GLOBAL_FILTER_KEYS.CLIENT_ID]: "",
        }));
      },
    },
  };
};

const getPredictiveAnalyticsMetadata = ({
  accountOptions,
  subAccountOptions,
  clientOptions,
  setNavFilters,
  setSearchValue,
  setCurrentEntity,
  navFilters,
}) => {
  return {
    [GLOBAL_FILTER_KEYS.ACCOUNT_ID]: {
      title: DROPDOWN_ENTITY.ACCOUNTS,
      count: accountOptions?.length || 0,
      options: accountOptions,
      selected: navFilters[GLOBAL_FILTER_KEYS.ACCOUNT_ID],
      onSelect: (opt) => {
        setNavFilters({
          [GLOBAL_FILTER_KEYS.ACCOUNT_ID]: opt,
          [GLOBAL_FILTER_KEYS.SUB_ACCOUNT_ID]: "",
          [GLOBAL_FILTER_KEYS.CLIENT_ID]: "",
        });
        setSearchValue("");
        if (!!opt) {
          setCurrentEntity(GLOBAL_FILTER_KEYS.SUB_ACCOUNT_ID);
        }
      },
    },
    [GLOBAL_FILTER_KEYS.SUB_ACCOUNT_ID]: {
      title: DROPDOWN_ENTITY.SUB_ACCOUNTS,
      count: subAccountOptions?.length || 0,
      options: subAccountOptions,
      selected: navFilters[GLOBAL_FILTER_KEYS.SUB_ACCOUNT_ID],
      back: GLOBAL_FILTER_KEYS.ACCOUNT_ID,
      onSelect: (opt) => {
        setNavFilters((nf) => ({
          ...nf,
          [GLOBAL_FILTER_KEYS.SUB_ACCOUNT_ID]: opt,
          [GLOBAL_FILTER_KEYS.CLIENT_ID]: "",
        }));
        setSearchValue("");
        if (!!opt) {
          setCurrentEntity(GLOBAL_FILTER_KEYS.CLIENT_ID);
        }
      },
      onBack: () => {
        setSearchValue("");
        setCurrentEntity(GLOBAL_FILTER_KEYS.ACCOUNT_ID);
        setNavFilters((nf) => ({
          ...nf,
          [GLOBAL_FILTER_KEYS.SUB_ACCOUNT_ID]: "",
          [GLOBAL_FILTER_KEYS.CLIENT_ID]: "",
        }));
      },
    },
    [GLOBAL_FILTER_KEYS.CLIENT_ID]: {
      title: DROPDOWN_ENTITY.CLIENT,
      count: clientOptions?.length || 0,
      options: clientOptions,
      selected: navFilters[GLOBAL_FILTER_KEYS.CLIENT_ID],
      back: GLOBAL_FILTER_KEYS.SUB_ACCOUNT_ID,
      onSelect: (opt) => {
        setNavFilters((nf) => ({
          ...nf,
          [GLOBAL_FILTER_KEYS.CLIENT_ID]: opt,
        }));
        setSearchValue("");
        if (!!opt) {
          setCurrentEntity(GLOBAL_FILTER_KEYS.CAMPAIGN_ID);
        }
      },
      onBack: () => {
        setSearchValue("");
        setCurrentEntity(GLOBAL_FILTER_KEYS.SUB_ACCOUNT_ID);
        setNavFilters((nf) => ({
          ...nf,
          [GLOBAL_FILTER_KEYS.CLIENT_ID]: "",
        }));
      },
    },
  };
};

const getChatbotAnalyticsMetadata = ({
  accountOptions,
  subAccountOptions,
  setNavFilters,
  setSearchValue,
  setCurrentEntity,
  navFilters,
}) => {
  return {
    [GLOBAL_FILTER_KEYS.ACCOUNT_ID]: {
      title: DROPDOWN_ENTITY.ACCOUNTS,
      count: accountOptions?.length || 0,
      options: accountOptions,
      selected: navFilters[GLOBAL_FILTER_KEYS.ACCOUNT_ID],
      onSelect: (opt) => {
        setNavFilters({
          [GLOBAL_FILTER_KEYS.ACCOUNT_ID]: opt,
          [GLOBAL_FILTER_KEYS.SUB_ACCOUNT_ID]: "",
        });
        setSearchValue("");
        if (!!opt) {
          setCurrentEntity(GLOBAL_FILTER_KEYS.SUB_ACCOUNT_ID);
        }
      },
    },
    [GLOBAL_FILTER_KEYS.SUB_ACCOUNT_ID]: {
      title: DROPDOWN_ENTITY.SUB_ACCOUNTS,
      count: subAccountOptions?.length || 0,
      options: subAccountOptions,
      selected: navFilters[GLOBAL_FILTER_KEYS.SUB_ACCOUNT_ID],
      back: GLOBAL_FILTER_KEYS.ACCOUNT_ID,
      onSelect: (opt) => {
        setNavFilters((nf) => ({
          ...nf,
          [GLOBAL_FILTER_KEYS.SUB_ACCOUNT_ID]: opt,
        }));
        setSearchValue("");
        if (!!opt) {
          setCurrentEntity(GLOBAL_FILTER_KEYS.SUB_ACCOUNT_ID);
        }
      },
      onBack: () => {
        setSearchValue("");
        setCurrentEntity(GLOBAL_FILTER_KEYS.ACCOUNT_ID);
        setNavFilters((nf) => ({
          ...nf,
          [GLOBAL_FILTER_KEYS.SUB_ACCOUNT_ID]: "",
        }));
      },
    },
  };
};

export const getProductMetadata = ({
  product,
  clientOptions,
  campaignOptions,
  jobGroupOptions,
  accountOptions,
  subAccountOptions,
  siteOptions,
  setNavFilters,
  setSearchValue,
  setCurrentEntity,
  navFilters,
  location,
}) => {
  if (!product) return null;

  switch (product.productKey) {
    case PROGRAMMATIC_IDENTIFIERS.productKey:
    case MARKET_INSIGHTS_IDENTIFIERS.productKey:
    case COMPETITOR_INSIGHTS_IDENTIFIERS.productKey:
      return getProgrammaticMetadata({
        accountOptions,
        subAccountOptions,
        clientOptions,
        campaignOptions,
        jobGroupOptions,
        setNavFilters,
        setSearchValue,
        setCurrentEntity,
        navFilters,
      });
    case REPORTS_IDENTIFIERS.productKey:
      return getReportsMetadata({
        accountOptions,
        subAccountOptions,
        clientOptions,
        campaignOptions,
        jobGroupOptions,
        siteOptions,
        setNavFilters,
        setSearchValue,
        setCurrentEntity,
        navFilters,
        location,
      });
    case CAREER_SITE_IDENTIFIERS.productKey:
      return getCareerSiteMetadata({
        accountOptions,
        subAccountOptions,
        siteOptions,
        setNavFilters,
        setSearchValue,
        setCurrentEntity,
        navFilters,
      });
    case CRM_IDENTIFIERS.productKey:
      return getCRMMetadata({
        accountOptions,
        subAccountOptions,
        setNavFilters,
        setSearchValue,
        setCurrentEntity,
        navFilters,
      });
    case OVERVIEW_IDENTIFIERS.productKey:
      return getUnifiedViewMetadata({
        accountOptions,
        subAccountOptions,
        setNavFilters,
        setSearchValue,
        setCurrentEntity,
        navFilters,
      });
    case JOB_SITE_IDENTIFIERS.productKey:
      return getJobSiteMetaData({
        accountOptions,
        subAccountOptions,
        siteOptions,
        setNavFilters,
        setSearchValue,
        setCurrentEntity,
        navFilters,
      });
    case SOCIAL_ANALYTICS_IDENTIFIERS.productKey:
      return getSocialAnalyticsMetadata({
        accountOptions,
        subAccountOptions,
        clientOptions,
        setNavFilters,
        setSearchValue,
        setCurrentEntity,
        navFilters,
      });
    case PREDICTIVE_ANALYTICS_IDENTIFIERS.productKey:
      return getPredictiveAnalyticsMetadata({
        accountOptions,
        subAccountOptions,
        clientOptions,
        campaignOptions,
        jobGroupOptions,
        setNavFilters,
        setSearchValue,
        setCurrentEntity,
        navFilters,
      });
    case CHATBOT_ANALYTICS_IDENTIFIERS.productKey:
      return getChatbotAnalyticsMetadata({
        accountOptions,
        subAccountOptions,
        setNavFilters,
        setSearchValue,
        setCurrentEntity,
        navFilters,
      });
    default:
      return "";
  }
};
