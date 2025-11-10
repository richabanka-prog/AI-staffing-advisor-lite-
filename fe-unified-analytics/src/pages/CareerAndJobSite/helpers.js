import { css } from "styled-components";

import {
  CAREER_SITE_IDENTIFIERS,
  JOB_SITE_IDENTIFIERS,
  COMMON_GLOBAL_FILTERS,
  LOOKER_FILTER_KEYS
} from "../../constants/AppConstants"
import { CAREER_SITE_ROUTE, JOB_SITE_ROUTE } from "../../constants/AppRoutes";
import {
  OVERALL_SCORE_CONFIG_MAP,
  TRAFFIC_CONFIG_MAP,
  VISITORS_BY_SOURCE_CONFIG_MAP,
  UNIQUE_VISITOR_CONVERSION_CONFIG_MAP,
  TRAFFIC_AND_REACH_CONFIG_MAP,
  TIME_DISTRIBUTION_CONFIG_MAP,
  GEOGRAPHIC_DISTRIBUTION_CONFIG_MAP,
  SOURCE_DISTRIBUTION_CONFIG_MAP,
  TRAFFIC_BREAKDOWN_CONFIG_MAP,
  ENGAGEMENT_SCORE_CONFIG_MAP,
  ENGAGEMENT_METRICS_CONFIG_MAP,
  CONVERSION_SCORE_CONFIG_MAP,
  CONVERSION_FUNNEL_CONFIG_MAP,
  TRAFFIC_BY_CONFIG_MAP,
  CAMPAIGN_METRICS_CONFIG_MAP,
  TOP_APPLICATION_SOURCES_CONFIG_MAP,
  PAGE_WISE_METRICS_CONFIG_MAP,
} from "./apiBuilders/CareerSite";
import {
  TRAFFIC_CONFIG_MAP as JOB_SITE_TRAFFIC_CONFIG_MAP,
  TOTAL_VISITORS_BY_SOURCE_CONFIG_MAP,
  JOB_SEARCH_PERFORMANCE_CONFIG_MAP,
  UNIQUE_VISITOR_CONVERSION_CONFIG_MAP as JOB_SITE_UNIQUE_VISITOR_CONVERSION_CONFIG_MAP,
  CLICK_THROUGH_RATE_BY_CONFIG_MAP as JOB_SITE_CLICK_THROUGH_RATE_BY_CONFIG_MAP,
  MOST_SEARCHED_CONFIG_MAP as JOB_SITE_MOST_SEARCHED_CONFIG_MAP,
  CONVERSION_PERCENTAGE_CONFIG_MAP,
  CONVERSION_FUNNEL_CONFIG_MAP as JOB_SITE_CONVERSION_FUNNEL_CONFIG_MAP,
  SEO_SCORE_CONFIG_MAP,
  VISITORS_BY_CONFIG_MAP,
  PAGE_LOAD_TIME_CONFIG_MAP,
} from "./apiBuilders/JobSite";

export const TAB_OPTIONS = [
  {
    title: CAREER_SITE_IDENTIFIERS.display,
    config: CAREER_SITE_IDENTIFIERS,
    route: CAREER_SITE_ROUTE,
  },
  {
    title: JOB_SITE_IDENTIFIERS.display,
    config: JOB_SITE_IDENTIFIERS,
    route: JOB_SITE_ROUTE,
  },
];

