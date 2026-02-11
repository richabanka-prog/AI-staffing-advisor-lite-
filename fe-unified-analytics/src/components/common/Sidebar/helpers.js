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
} from "../../../constants/AppConstants"
import {
  CAREER_SITE_ROUTE,
  PROGRAMMATIC_ROUTE,
  SOCIAL_ANALYTICS_REPORT_ROUTE,
} from "../../../constants/AppRoutes"

const INTERVIEWER_IDENTIFIERS = {
  title: "Interviewer",
  display: "Interviewer",
  route: `${PLATFORM_ANALYTICS_ROUTE}/interviews`,
  dashboardMapIdentifierKey: "client",
  icon: "team-performance-chart",
  modelKey: "teamPerformance",
  isActive: (location) => location.pathname.includes(`${PLATFORM_ANALYTICS_ROUTE}/interviews`),
  isLocked: false
}

const MESSAGING_IDENTIFIERS = {
  title: "Messaging",
  display: "Messaging",
  route: `${PLATFORM_ANALYTICS_ROUTE}/messaging`,
  dashboardMapIdentifierKey: "client",
  icon: "team-performance-chart",
  modelKey: "teamPerformance",
  isActive: (location) => location.pathname.includes(`${PLATFORM_ANALYTICS_ROUTE}/messaging`),
  isLocked: false
}

const SCHEDULING_IDENTIFIERS = {
  title: "Scheduling",
  display: "Scheduling",
  route: `${PLATFORM_ANALYTICS_ROUTE}/scheduling`,
  dashboardMapIdentifierKey: "client",
  icon: "team-performance-chart",
  modelKey: "teamPerformance",
  isActive: (location) => location.pathname.includes(`${PLATFORM_ANALYTICS_ROUTE}/scheduling`),
  isLocked: false
}

const JOURNEY_IDENTIFIERS = {
  title: "Journey",
  display: "Journey",
  route: `${PLATFORM_ANALYTICS_ROUTE}/journey`,
  dashboardMapIdentifierKey: "client",
  icon: "team-performance-chart",
  modelKey: "teamPerformance",
  isActive: (location) => location.pathname.includes(`${PLATFORM_ANALYTICS_ROUTE}/journey`),
  isLocked: false
}

const CHATBOT_ANALYTICS_IDENTIFIERS_1 = {
  ...CHATBOT_ANALYTICS_IDENTIFIERS,
  title: "Chatbot analytics",
  route: CHATBOT_ANALYTICS_ROUTE,
  icon: "hiring-analytics",
  isActive: (location) => location.pathname.includes(CHATBOT_ANALYTICS_ROUTE),
  isLocked: false
}

const PA_IDENTIFIERS = {
  ...PREDICTIVE_ANALYTICS_IDENTIFIERS,
  // title: "Predictive analytics",
  title: "AI Talent Advisor",
  route: PREDICTIVE_ANALYTICS_ROUTE,
  icon: "predictive-analytics",
  isActive: (location) => location.pathname.includes(PREDICTIVE_ANALYTICS_ROUTE),
  isLocked: false
}

const REPORTS = {
  // ...PROGRAMMATIC_IDENTIFIERS,
  title: "Reports",
  route: REPORTS_ROUTE,
  icon: "reports",
  isActive: (location) => location.pathname.includes(REPORTS_ROUTE),
  isLocked: false
}

const MARKET_INSIGHTS_IDENTIFIERS = {
  ...PROGRAMMATIC_IDENTIFIERS,
  title: "Market insights",
  route: MARKET_INSIGHTS_ROUTE,
  icon: "market-insights",
  isActive: (location) => location.pathname.includes(MARKET_INSIGHTS_ROUTE),
  isLocked: false
}

