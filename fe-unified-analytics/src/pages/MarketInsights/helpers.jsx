import React from 'react';

import { COMPETITOR_INSIGHTS_IDENTIFIERS, GLOBAL_FILTER_KEYS, MARKET_INSIGHTS_IDENTIFIERS, PROGRAMMATIC_IDENTIFIERS } from "../../constants/AppConstants";
import { searchHierarchyData } from "../../utils/searchHelpers";
import {
  HIRING_DIFFICULTY_CONFIG_MAP,
  SUPPLY_DEMAND_CONFIG_MAP,
  ESTIMATED_SALARY_CONFIG_MAP,
  HIRING_DIFFICULTY_BREAKDOWN_CONFIG_MAP,
  POSTING_DURATION_BREAKDOWN_CONFIG_MAP,
  ESTIMATED_SALARY_DETAILS_CONFIG_MAP,
  GENDER_DIVERSITY_CONFIG_MAP,
  ETHNIC_DIVERSITY_CONFIG_MAP,
  TOP_EMPLOYERS_CONFIG_MAP,
  TOP_TITLES_CONFIG_MAP,
  TOP_SKILLS_CONFIG_MAP,
} from "./apiBuilders/MarketInsights"
import {
  UPDATES_CONFIG_MAP,
  COMPETITOR_TREND_CONFIG_MAP,
  LOCATION_WISE_CHANGES_CONFIG_MAP,
  JOB_QUALITY_CONFIG_MAP,
  TOP_COMPETITORS_CONFIG_MAP,
} from "./apiBuilders/CompetitorInsights"
import { TABS } from './constants';

export const UPDATED_AT_KEY = "Updated Date"
export const CATEGORY_ID_KEY = "categoryId"
export const LOCATION_ID_KEY = "locationId"

export const MARKET_INSIGHTS_WIDGETS_CONFIG_MAP = {
  [HIRING_DIFFICULTY_CONFIG_MAP.identifierKey]: HIRING_DIFFICULTY_CONFIG_MAP,
  [SUPPLY_DEMAND_CONFIG_MAP.identifierKey]: SUPPLY_DEMAND_CONFIG_MAP,
  [ESTIMATED_SALARY_CONFIG_MAP.identifierKey]: ESTIMATED_SALARY_CONFIG_MAP,
  [HIRING_DIFFICULTY_BREAKDOWN_CONFIG_MAP.identifierKey]: HIRING_DIFFICULTY_BREAKDOWN_CONFIG_MAP,
  [POSTING_DURATION_BREAKDOWN_CONFIG_MAP.identifierKey]: POSTING_DURATION_BREAKDOWN_CONFIG_MAP,
  [ESTIMATED_SALARY_DETAILS_CONFIG_MAP.identifierKey]: ESTIMATED_SALARY_DETAILS_CONFIG_MAP,
  [GENDER_DIVERSITY_CONFIG_MAP.identifierKey]: GENDER_DIVERSITY_CONFIG_MAP,
  [ETHNIC_DIVERSITY_CONFIG_MAP.identifierKey]: ETHNIC_DIVERSITY_CONFIG_MAP,
  [TOP_EMPLOYERS_CONFIG_MAP.identifierKey]: TOP_EMPLOYERS_CONFIG_MAP,
  [TOP_TITLES_CONFIG_MAP.identifierKey]: TOP_TITLES_CONFIG_MAP,
  [TOP_SKILLS_CONFIG_MAP.identifierKey]: TOP_SKILLS_CONFIG_MAP,
}

export const COMPETITOR_INSIGHTS_WIDGETS_CONFIG_MAP = {
  [UPDATES_CONFIG_MAP.identifierKey]: UPDATES_CONFIG_MAP,
  [COMPETITOR_TREND_CONFIG_MAP.identifierKey]: COMPETITOR_TREND_CONFIG_MAP,
  [LOCATION_WISE_CHANGES_CONFIG_MAP.identifierKey]: LOCATION_WISE_CHANGES_CONFIG_MAP,
  [JOB_QUALITY_CONFIG_MAP.identifierKey]: JOB_QUALITY_CONFIG_MAP,
  [TOP_COMPETITORS_CONFIG_MAP.identifierKey]: TOP_COMPETITORS_CONFIG_MAP,
}

const MARKET_INSIGHTS_LOCAL_FILTERS = {

}

export const COMPETITOR_INSIGHTS_LOCAL_FILTERS = {
  competitorTrendTab: "Recruitment spend",
  locationWiseChangesCompetitors: "",
  locationWiseChangesMetric: "job-postings",
  locationWiseChangesCompetitor: "-NULL",
  topCompetitorsSort: "All",
}

export const getLocalFilters = ({ selectedTab, competitors }) => {
  if (selectedTab === TABS[0]?.label) {
    return {
      ...MARKET_INSIGHTS_LOCAL_FILTERS,
    }
  }
  if (selectedTab === TABS[1]?.label) {
    return {
      ...COMPETITOR_INSIGHTS_LOCAL_FILTERS,
      locationWiseChangesCompetitors: JSON.stringify(competitors),
    }
  }
}

export const getOrderedWidgets = (dashboards, selectedTab) => {
  if (!selectedTab) return []
  const config = TABS?.find(item => item.label === selectedTab)
  const configMap = selectedTab === TABS[0]?.label ? MARKET_INSIGHTS_WIDGETS_CONFIG_MAP : COMPETITOR_INSIGHTS_WIDGETS_CONFIG_MAP
  const widgets = (dashboards[config?.dashboardMapIdentifierKey]?.main || [])
  if (!widgets?.length) return []
  const filteredWidgets = widgets
    .filter(widget => {
      const map = Object.keys(configMap).find(key => widget.widgetId.startsWith(key))
      return !!map
    })
  const orderedWidgets = [
    ...new Set(filteredWidgets.map(widget => widget.widgetPosition.row))
  ]
    .sort((a, b) => a - b)
    .map(row => {
      const columns = filteredWidgets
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
  suffix = "",
  selectedTab = ""
}) => {
  const productId = selectedTab === TABS[0]?.label ? MARKET_INSIGHTS_IDENTIFIERS.apiIdentifierKey : COMPETITOR_INSIGHTS_IDENTIFIERS.apiIdentifierKey
  if (!widgets?.length || !filters) return []
  if (selectedTab === TABS[1]?.label && !filters?.[GLOBAL_FILTER_KEYS.CLIENT_ID]) return []
  const { dashboardId, filterId, ...filtersWithoutDb } = filters
  const payload = Object.values(widgets).map((widget, index) => {
    const payload = widget?.buildPayload({ filters: filtersWithoutDb })
    const queryKey = widget?.buildQueryKey({ filters: filtersWithoutDb, suffix })

    return {
      queryKey,
      payload,
      apiIdentifier: widget?.widgetId,
      enabled,
      suffix,
      productId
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

export const dropdownFormatter = (key, selectedOptionLabel) => (
  <>
    <strong>{`${key}`} :&nbsp;</strong>
    <span>{selectedOptionLabel || ""}</span>
  </>
);

export const getAgencyId = ({ hierarchy, filters }) => {
  const result = searchHierarchyData(hierarchy, filters, PROGRAMMATIC_IDENTIFIERS);
  return result?.id?.[GLOBAL_FILTER_KEYS.AGENCY_ID] || ""
}
