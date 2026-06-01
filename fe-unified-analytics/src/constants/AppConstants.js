import {
  startOfToday,
  startOfYesterday,
  endOfToday,
  endOfYesterday,
  startOfMonth,
  endOfMonth,
  subMonths,
  sub,
} from "date-fns";
import { formatDate } from "../utils/dateHelpers";
import {
  CAREER_SITE_ROUTE,
  CRM_ROUTE,
  PROGRAMMATIC_ROUTE,
  OVERVIEW_ROUTE,
  JOB_SITE_ROUTE,
  MARKET_INSIGHTS_ROUTE,
  JOB_QUALITY_ROUTE,
  COMPETITOR_INSIGHTS_ROUTE,
  JOB_COMPENSATION_ROUTE,
  STAFFING_ANALYTICS_ROUTE,
  PREDICTIVE_ANALYTICS_ROUTE,
  APPLY_ANALYTICS_ROUTE,
  CHATBOT_ANALYTICS_ROUTE,
  HIRING_ANALYTICS_ROUTE,
  PUBLISHER_ANALYTICS_ROUTE,
  REPORTS_ROUTE,
  CUSTOM_DASHBOARDS_ROUTE,
  SOCIAL_ANALYTICS_ROUTE,
  TEAM_PERFORMANCE_ROUTE,
  SOURCER_PERFORMANCE_ROUTE,
  PLATFORM_ANALYTICS_ROUTE,
} from "./AppRoutes";

export const DEFAULT_COUNTRY_MAP_AMAZON = [
  {
    email: "vargaspg@amazon.com",
    defaultCountry: "Mexico",
  },
  {
    email: "cmoravia@amazon.com",
    defaultCountry: "Brazil",
  },
];

export const MANAGED_SERVICE_ACCOUNT_ID = "8245df89-97a1-49af-91dc-763d42ff5375";

export const UA_PRODUCT_ID = "UNIFIED_ANALYTICS";
export const STRING_SEPARATOR = "$$$";
export const UNIFIED_ANALYTICS_FEEDBACK_EMAIL = "feedback_ua@joveo.com";
export const PUBLISHER_FILTERS = ["Publisher name", "Publisher type"];

export const LOCAL_STORAGE_KEYS = {
  ACCESS_TOKEN: "accessToken",
  REFRESH_TOKEN: "refreshToken",
  EMAIL: "email",
  IDENTITY_PROVIDER: "identityProvider",
  SEEN_ROADMAP_FEATURES: "seenRoadmapFeatures",
  SIDEBAR_EXPANSION: "isSidebarExpanded",
  EXCHANGE_VISIBILITY: "exchangeVisibility",
  TABS_IN_DISPLAY: "tabsInDisplay",
  TABS_IN_REPORTS_DROPDOWN: "tabsInReportsDropdown",
  SEEN_COPILOT_PROMO: "seenCopilotPromo",
  CONSENTED_EMAILS: "consentedEmails",
  DATE_FORMAT: "dateFormat",
};

export const GLOBAL_FILTER_KEYS = {
  ACCOUNT_ID: "accountId",
  SUB_ACCOUNT_ID: "subAccountId",
  SITE_ID: "websiteId",
  AGENCY_ID: "agencyId",
  CLIENT_ID: "clientId",
  CAMPAIGN_ID: "campaignId",
  JOB_GROUP_ID: "jobgroupId",
  CURRENCY_RATE: "currencyRate",
  DATE: "date",
  DATE_PROJECTED_SPEND: "dateProjectedSpend",
  FILTER_ID: "filterId",
  EXCHANGE_VISIBILITY: "exchangeVisibility",
  MANAGER_ID: "managerId",
  RECRUITER: "recruiter",
  ENTITY: "entity",
};

export const COMMON_GLOBAL_FILTERS = [
  GLOBAL_FILTER_KEYS.CURRENCY_RATE,
  GLOBAL_FILTER_KEYS.DATE,
  GLOBAL_FILTER_KEYS.EXCHANGE_VISIBILITY,
  GLOBAL_FILTER_KEYS.AGENCY_ID,
];

const PROGRAMMATIC_UNLOCK_TITLE = "Transparent Programmatic Job Advertising Platform";
const PROGRAMMATIC_UNLOCK_TEXT =
  "Get your job ads in front of the right people – at the right place and time, for the right price! With our AI-driven approach to media planning and optimization, you can spend with precision on sources that deliver.";
