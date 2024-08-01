import { PROGRAMMATIC_IDENTIFIERS, UNIFIED_VIEW_IDENTIFIERS } from "../../../constants/AppConstants"
import { MARKET_INSIGHTS_ROUTE, REPORTS_ROUTE } from "../../../constants/AppRoutes"

const SECTIONS = [
  {
    title: "Products",
  },
  {
    title: "Others",
    options: [
      {
        title: "Custom dashboards",
        expandable: true,
        ...PROGRAMMATIC_IDENTIFIERS,
        icon: "custom-dashboards",
      },
      {
        title: "Reports",
        ...PROGRAMMATIC_IDENTIFIERS,
        route: REPORTS_ROUTE,
        icon: "reports"
      },
      // {
      //   title: "Team performance"
      // },
      {
        title: "Market insights",
        ...PROGRAMMATIC_IDENTIFIERS,
        route: MARKET_INSIGHTS_ROUTE,
        dashboardMapIdentifierKey: "marketInsights",
        icon: "market-insights"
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
    { ...SECTIONS[1], options: [customDbs, ...SECTIONS[1].options.slice(1)] }
  ]
}