const SOCIAL_IDENTIFIERS = {
  ...SOCIAL_ANALYTICS_IDENTIFIERS,
  title: "Social analytics",
  route: SOCIAL_ANALYTICS_ROUTE,
  icon: "social-analytics",
  isActive: (location) => location.pathname.includes(SOCIAL_ANALYTICS_ROUTE),
  isLocked: false
}







const SECTIONS = [
  {
    title: "Products",
    options: [
      PROGRAMMATIC_IDENTIFIERS,
      CAREER_SITE_IDENTIFIERS,
      CRM_IDENTIFIERS,
    ]
  },
  {
    title: "Others",
    options: [
      CUSTOM_DASHBOARDS_IDENTIFIERS,
      REPORTS_IDENTIFIERS,
      MARKET_INSIGHTS_IDENTIFIERS,
      SOCIAL_ANALYTICS_IDENTIFIERS,
      PREDICTIVE_ANALYTICS_IDENTIFIERS,
      CHATBOT_ANALYTICS_IDENTIFIERS,
    ]
  }
]

export const getSections = (customDashboards, products, filters) => {
  // const reportIdentifiers = location.pathname.includes(PROGRAMMATIC_ROUTE)
  //   ? PROGRAMMATIC_IDENTIFIERS
  //   : location.pathname.includes(CAREER_SITE_ROUTE)
  //     ? CAREER_SITE_IDENTIFIERS
  //     : location.pathname.includes(SOCIAL_ANALYTICS_REPORT_ROUTE)
  //       ? SOCIAL_ANALYTICS_IDENTIFIERS
  //       : CRM_IDENTIFIERS;

  // const reportsOption = {
  //   ...reportIdentifiers,
  //   ...SECTIONS[1].options[1]
  // };

  // if (!products?.length) {
  //   return [
  //     SECTIONS[0],
  //     {
  //       ...SECTIONS[1],
  //       options: [
  //         SECTIONS[1].options[0],
  //         reportsOption,
  //         SECTIONS[1].options[2]
  //       ]
  //     }
  //   ]
  // }

  // const customDbs = { ...SECTIONS[1].options[0], expandableOptions: customDashboards }
  const doesCSExist = products.find(item => item.productKey === CAREER_SITE_IDENTIFIERS.productKey)
  const doesJSExist = products.find(item => item.productKey === JOB_SITE_IDENTIFIERS.productKey)
  const doesMIExist = products.find(item => item.dashboardIdentifierKey === MARKET_INSIGHTS_IDENTIFIERS.productKey || item.productKey === COMPETITOR_INSIGHTS_IDENTIFIERS.productKey)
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
    INTERVIEWER_IDENTIFIERS,
    MESSAGING_IDENTIFIERS,
    SCHEDULING_IDENTIFIERS,
    CRM_IDENTIFIERS,
    CHATBOT_ANALYTICS_IDENTIFIERS_1,
    SOCIAL_IDENTIFIERS,
  ]

  const filteredOtherSection = SECTIONS[1].options.filter(item => {
    if (item.label === MARKET_INSIGHTS_IDENTIFIERS.label && !doesMIExist) return false
    if (item.label === SOCIAL_ANALYTICS_IDENTIFIERS.label && !doesSAExist) return false
    if (item.label === CHATBOT_ANALYTICS_IDENTIFIERS.label && !doesCAExist) return false
    if (item.label === REPORTS_IDENTIFIERS.label && (!doesProgrammaticExist && !doesCRMExist && !doesCSExist)) return false
    if (item.label === PREDICTIVE_ANALYTICS_IDENTIFIERS.label) {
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
          isLocked: item.isLocked ? item.isLocked(products) : false
        }))
    }],
    {
      ...SECTIONS[1], options: [
        // ...(!!customDashboards?.length ? [customDbs] : []),
        JOURNEY_IDENTIFIERS,
        REPORTS,
        MARKET_INSIGHTS_IDENTIFIERS
        // ...(!!filteredOtherSection?.length ? filteredOtherSection.slice(2) : [])
      ]
    }
  ]
}