const PROGRAMMATIC_PRODUCT_TITLE =
  "All the programmatic insights you need, right at your fingertips.";
const PROGRAMMATIC_PRODUCT_TEXT =
  "With predictive analytics and an easy-to-use dashboard, you can review and compare performance and costs across all your talent sources in real time. Whether it's a job site, search engine, or social channel, get 360° visibility, including unique stats from your job ad exchange—unlike other programmatic platforms.";

const CAREER_SITE_UNLOCK_TITLE =
  "Hyper Personalized and Dynamic Career Sites That Let Your Brand Personality Shine Through";
const CAREER_SITE_UNLOCK_TEXT =
  "Make your career site experience personal. Give job seekers relevant, up-to-date information about your brand and values. Real time tracking and analytics to improve engagement and conversion.";
const CAREER_SITE_PRODUCT_TITLE =
  "All the career site insights you need, right at your fingertips.";
const CAREER_SITE_PRODUCT_TEXT =
  "Optimize your career site with data-driven decisions and real-time analytics. Leverage insights on engagement and conversion to tailor the experience, ensuring job seekers get relevant brand information. Continuously enhance the site with actionable data to attract top talent.";

const CRM_UNLOCK_TITLE = "AI-Powered Multi-Channel Engagement Platform";
const CRM_UNLOCK_TEXT =
  "Make the most of your candidate database! Send automated yet personalized messages to job seekers on channels they like to use. Forge enduring relationships with your future hires, even before they apply to your jobs. Cut your dependence and spend on paid media in your hunt for great-fit talent.";
const CRM_PRODUCT_TITLE = "All the CRM analytics you need, right at your fingertips.";
const CRM_PRODUCT_TEXT =
  "Experience a seamless platform that consolidates data from every aspect of your CRM. Access real-time analytics and insights with just a click. Empower your team to collaborate more effectively by leveraging data-driven insights for success.";

const OVERVIEW_UNLOCK_TITLE =
  "All Your Talent Sourcing Data and Predictive, Actionable Insights Unified in a Single View";
const OVERVIEW_UNLOCK_TEXT =
  "Effortlessly integrate internal and third-party data into a unified platform. Say goodbye to fragmented information from career sites, CRMs, job boards, and more. Our solution empowers you to make informed decisions that elevate your sourcing strategy.";

const PREDICTIVE_ANALYTICS_UNLOCK_TITLE =
  "Staffing Superintelligence Platform That Helps You Fill More Reqs Faster";
const PREDICTIVE_ANALYTICS_UNLOCK_TEXT =
  "Go beyond backward-looking reports with an AI dashboard that predicts what's coming, prioritizes what matters, and prescribes what to do. Forecast fill rates, balance recruiter workloads, drive more efficiency, surface opportunities, and accelerate revenue realization.";
const PREDICTIVE_ANALYTICS_PRODUCT_TITLE =
  "All the AI staffing advisor insights you need, right at your fingertips.";
const PREDICTIVE_ANALYTICS_PRODUCT_TEXT =
  "Put an end to the chaos with a predictive analytics and recommendations platform built for staffing. It does more than visualize data \u2013 it advises you on what needs to be done, and where to invest your time, resources, and energy. The platform predicts fill risk early, flags revenue threats before clients notice, and shows your team where to focus to stay ahead.";
export const TOTAL_CELL_TOOLTIP_TEXT =
  "Totals for ratio metrics use overall totals (not row averages), giving a more accurate view of performance.";
