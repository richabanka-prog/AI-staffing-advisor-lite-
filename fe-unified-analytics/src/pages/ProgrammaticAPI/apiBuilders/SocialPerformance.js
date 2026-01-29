import { LOOKER_FILTER_KEYS } from "../../../constants/AppConstants";
import PieChartWithLegendsWidget from "../../../widgets/common/PieChartWithLegendsWidget";

const ADDITIONAL_FILTERS = [
  "useOldNewTable",
]

const WIDGET_IDENTIFIER = "sales_demo_social_performance"

export const buildQueryKey = ({ advancedFilterOptions, filters }) => {
  const keys = [
    ...Object.values(LOOKER_FILTER_KEYS),
    ...advancedFilterOptions.map((item) => item.filter),
    ...ADDITIONAL_FILTERS
  ]

  const filterMap = keys.reduce((acc, key) => {
    if (filters[key]) {
      acc[key] = filters[key]
    }
    return acc
  }, {})

  return [WIDGET_IDENTIFIER, filterMap]
}

export const buildPayload = ({
  filters,
  advancedFilterOptions
}) => {
  const keys = [
    ...Object.values(LOOKER_FILTER_KEYS),
    ...advancedFilterOptions.map((item) => item.filter),
    ...ADDITIONAL_FILTERS
  ]

  const filterMap = keys.reduce((acc, key) => {
    if (filters[key]) {
      acc[key] = filters[key]
    }
    return acc
  }, {})

  return {
    filters: filterMap
  }
}

export const buildFilterProps = ({ filters, config }) => {
  const filterTargets = config?.filterTargets || []

  const filterProps = filterTargets.reduce((acc, item) => {
    if (filters[item.globalKey]) {
      acc[item.localKey] = filters[item.globalKey]
    }
    return acc
  }, {})

  const isViewMoreDisabled = (() => {
    const clientId = filters[LOOKER_FILTER_KEYS.CLIENT_ID];
    if (!clientId) {
      return true
    }
    return false
  })()

  return { ...filterProps, isViewMoreDisabled }
}

export const socialPerformanceConfig = {
   showTitle: true,
   title: "Social performance",
   optionSelection: true,
   colors: ["#525DC2", "#649EF5", "#59CEE0", "#85CB8B"],
   labelKey: "Platform",
   defaultValueKey: "Clicks",
   viewMoreDisabledText: "Kindly choose a specific client to access detailed analytics.",
   optionFilters: [
     {
       display: "Clicks",
       key: "Clicks",
     },
     {
       display: "Applies",
       key: "Applies",
     },
     {
       display: "Hires",
       key: "Hires",
     },
     {
       display: "Spend",
       key: "Spend",
       type: "currency",
     },
     {
       display: "Apply Starts",
       key: "Apply Starts",
     },
   ],
   orientation: "vertical",
   chartHeight: 180,
   viewMore: true
 };

export const SOCIAL_PERFORMANCE_CONFIG_MAP = {
  buildFilterProps,
  buildPayload,
  buildQueryKey,
  identifierKey: WIDGET_IDENTIFIER,
  Component: PieChartWithLegendsWidget,
  downloadedFileName: "Social performance",
  widgetConfig: socialPerformanceConfig
}