export const CAREER_SITE_WIDGETS_CONFIG_MAP = {
  [OVERALL_SCORE_CONFIG_MAP.identifierKey]: OVERALL_SCORE_CONFIG_MAP,
  [TRAFFIC_CONFIG_MAP.identifierKey]: TRAFFIC_CONFIG_MAP,
  [VISITORS_BY_SOURCE_CONFIG_MAP.identifierKey]: VISITORS_BY_SOURCE_CONFIG_MAP,
  [UNIQUE_VISITOR_CONVERSION_CONFIG_MAP.identifierKey]: UNIQUE_VISITOR_CONVERSION_CONFIG_MAP,
  [TRAFFIC_AND_REACH_CONFIG_MAP.identifierKey]: TRAFFIC_AND_REACH_CONFIG_MAP,
  [TIME_DISTRIBUTION_CONFIG_MAP.identifierKey]: TIME_DISTRIBUTION_CONFIG_MAP,
  [GEOGRAPHIC_DISTRIBUTION_CONFIG_MAP.identifierKey]: GEOGRAPHIC_DISTRIBUTION_CONFIG_MAP,
  [SOURCE_DISTRIBUTION_CONFIG_MAP.identifierKey]: SOURCE_DISTRIBUTION_CONFIG_MAP,
  [TRAFFIC_BREAKDOWN_CONFIG_MAP.identifierKey]: TRAFFIC_BREAKDOWN_CONFIG_MAP,
  [ENGAGEMENT_SCORE_CONFIG_MAP.identifierKey]: ENGAGEMENT_SCORE_CONFIG_MAP,
  [ENGAGEMENT_METRICS_CONFIG_MAP.identifierKey]: ENGAGEMENT_METRICS_CONFIG_MAP,
  [CONVERSION_SCORE_CONFIG_MAP.identifierKey]: CONVERSION_SCORE_CONFIG_MAP,
  [CONVERSION_FUNNEL_CONFIG_MAP.identifierKey]: CONVERSION_FUNNEL_CONFIG_MAP,
  [TRAFFIC_BY_CONFIG_MAP.identifierKey]: TRAFFIC_BY_CONFIG_MAP,
  [CAMPAIGN_METRICS_CONFIG_MAP.identifierKey]: CAMPAIGN_METRICS_CONFIG_MAP,
  [TOP_APPLICATION_SOURCES_CONFIG_MAP.identifierKey]: TOP_APPLICATION_SOURCES_CONFIG_MAP,
  [PAGE_WISE_METRICS_CONFIG_MAP.identifierKey]: PAGE_WISE_METRICS_CONFIG_MAP,
}

export const JOB_SITE_WIDGETS_CONFIG_MAP = {
  [JOB_SITE_TRAFFIC_CONFIG_MAP.identifierKey]: JOB_SITE_TRAFFIC_CONFIG_MAP,
  [TOTAL_VISITORS_BY_SOURCE_CONFIG_MAP.identifierKey]: TOTAL_VISITORS_BY_SOURCE_CONFIG_MAP,
  [JOB_SEARCH_PERFORMANCE_CONFIG_MAP.identifierKey]: JOB_SEARCH_PERFORMANCE_CONFIG_MAP,
  [JOB_SITE_UNIQUE_VISITOR_CONVERSION_CONFIG_MAP.identifierKey]: JOB_SITE_UNIQUE_VISITOR_CONVERSION_CONFIG_MAP,
  [JOB_SITE_CLICK_THROUGH_RATE_BY_CONFIG_MAP.identifierKey]: JOB_SITE_CLICK_THROUGH_RATE_BY_CONFIG_MAP,
  [JOB_SITE_MOST_SEARCHED_CONFIG_MAP.identifierKey]: JOB_SITE_MOST_SEARCHED_CONFIG_MAP,
  [CONVERSION_PERCENTAGE_CONFIG_MAP.identifierKey]: CONVERSION_PERCENTAGE_CONFIG_MAP,
  [JOB_SITE_CONVERSION_FUNNEL_CONFIG_MAP.identifierKey]: JOB_SITE_CONVERSION_FUNNEL_CONFIG_MAP,
  [SEO_SCORE_CONFIG_MAP.identifierKey]: SEO_SCORE_CONFIG_MAP,
  [VISITORS_BY_CONFIG_MAP.identifierKey]: VISITORS_BY_CONFIG_MAP,
  [PAGE_LOAD_TIME_CONFIG_MAP.identifierKey]: PAGE_LOAD_TIME_CONFIG_MAP,
}

const CAREER_SITE_LOCAL_FILTERS = {
  campaigns: "",
  trafficAndReachMetric: "total^_visitors",
  geographicMetric: "total^visitors",
  breakdownByMetric: "total^_candidates",
  trafficBreakdownByMedium: "device",
  // pageWiseMetricsSort: "All",
  talentPoolTrendMetric: "total^_candidates",
  location: "all",
  locations: ""
}

export const JOB_SITE_LOCAL_FILTERS = {

}