export const PROGRAMMATIC_IDENTIFIERS = {
  productKey: "PROGRAMMATIC",
  apiIdentifierKey: "programmatic",
  label: "Programmatic",
  route: PROGRAMMATIC_ROUTE,
  icon: "programmatic",
  globalFilters: [
    GLOBAL_FILTER_KEYS.ACCOUNT_ID,
    GLOBAL_FILTER_KEYS.SUB_ACCOUNT_ID,
    GLOBAL_FILTER_KEYS.CLIENT_ID,
    GLOBAL_FILTER_KEYS.CAMPAIGN_ID,
    GLOBAL_FILTER_KEYS.JOB_GROUP_ID,
    GLOBAL_FILTER_KEYS.AGENCY_ID,
    GLOBAL_FILTER_KEYS.EXCHANGE_VISIBILITY,
    GLOBAL_FILTER_KEYS.DATE_PROJECTED_SPEND,
  ],
  subtitle: "Track, manage and forecast your campaign performance",
  unlockDetails: {
    bannerSrc: "Programmatic_banner.png",
    widgetsSrc: "Programmatic_widgets.png",
    unlockTitle: PROGRAMMATIC_UNLOCK_TITLE,
    unlockText: PROGRAMMATIC_UNLOCK_TEXT,
    productTitle: PROGRAMMATIC_PRODUCT_TITLE,
    productText: PROGRAMMATIC_PRODUCT_TEXT,
  },
  isActive: (location) =>
    [
      PROGRAMMATIC_ROUTE,
      JOB_QUALITY_ROUTE,
      JOB_COMPENSATION_ROUTE,
      STAFFING_ANALYTICS_ROUTE,
      APPLY_ANALYTICS_ROUTE,
      HIRING_ANALYTICS_ROUTE,
      PUBLISHER_ANALYTICS_ROUTE,
    ].includes(location.pathname),
  isLocked: (products) => {
    return (
      !products?.length ||
      !products.find((item) => item.productKey === PROGRAMMATIC_IDENTIFIERS.productKey)
    );
  },
};

export const REPORTS_IDENTIFIERS = {
  productKey: "REPORT",
  label: "Reports",
  route: REPORTS_ROUTE,
  icon: "reports",
  fetchHierarchy: false,
  globalFilters: [
    GLOBAL_FILTER_KEYS.ACCOUNT_ID,
    GLOBAL_FILTER_KEYS.SUB_ACCOUNT_ID,
    GLOBAL_FILTER_KEYS.CLIENT_ID,
    GLOBAL_FILTER_KEYS.CAMPAIGN_ID,
    GLOBAL_FILTER_KEYS.JOB_GROUP_ID,
    GLOBAL_FILTER_KEYS.AGENCY_ID,
    GLOBAL_FILTER_KEYS.EXCHANGE_VISIBILITY,
    GLOBAL_FILTER_KEYS.DATE_PROJECTED_SPEND,
  ],
  isActive: (location) => location.pathname.includes(REPORTS_ROUTE),
  isLocked: false,
};

export const CAREER_SITE_IDENTIFIERS = {
  productKey: "CS",
  apiIdentifierKey: "career-site",
  label: "Career site",
  route: CAREER_SITE_ROUTE,
  icon: "career-site",
  globalFilters: [
    GLOBAL_FILTER_KEYS.ACCOUNT_ID,
    GLOBAL_FILTER_KEYS.SUB_ACCOUNT_ID,
    GLOBAL_FILTER_KEYS.SITE_ID,
  ],
  subtitle: "Track, manage, and forecast your career site performance, etc",
  unlockDetails: {
    bannerSrc: "CS_banner.png",
    widgetsSrc: "CS_widgets.png",
    unlockTitle: CAREER_SITE_UNLOCK_TITLE,
    unlockText: CAREER_SITE_UNLOCK_TEXT,
    productTitle: CAREER_SITE_PRODUCT_TITLE,
    productText: CAREER_SITE_PRODUCT_TEXT,
  },
  isActive: (location) => location.pathname === CAREER_SITE_ROUTE,
  isLocked: (products) => {
    return (
      !products?.length ||
      !products.find((item) => item.productKey === CAREER_SITE_IDENTIFIERS.productKey)
    );
  },
};

export const CRM_IDENTIFIERS = {
  productKey: "CRM",
  apiIdentifierKey: "crm",
  label: "CRM",
  icon: "crm",
  route: CRM_ROUTE,
  globalFilters: [GLOBAL_FILTER_KEYS.ACCOUNT_ID, GLOBAL_FILTER_KEYS.SUB_ACCOUNT_ID],
  subtitle: "This is the spot to track, manage, and forecast your job performance",
  unlockDetails: {
    bannerSrc: "CRM_banner.png",
    widgetsSrc: "CRM_widgets.png",
    unlockTitle: CRM_UNLOCK_TITLE,
    unlockText: CRM_UNLOCK_TEXT,
    productTitle: CRM_PRODUCT_TITLE,
    productText: CRM_PRODUCT_TEXT,
  },
  isActive: (location) => location.pathname === CRM_ROUTE,
  isLocked: (products) => {
    return (
      !products?.length || !products.find((item) => item.productKey === CRM_IDENTIFIERS.productKey)
    );
  },
};

