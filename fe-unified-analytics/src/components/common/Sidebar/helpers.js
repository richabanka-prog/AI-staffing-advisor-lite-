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
} from "../../../constants/AppConstants"
import {
  CUSTOM_DASHBOARDS_ROUTE,
  MARKET_INSIGHTS_ROUTE,
  PREDICTIVE_ANALYTICS_ROUTE,
  REPORTS_ROUTE,
  SOCIAL_ANALYTICS_ROUTE,
  CAREER_SITE_ROUTE,
  PROGRAMMATIC_ROUTE,
  SOCIAL_ANALYTICS_REPORT_ROUTE,
  CHATBOT_ANALYTICS_ROUTE
} from "../../../constants/AppRoutes"

const SECTIONS = [
  {
    title: "Products",
    options: [
      PROGRAMMATIC_IDENTIFIERS,
      CAREER_SITE_IDENTIFIERS,
      CRM_IDENTIFIERS
    ]
  },
  {
    title: "Others",
    options: [
      {
        ...PROGRAMMATIC_IDENTIFIERS,
        title: "Custom dashboards",
        expandable: true,
        route: CUSTOM_DASHBOARDS_ROUTE,
        icon: "custom-dashboards",
        isActive: (location) => location.pathname.includes(CUSTOM_DASHBOARDS_ROUTE),
        isLocked: false
      },
      {
        // ...PROGRAMMATIC_IDENTIFIERS,
        title: "Reports",
        route: REPORTS_ROUTE,
        icon: "reports",
        isActive: (location) => location.pathname.includes(REPORTS_ROUTE),
        isLocked: false
      },
      {
        ...PROGRAMMATIC_IDENTIFIERS,
        title: "Market insights",
        route: MARKET_INSIGHTS_ROUTE,
        dashboardMapIdentifierKey: "marketInsights",
        icon: "market-insights",
        modelKey: "marketInsights",
        isActive: (location) => location.pathname.includes(MARKET_INSIGHTS_ROUTE),
        isLocked: false
      },
      {
        ...SOCIAL_ANALYTICS_IDENTIFIERS,
        title: "Social analytics",
        route: SOCIAL_ANALYTICS_ROUTE,
        icon: "social-analytics",
        isActive: (location) => location.pathname.includes(SOCIAL_ANALYTICS_ROUTE),
        isLocked: false
      },
      {
        ...PREDICTIVE_ANALYTICS_IDENTIFIERS,
        // title: "Predictive analytics",
        title:"AI Talent Advisor",
        route: PREDICTIVE_ANALYTICS_ROUTE,
        icon: "predictive-analytics",
        isActive: (location) => location.pathname.includes(PREDICTIVE_ANALYTICS_ROUTE),
        isLocked: false
      },
      {
        ...CHATBOT_ANALYTICS_IDENTIFIERS,
        title: "Chatbot analytics",
        route: CHATBOT_ANALYTICS_ROUTE,
        icon: "hiring-analytics",
        isActive: (location) => location.pathname.includes(CHATBOT_ANALYTICS_ROUTE),
        isLocked: false
      },
    ]
  }
]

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
    ...SECTIONS[1].options[1]
  };

  if (!products?.length) {
    return [
      SECTIONS[0],
      {
        ...SECTIONS[1],
        options: [
          SECTIONS[1].options[0],
          reportsOption,
          SECTIONS[1].options[2]
        ]
      }
    ]
  }

  const customDbs = { ...SECTIONS[1].options[0], expandableOptions: customDashboards }
  const doesCSExist = products.find(item => item.productKey === CAREER_SITE_IDENTIFIERS.productKey)
  const doesJSExist = products.find(item => item.productKey === JOB_SITE_IDENTIFIERS.productKey)
  const doesMIExist = products.find(item => item.dashboardIdentifierKey === MARKET_INSIGHTS_IDENTIFIERS.dashboardIdentifierKey || item.dashboardIdentifierKey === COMPETITOR_INSIGHTS_IDENTIFIERS.dashboardIdentifierKey)
  const doesSAExist = products.find(item => item.productKey === SOCIAL_ANALYTICS_IDENTIFIERS.productKey)
  const doesProgrammaticExist = products.find(item => item.productKey === PROGRAMMATIC_IDENTIFIERS.productKey)
  const doesCRMExist = products.find(item => item.productKey === CRM_IDENTIFIERS.productKey)
  const doesPAExist = products.find(item => item.productKey === PREDICTIVE_ANALYTICS_IDENTIFIERS.productKey)
  const doesCAExist = products.find(item => item.productKey === CHATBOT_ANALYTICS_IDENTIFIERS.productKey)
  const csJsOption = (!!doesCSExist && !!doesJSExist) ?
    CAREER_AND_JOB_SITE_IDENTIFIERS : (!!doesCSExist ? CAREER_SITE_IDENTIFIERS : (!!doesJSExist ? JOB_SITE_IDENTIFIERS : CAREER_SITE_IDENTIFIERS))

  const productOptions = [
    PROGRAMMATIC_IDENTIFIERS,
    csJsOption,
    CRM_IDENTIFIERS
  ]

  const filteredOtherSection = SECTIONS[1].options.filter(item => {
    if (item.title === "Market insights" && !doesMIExist) return false
    if (item.title === "Social analytics" && !doesSAExist) return false
    if (item.title === "Chatbot analytics" && !doesCAExist) return false
    if (item.title === "Reports" && (!doesProgrammaticExist && !doesCRMExist && !doesCSExist)) return false
    if (item.title === "Predictive analytics") {
      if (!doesPAExist) return false
      return true
    }
    return true
  })

  return [
    ...[{
      ...SECTIONS[0], options: productOptions
        .map(item => ({
          ...item,
          title: item.display,
          isLocked: item.isLocked ? item.isLocked(products) : false
        }))
    }],
    {
      ...SECTIONS[1], options: [
        ...(!!customDashboards?.length ? [customDbs] : []),
        reportsOption,
        ...(!!filteredOtherSection?.length ? filteredOtherSection.slice(2) : [])
      ]
    }
  ]
}