export const getLocalFilters = ({ selectedTab, locations = [], campaigns = [] }) => {
  if (selectedTab === TAB_OPTIONS[0]?.title) {
    return {
      ...CAREER_SITE_LOCAL_FILTERS,
      locations: JSON.stringify(locations),
      campaigns: JSON.stringify(campaigns),
    }
  }
  if (selectedTab === TAB_OPTIONS[1]?.title) {
    return {
      ...JOB_SITE_LOCAL_FILTERS,
      locations: JSON.stringify(locations),
      campaigns: JSON.stringify(campaigns),
    }
  }
}

export const getOrderedWidgets = (dashboards, selectedTab) => {
  const config = TAB_OPTIONS?.find(item => item.title === selectedTab)?.config
  const configMap = selectedTab === TAB_OPTIONS[0]?.title ? CAREER_SITE_WIDGETS_CONFIG_MAP : JOB_SITE_WIDGETS_CONFIG_MAP
  const widgets = (dashboards[config?.dashboardMapIdentifierKey]?.main || [])?.filter(widget => !widget.widgetId.startsWith("cs_time_distribution"))
  const orderedWidgets = [
    ...new Set(widgets.map(widget => widget.widgetPosition.row))
  ]
    .sort((a, b) => a - b)
    .map(row => {
      const columns = widgets
        .filter(widget => widget.widgetPosition.row === row)
        .map(widget => {
          const map = Object.keys(configMap).find(key => widget.widgetId.startsWith(key))
          return {
            ...widget,
            ...configMap[map],
            widgetId: widget.widgetId,
          }
        })
      return columns.sort((a, b) => a.widgetPosition.column - b.widgetPosition.column)
    })
  return orderedWidgets
}

export const buildPayload = ({
  filters,
  widgets = [],
  enabled = true,
  suffix = ""
}) => {
  if (!widgets?.length || !filters) return []
  const { dashboardId, filterId, ...filtersWithoutDb } = filters
  const payload = Object.values(widgets).map((widget, index) => {
    const payload = widget?.buildPayload({ filters: filtersWithoutDb })
    const queryKey = widget?.buildQueryKey({ filters: filtersWithoutDb, suffix })

    return {
      queryKey,
      payload,
      apiIdentifier: widget?.widgetId,
      enabled,
      suffix
    }
  })

  return payload;
}

export const parseDownloadedFile = ({ response, format: fileFormat, name }) => {
  const href = window.URL.createObjectURL(response.data);
  const link = document.createElement('a');
  link.href = href;
  link.setAttribute('download', `${name}.${fileFormat}`)
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}


export const TAB_CUSTOM_STYLES = (props) => css`
    border-bottom: none;
    background-color: ${props.active ? "#fff" : "#E2E8F0"};
    color: #3d4759;
    width: 132px;
    border-radius: 6px;
    height: 32px;
    &:hover {
      background-color: #eff3f8;
      border-bottom: none;
    }
  `;

export const getFiltersForDashboard = (filters) => {
  const csFilterKeys = [
    ...CAREER_SITE_IDENTIFIERS.globalFilters,
    ...COMMON_GLOBAL_FILTERS.filter(item => ![LOOKER_FILTER_KEYS.DASHBOARD_ID, LOOKER_FILTER_KEYS.FILTER_ID].includes(item))
  ]

  const csFilters = csFilterKeys.reduce((acc, key) => {
    if (!!filters?.[key]) {
      acc[key] = filters[key]
    }
    return acc
  }, {})

  return csFilters
}

export const isProductLocked = ({
  products,
  hierarchy,
  globalFilters,
  currentProduct
}) => {
  return !products?.length ||
    !hierarchy ||
    !globalFilters[LOOKER_FILTER_KEYS.ACCOUNT_ID] ||
    !products.find(
      (item) => [CAREER_SITE_IDENTIFIERS.productKey, JOB_SITE_IDENTIFIERS.productKey].includes(item.productKey)
    ) ||
    (
      !!hierarchy?.[CAREER_SITE_IDENTIFIERS.productKey]?.length &&
      !hierarchy?.[CAREER_SITE_IDENTIFIERS.productKey]?.find(
        (item) => item?.id === globalFilters[LOOKER_FILTER_KEYS.ACCOUNT_ID]
      )
    ) ||
    (
      !!hierarchy?.[JOB_SITE_IDENTIFIERS.productKey]?.length &&
      !hierarchy?.[JOB_SITE_IDENTIFIERS.productKey]?.find(
        (item) => item?.id === globalFilters[LOOKER_FILTER_KEYS.ACCOUNT_ID]
      )
    )
}