export const OVERVIEW_IDENTIFIERS = {
  productKey: "UNIFIED_VIEW",
  apiIdentifierKey: "unified-view",
  label: "Overview",
  icon: "overview",
  route: OVERVIEW_ROUTE,
  globalFilters: [
    GLOBAL_FILTER_KEYS.ACCOUNT_ID,
    GLOBAL_FILTER_KEYS.SUB_ACCOUNT_ID,
    GLOBAL_FILTER_KEYS.CLIENT_ID,
  ],
  subtitle: "Track, manage, and forecast your job performance, etc.",
  unlockDetails: {
    bannerSrc: "Overview_widgets.png",
    unlockTitle: OVERVIEW_UNLOCK_TITLE,
    unlockText: OVERVIEW_UNLOCK_TEXT,
  },
  isActive: (location) => location.pathname === OVERVIEW_ROUTE,
};

export const MARKET_INSIGHTS_IDENTIFIERS = {
  productKey: "MARKET_INSIGHTS",
  apiIdentifierKey: "market-insight",
  label: "Market insights",
  route: MARKET_INSIGHTS_ROUTE,
  icon: "market-insights",
  fetchHierarchy: false,
  globalFilters: [
    GLOBAL_FILTER_KEYS.ACCOUNT_ID,
    GLOBAL_FILTER_KEYS.SUB_ACCOUNT_ID,
    GLOBAL_FILTER_KEYS.CLIENT_ID,
  ],
  isActive: (location) => location.pathname.includes(MARKET_INSIGHTS_ROUTE),
  isLocked: false,
};

export const COMPETITOR_INSIGHTS_IDENTIFIERS = {
  productKey: "COMPETITOR_INSIGHTS",
  apiIdentifierKey: "competitor-insight",
  label: "Competitor insights",
  route: COMPETITOR_INSIGHTS_ROUTE,
  fetchHierarchy: false,
  icon: "programmatic",
  globalFilters: [
    GLOBAL_FILTER_KEYS.ACCOUNT_ID,
    GLOBAL_FILTER_KEYS.SUB_ACCOUNT_ID,
    GLOBAL_FILTER_KEYS.CLIENT_ID,
  ],
};

export const JOB_SITE_IDENTIFIERS = {
  productKey: "JOB_SITE",
  apiIdentifierKey: "job-site",
  label: "Job site",
  icon: "live-jobs",
  route: JOB_SITE_ROUTE,
  globalFilters: [
    GLOBAL_FILTER_KEYS.ACCOUNT_ID,
    GLOBAL_FILTER_KEYS.SUB_ACCOUNT_ID,
    GLOBAL_FILTER_KEYS.SITE_ID,
  ],
};

export const CAREER_AND_JOB_SITE_IDENTIFIERS = {
  productKey: "CAREER_AND_JOB_SITE",
  apiIdentifierKey: "job-site",
  label: "Career & job site",
  icon: "career-site",
  route: CAREER_SITE_ROUTE,
  globalFilters: [GLOBAL_FILTER_KEYS.ACCOUNT_ID, GLOBAL_FILTER_KEYS.SUB_ACCOUNT_ID],
  isActive: (location) => [JOB_SITE_ROUTE, CAREER_SITE_ROUTE].includes(location.pathname),
};

export const SOCIAL_ANALYTICS_IDENTIFIERS = {
  productKey: "SOCIAL_ANALYTICS",
  apiIdentifierKey: "social-analytics",
  label: "Social analytics",
  route: SOCIAL_ANALYTICS_ROUTE,
  icon: "social-analytics",
  globalFilters: [
    GLOBAL_FILTER_KEYS.ACCOUNT_ID,
    GLOBAL_FILTER_KEYS.SUB_ACCOUNT_ID,
    GLOBAL_FILTER_KEYS.CLIENT_ID,
  ],
  isActive: (location) => location.pathname.startsWith(SOCIAL_ANALYTICS_ROUTE),
  isLocked: false,
};

export const TEAM_PERFORMANCE_IDENTIFIERS = {
  productKey: "TEAM_PERFORMANCE",
  apiIdentifierKey: "team-performance",
  display: "Team performance",
  dashboardMapIdentifierKey: "teamPerformance",
  icon: "team-performance",
  route: TEAM_PERFORMANCE_ROUTE,
  globalFilters: [
    GLOBAL_FILTER_KEYS.ACCOUNT_ID,
    GLOBAL_FILTER_KEYS.SUB_ACCOUNT_ID,
    GLOBAL_FILTER_KEYS.CLIENT_ID,
  ],
  isActive: (location) => location.pathname.includes(TEAM_PERFORMANCE_ROUTE),
};

