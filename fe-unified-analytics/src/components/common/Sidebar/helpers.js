import {
  CAREER_AND_JOB_SITE_IDENTIFIERS,
  CAREER_SITE_IDENTIFIERS,
  COMPETITOR_INSIGHTS_IDENTIFIERS,
  CRM_IDENTIFIERS,
  JOB_SITE_IDENTIFIERS,
  MARKET_INSIGHTS_IDENTIFIERS,
  PREDICTIVE_ANALYTICS_IDENTIFIERS,
  PROGRAMMATIC_IDENTIFIERS,
  SOCIAL_ANALYTICS_IDENTIFIERS,
  CHATBOT_ANALYTICS_IDENTIFIERS,
  CUSTOM_DASHBOARDS_IDENTIFIERS,
  REPORTS_IDENTIFIERS,
} from "../../../constants/AppConstants";
import {
  CAREER_SITE_ROUTE,
  PROGRAMMATIC_ROUTE,
  SOCIAL_ANALYTICS_REPORT_ROUTE,
} from "../../../constants/AppRoutes";
import PredictiveAnalyticsIconUnselected from "../../../pages/PredictiveAnalytics/Images/PredictiveAnalyticsIconUnselected.svg";
import PredictiveAnalyticsIconSelected from "../../../pages/PredictiveAnalytics/Images/PredictiveAnalyticsIconSelected.svg";

// The PA product nav entry uses bundled SVGs (selected/unselected) instead of the
// CDN icon-name convention used by other products.
const PREDICTIVE_ANALYTICS_SIDEBAR_OPTION = {
  ...PREDICTIVE_ANALYTICS_IDENTIFIERS,
  iconSrc: PredictiveAnalyticsIconUnselected,
  activeIconSrc: PredictiveAnalyticsIconSelected,
};

const PREDICTIVE_ANALYTICS_LITE_SIDEBAR_OPTION = {
  ...PREDICTIVE_ANALYTICS_SIDEBAR_OPTION,
  label: "AI Staffing Advisor Lite",
};

const SECTIONS = [
  {
    title: "Products",
    options: [PROGRAMMATIC_IDENTIFIERS, CAREER_SITE_IDENTIFIERS, CRM_IDENTIFIERS],
  },
  {
    title: "Others",
    options: [
      CUSTOM_DASHBOARDS_IDENTIFIERS,
      REPORTS_IDENTIFIERS,
      MARKET_INSIGHTS_IDENTIFIERS,
      SOCIAL_ANALYTICS_IDENTIFIERS,
      PREDICTIVE_ANALYTICS_LITE_SIDEBAR_OPTION,
      CHATBOT_ANALYTICS_IDENTIFIERS,
    ],
  },
];

export const getSections = (customDashboards, products, filters) => {
  const reportIdentifiers = location.pathname.includes(PROGRAMMATIC_ROUTE)
    ? PROGRAMMATIC_IDENTIFIERS
    : location.pathname.includes(CAREER_SITE_ROUTE)
      ? CAREER_SITE_IDENTIFIERS
      : location.pathname.includes(SOCIAL_ANALYTICS_REPORT_ROUTE)
        ? SOCIAL_ANALYTICS_IDENTIFIERS
        : CRM_IDENTIFIERS;

  const reportsOption = {
    ...reportIdentifiers,
    ...SECTIONS[1].options[1],
  };

  if (!products?.length) {
    return [
      SECTIONS[0],
      {
        ...SECTIONS[1],
        options: [SECTIONS[1].options[0], reportsOption, SECTIONS[1].options[2]],
      },
    ];
  }

  const customDbs = { ...SECTIONS[1].options[0], expandableOptions: customDashboards };
  const doesCSExist = products.find(
    (item) => item.productKey === CAREER_SITE_IDENTIFIERS.productKey
  );
  const doesJSExist = products.find((item) => item.productKey === JOB_SITE_IDENTIFIERS.productKey);
  const doesMIExist = products.find(
    (item) =>
      item.productKey === MARKET_INSIGHTS_IDENTIFIERS.productKey ||
      item.productKey === COMPETITOR_INSIGHTS_IDENTIFIERS.productKey
  );
  const doesSAExist = products.find(
    (item) => item.productKey === SOCIAL_ANALYTICS_IDENTIFIERS.productKey
  );
  const doesProgrammaticExist = products.find(
    (item) => item.productKey === PROGRAMMATIC_IDENTIFIERS.productKey
  );
  const doesCRMExist = products.find((item) => item.productKey === CRM_IDENTIFIERS.productKey);
  const doesPAExist = products.find(
    (item) => item.productKey === PREDICTIVE_ANALYTICS_IDENTIFIERS.productKey
  );
  const doesCAExist = products.find(
    (item) => item.productKey === CHATBOT_ANALYTICS_IDENTIFIERS.productKey
  );
  const csJsOption =
    !!doesCSExist && !!doesJSExist
      ? CAREER_AND_JOB_SITE_IDENTIFIERS
      : !!doesCSExist
        ? CAREER_SITE_IDENTIFIERS
        : !!doesJSExist
          ? JOB_SITE_IDENTIFIERS
          : CAREER_SITE_IDENTIFIERS;

  const productOptions = [PROGRAMMATIC_IDENTIFIERS, csJsOption, CRM_IDENTIFIERS];

  const filteredOtherSection = SECTIONS[1].options.filter((item) => {
    if (item.label === MARKET_INSIGHTS_IDENTIFIERS.label && !doesMIExist) return false;
    if (item.label === SOCIAL_ANALYTICS_IDENTIFIERS.label && !doesSAExist) return false;
    if (item.label === CHATBOT_ANALYTICS_IDENTIFIERS.label && !doesCAExist) return false;
    if (item.label === PREDICTIVE_ANALYTICS_LITE_SIDEBAR_OPTION.label && !doesPAExist) {
      return false;
    }
    if (
      item.label === REPORTS_IDENTIFIERS.label &&
      !doesProgrammaticExist &&
      !doesCRMExist &&
      !doesCSExist
    )
      return false;
    if (item.label === PREDICTIVE_ANALYTICS_IDENTIFIERS.label) {
      if (!doesPAExist) return false;
      return true;
    }
    return true;
  });

  return [
    ...[
      {
        ...SECTIONS[0],
        options: productOptions.map((item) => ({
          ...item,
          isLocked: item.isLocked ? item.isLocked(products) : false,
        })),
      },
    ],
    {
      ...SECTIONS[1],
      options: [
        ...(!!customDashboards?.length ? [customDbs] : []),
        reportsOption,
        ...(!!filteredOtherSection?.length ? filteredOtherSection.slice(2) : []),
      ],
    },
  ];
};
