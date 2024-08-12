import { PROGRAMMATIC_IDENTIFIERS, UNIFIED_VIEW_IDENTIFIERS } from "../../../constants/AppConstants"
import { CUSTOM_DASHBOARDS_ROUTE, MARKET_INSIGHTS_ROUTE, REPORTS_ROUTE } from "../../../constants/AppRoutes"

const SECTIONS = [
  {
    title: "Products",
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
        isActive: (location) => location.pathname.includes(CUSTOM_DASHBOARDS_ROUTE)
      },
      {
        ...PROGRAMMATIC_IDENTIFIERS,
        title: "Reports",
        route: REPORTS_ROUTE,
        icon: "reports",
        isActive: (location) => location.pathname.includes(REPORTS_ROUTE)
      },
      // {
      //   title: "Team performance"
      // },
      {
        ...PROGRAMMATIC_IDENTIFIERS,
        title: "Market insights",
        route: MARKET_INSIGHTS_ROUTE,
        dashboardMapIdentifierKey: "marketInsights",
        icon: "market-insights",
        modelKey: "marketInsights",
        isActive: (location) => location.pathname === MARKET_INSIGHTS_ROUTE
      }
    ]
  }
]

export const getSections = (products, customDashboards) => {
  const prods = products
    ?.filter(item => item.productKey !== UNIFIED_VIEW_IDENTIFIERS.productKey)
    ?.map(item => ({ ...item, title: item.display }))
  const customDbs = { ...SECTIONS[1].options[0], expandableOptions: customDashboards }

  return [
    ...(!!prods?.length ? [{ ...SECTIONS[0], options: prods }] : []),
    {
      ...SECTIONS[1], options: [
        ...(!!customDashboards?.length ? [customDbs] : []),
        ...SECTIONS[1].options.slice(1)]
    }
  ]
}