export const PREDICTIVE_ANALYTICS_IDENTIFIERS = {
  productKey: "PREDICTIVE_ANALYTICS",
  apiIdentifierKey: "predictive-analytics",
  label: "AI Staffing Advisor",
  route: PREDICTIVE_ANALYTICS_ROUTE,
  icon: "predictive-analytics",
  globalFilters: [
    GLOBAL_FILTER_KEYS.ACCOUNT_ID,
    GLOBAL_FILTER_KEYS.SUB_ACCOUNT_ID,
    GLOBAL_FILTER_KEYS.CLIENT_ID,
  ],
  unlockDetails: {
    bannerSrc: "Predictive_Analytics_banner.png",
    unlockTitle: PREDICTIVE_ANALYTICS_UNLOCK_TITLE,
    unlockText: PREDICTIVE_ANALYTICS_UNLOCK_TEXT,
    unlockLabel: "Unlock AI Staffing Advisor",
    productTitle: PREDICTIVE_ANALYTICS_PRODUCT_TITLE,
    productText: PREDICTIVE_ANALYTICS_PRODUCT_TEXT,
  },
  isLocked: false,
  isActive: (location) => location.pathname.includes(PREDICTIVE_ANALYTICS_ROUTE),
};

export const CHATBOT_ANALYTICS_IDENTIFIERS = {
  productKey: "CHATBOT_ANALYTICS",
  apiIdentifierKey: "chatbot-analytics",
  label: "Chatbot analytics",
  route: CHATBOT_ANALYTICS_ROUTE,
  icon: "hiring-analytics",
  globalFilters: [
    GLOBAL_FILTER_KEYS.ACCOUNT_ID,
    GLOBAL_FILTER_KEYS.SUB_ACCOUNT_ID,
    GLOBAL_FILTER_KEYS.CLIENT_ID,
  ],
  isLocked: false,
  isActive: (location) => location.pathname.includes(CHATBOT_ANALYTICS_ROUTE),
};

export const CUSTOM_DASHBOARDS_IDENTIFIERS = {
  label: "Custom dashboards",
  expandable: true,
  route: CUSTOM_DASHBOARDS_ROUTE,
  icon: "custom-dashboards",
  isActive: (location) => location.pathname.includes(CUSTOM_DASHBOARDS_ROUTE),
  isLocked: false,
};

export const PRODUCTS_MAP = {
  [PROGRAMMATIC_IDENTIFIERS.productKey]: {
    id: PROGRAMMATIC_IDENTIFIERS.productKey,
    ...PROGRAMMATIC_IDENTIFIERS,
  },
  [REPORTS_IDENTIFIERS.productKey]: {
    id: REPORTS_IDENTIFIERS.productKey,
    ...REPORTS_IDENTIFIERS,
  },
  [CAREER_SITE_IDENTIFIERS.productKey]: {
    id: CAREER_SITE_IDENTIFIERS.productKey,
    ...CAREER_SITE_IDENTIFIERS,
  },
  [CRM_IDENTIFIERS.productKey]: {
    id: CRM_IDENTIFIERS.productKey,
    ...CRM_IDENTIFIERS,
  },
  [OVERVIEW_IDENTIFIERS.productKey]: {
    id: OVERVIEW_IDENTIFIERS.productKey,
    ...OVERVIEW_IDENTIFIERS,
  },
  [JOB_SITE_IDENTIFIERS.productKey]: {
    id: JOB_SITE_IDENTIFIERS.productKey,
    ...JOB_SITE_IDENTIFIERS,
  },
  [MARKET_INSIGHTS_IDENTIFIERS.productKey]: {
    id: MARKET_INSIGHTS_IDENTIFIERS.productKey,
    ...MARKET_INSIGHTS_IDENTIFIERS,
  },
  [COMPETITOR_INSIGHTS_IDENTIFIERS.productKey]: {
    id: COMPETITOR_INSIGHTS_IDENTIFIERS.productKey,
    ...COMPETITOR_INSIGHTS_IDENTIFIERS,
  },
  [SOCIAL_ANALYTICS_IDENTIFIERS.productKey]: {
    id: SOCIAL_ANALYTICS_IDENTIFIERS.productKey,
    ...SOCIAL_ANALYTICS_IDENTIFIERS,
  },
  [PREDICTIVE_ANALYTICS_IDENTIFIERS.productKey]: {
    id: PREDICTIVE_ANALYTICS_IDENTIFIERS.productKey,
    ...PREDICTIVE_ANALYTICS_IDENTIFIERS,
  },
  [CHATBOT_ANALYTICS_IDENTIFIERS.productKey]: {
    id: CHATBOT_ANALYTICS_IDENTIFIERS.productKey,
    ...CHATBOT_ANALYTICS_IDENTIFIERS,
  },
};

const MONTH_DATE_FILTER_STRING = `${formatDate(
  startOfMonth(new Date()),
  "start"
)} to ${formatDate(endOfMonth(new Date()), "end")}`;

const THIS_MONTH_FILTER_STRING = `${formatDate(
  startOfMonth(new Date()),
  "start"
)} to ${formatDate(new Date(), "end")}`;

export const DATE_OPTIONS = [
  {
    key: "today",
    display: "Today",
    getDateRange: () => {
      return [startOfToday(), endOfToday()];
    },
    getDateFilterString: () => {
      return `${formatDate(startOfToday(), "start")} to ${formatDate(endOfToday(), "end")}`;
    },
  },
  {
    key: "yesterday",
    display: "Yesterday",
    getDateRange: () => {
      return [startOfYesterday(), endOfYesterday()];
    },
    getDateFilterString: () => {
      return `${formatDate(startOfYesterday(), "start")} to ${formatDate(endOfYesterday(), "end")}`;
    },
  },
  {
    key: "week",
    display: "Week",
    expandable: true,
    getDateFilterString: () => "",
  },
  {
    key: "this month",
    display: "This month",
    getDateRange: () => {
      return [startOfMonth(new Date()), new Date()];
    },
    getDateFilterString: () => {
      return `${formatDate(startOfMonth(new Date()), "start")} to ${formatDate(new Date(), "end")}`;
    },
    getDateFilterStringTillEnd: () => MONTH_DATE_FILTER_STRING,
  },
  {
    key: "last month",
    display: "Last month",
    getDateRange: () => {
      const today = new Date();
      const startOfLastMonth = startOfMonth(subMonths(today, 1));
      const endOfLastMonth = endOfMonth(subMonths(today, 1));
      return [startOfLastMonth, endOfLastMonth];
    },
    getDateFilterString: () => {
      const today = new Date();
      const startOfLastMonth = startOfMonth(subMonths(today, 1));
      const endOfLastMonth = endOfMonth(subMonths(today, 1));
      return `${formatDate(startOfLastMonth, "start")} to ${formatDate(endOfLastMonth, "end")}`;
    },
  },
  {
    key: "30 days",
    display: "Last 30 days",
    getDateRange: () => {
      const today = endOfToday();
      const thirtyDaysAgo = sub(today, { days: 29 });
      return [thirtyDaysAgo, today];
    },
    getDateFilterString: () => {
      const today = endOfToday();
      const thirtyDaysAgo = sub(today, { days: 29 });
      return `${formatDate(thirtyDaysAgo, "start")} to ${formatDate(today, "end")}`;
    },
  },
  {
    key: "custom",
    display: "Custom range",
    getDateRange: () => [null, null],
    getDateFilterString: (range) => {
      if (!range) return "";
      return `${formatDate(range[0], "start")} to ${formatDate(range[1], "end")}`;
    },
  },
];

export const STATUS_OPTIONS = {
  ACTIVE: "ACTIVE",
  INACTIVE: "INACTIVE",
  PAUSED: "PAUSED",
};

export const CURRENCY_KEYS = {
  DOLLAR: "usd",
  EURO: "eur",
  POUND: "gbp",
  CANADIAN_DOLLAR: "cad",
  SWISS_FRANC: "chf",
  AUSTRALIAN_DOLLAR: "aud",
  INDIAN_RUPEE: "inr",
  SINGAPORE_DOLLAR: "sgd",
  MEXICAN_PESO: "mxn",
  BRAZILLIAN_REAL: "brl",
  ARGENTINE_PESO: "ars",
};

export const CURRENCY_SIGNS = {
  DOLLAR: "$",
  EURO: "€",
  POUND: "£",
  CANADIAN_DOLLAR: "C$",
  SWISS_FRANC: "CHF",
  AUSTRALIAN_DOLLAR: "A$",
  INDIAN_RUPEE: "₹",
  SINGAPORE_DOLLAR: "S$",
  MEXICAN_PESO: "Mex$",
  BRAZILLIAN_REAL: "R$",
  ARGENTINE_PESO: "Arg$",
};

export const CURRENCY_KEY_TO_SIGN_MAP = {
  [CURRENCY_KEYS.DOLLAR]: CURRENCY_SIGNS.DOLLAR,
  [CURRENCY_KEYS.EURO]: CURRENCY_SIGNS.EURO,
  [CURRENCY_KEYS.POUND]: CURRENCY_SIGNS.POUND,
  [CURRENCY_KEYS.CANADIAN_DOLLAR]: CURRENCY_SIGNS.CANADIAN_DOLLAR,
  [CURRENCY_KEYS.SWISS_FRANC]: CURRENCY_SIGNS.SWISS_FRANC,
  [CURRENCY_KEYS.AUSTRALIAN_DOLLAR]: CURRENCY_SIGNS.AUSTRALIAN_DOLLAR,
  [CURRENCY_KEYS.INDIAN_RUPEE]: CURRENCY_SIGNS.INDIAN_RUPEE,
  [CURRENCY_KEYS.SINGAPORE_DOLLAR]: CURRENCY_SIGNS.SINGAPORE_DOLLAR,
  [CURRENCY_KEYS.MEXICAN_PESO]: CURRENCY_SIGNS.MEXICAN_PESO,
  [CURRENCY_KEYS.BRAZILLIAN_REAL]: CURRENCY_SIGNS.BRAZILLIAN_REAL,
  [CURRENCY_KEYS.ARGENTINE_PESO]: CURRENCY_SIGNS.ARGENTINE_PESO,
};

export const CURRENCY_SIGN_TO_KEY_MAP = {
  [CURRENCY_SIGNS.DOLLAR]: CURRENCY_KEYS.DOLLAR,
  [CURRENCY_SIGNS.EURO]: CURRENCY_KEYS.EURO,
  [CURRENCY_SIGNS.POUND]: CURRENCY_KEYS.POUND,
  [CURRENCY_SIGNS.CANADIAN_DOLLAR]: CURRENCY_KEYS.CANADIAN_DOLLAR,
  [CURRENCY_SIGNS.SWISS_FRANC]: CURRENCY_KEYS.SWISS_FRANC,
  [CURRENCY_SIGNS.AUSTRALIAN_DOLLAR]: CURRENCY_KEYS.AUSTRALIAN_DOLLAR,
  [CURRENCY_SIGNS.INDIAN_RUPEE]: CURRENCY_KEYS.INDIAN_RUPEE,
  [CURRENCY_SIGNS.SINGAPORE_DOLLAR]: CURRENCY_KEYS.SINGAPORE_DOLLAR,
  [CURRENCY_SIGNS.MEXICAN_PESO]: CURRENCY_KEYS.MEXICAN_PESO,
  [CURRENCY_SIGNS.BRAZILLIAN_REAL]: CURRENCY_KEYS.BRAZILLIAN_REAL,
  [CURRENCY_SIGNS.ARGENTINE_PESO]: CURRENCY_KEYS.ARGENTINE_PESO,
};

export const STATUS_TYPES = [
  { id: 1, name: "Active", value: "A" },
  { id: 2, name: "Paused", value: "P" },
  { id: 3, name: "Deleted", value: "D" },
];

export const PUBLISHER_TYPES = [
  { id: 6, name: "Organic", value: "Organic" },
  { id: 2, name: "CPC", value: "CPC" },
  { id: 7, name: "CPA", value: "CPA" },
  { id: 4, name: "Target CPA", value: "TARGET_CPA" },
  { id: 8, name: "Flat CPC", value: "FLAT_CPC" },
  { id: 9, name: "Flat CPH", value: "FLAT_CPH" },
  { id: 1, name: "Job Slots", value: "CPS" },
  { id: 3, name: "Job Postings", value: "CPJ" },
  { id: 5, name: "Pay per posting", value: "PPP" },
];

export const EXPANSIONS_TYPES = [
  { id: 2, name: "Expanded", value: "Expanded" },
  { id: 7, name: "Not expanded", value: "Not expanded" },
];

export const UNIFIED_ANALYTICS_ORIGIN = {
  PROD: "https://analytics.joveo.com",
};

export const EXCHANGE_VISIBILITY = {
  NA: "NA",
  OPEN: "OPEN",
};

export const EXCHANGE_VISIBILITY_VALUES = {
  OPEN: "OPEN",
  CLOSE: "CLOSE",
};

export const GLOBAL_FILTERS_INITIAL_VALUES = {
  [GLOBAL_FILTER_KEYS.ACCOUNT_ID]: "",
  [GLOBAL_FILTER_KEYS.SUB_ACCOUNT_ID]: "",
  [GLOBAL_FILTER_KEYS.AGENCY_ID]: "",
  [GLOBAL_FILTER_KEYS.CLIENT_ID]: "",
  [GLOBAL_FILTER_KEYS.CAMPAIGN_ID]: "",
  [GLOBAL_FILTER_KEYS.JOB_GROUP_ID]: "",
  [GLOBAL_FILTER_KEYS.ACCOUNT_ID]: "",
  [GLOBAL_FILTER_KEYS.SUB_ACCOUNT_ID]: "",
  [GLOBAL_FILTER_KEYS.SITE_ID]: "",
  [GLOBAL_FILTER_KEYS.DATE_PROJECTED_SPEND]: MONTH_DATE_FILTER_STRING,
  [GLOBAL_FILTER_KEYS.EXCHANGE_VISIBILITY]: "",
  [GLOBAL_FILTER_KEYS.DATE]: THIS_MONTH_FILTER_STRING,
  [GLOBAL_FILTER_KEYS.FILTER_ID]: "",
  [GLOBAL_FILTER_KEYS.CURRENCY_RATE]: "",
};

export const DEVICE_SIZES_PX = {
  MOBILE_SMALL: 320,
  MOBILE: 736,
  TABLET: 1024,
  DESKTOP: 2560,
};

export const SIZES = {
  MOBILE_SMALL: "320px",
  MOBILE: "736px",
  TABLET: "1024px",
  DESKTOP: "2560px",
};

export const SIMPLE_TABLE_WIDGET_COLUMN_SIZE = {
  NUMBER: 120,
};

export const devices = {
  mobileSmall: `(max-width: ${SIZES.MOBILE_SMALL})`,
  mobile: `(max-width: ${SIZES.MOBILE})`,
  tablet: `(max-width: ${SIZES.TABLET})`,
  desktop: `(max-width: ${SIZES.DESKTOP})`,
};

export const MIXPANEL_ATTRIBUTES_KEY = {
  USER_NAME: "User name",
  USER_EMAIL: "User email",
  TIMEFRAME: "Timeframe",
  SCREEN_NAME: "Screen name",
  INSTANCE_NAME: "Instance name",
  ACCOUNT_NAME: "Account name",
  SUB_ACCOUNT_NAME: "Subaccount name",
  CLIENT_NAME: "Client name",
  CAMPAIGN_NAME: "Campaign name",
  JOB_GROUP_NAME: "Job group name",
  DATE_SELECTED: "Date selected",
  COLUMNS_SELECTED: "Columns selected",
  SELECTION_MADE: "Option selected",
  COUNTRY_SELECTED: "Country selected",
  LEVEL_SELECTED: "Level selected",
  CATEGORY_SELECTED: "Category selected",
  METRIC_SELECTED: "Metric selected",
  WIDGET_NAME: "Widget name",
  FILTERS: "Filters",
};

export const MIXPANEL_ATTRIBUTES_LOCAL_STORAGE_KEY = {
  USER_NAME: "USER_NAME",
  USER_EMAIL: "email",
  TIMEFRAME: "TIMEFRAME",
  INSTANCE_NAME: "INSTANCE_NAME",
  ACCOUNT_NAME: "ACCOUNT_NAME",
  SUB_ACCOUNT_NAME: "SUB_ACCOUNT_NAME",
  CLIENT_NAME: "CLIENT_NAME",
  CAMPAIGN_NAME: "CAMPAIGN_NAME",
  JOB_GROUP_NAME: "JOB_GROUP_NAME",
  WIDGET_NAME: "WIDGET_NAME",
  FILTERS: "FILTERS",
};

export const CHART_X_AXIS_LABEL_STYLES = {
  color: "#777777",
  fontStyle: "normal",
  fontWeight: "400",
  fontSize: "0.8rem",
};
