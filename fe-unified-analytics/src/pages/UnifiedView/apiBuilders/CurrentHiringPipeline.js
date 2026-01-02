import CurrentHiringPipelineWidget from "../../../widgets/UnifiedView/CurrentHiringPipeline";
import { LOOKER_FILTER_KEYS } from "../../../constants/AppConstants";

const ADDITIONAL_FILTERS = [
  { globalKey: "useOldNewTable", localKey: "useOldNewTable" }
]

const WIDGET_IDENTIFIER = "unified_view_current_hiring_pipeline"

export const buildQueryKey = ({
  advancedFilterOptions = [],
  filters,
}) => {
  const keys = [
    ...Object.values(LOOKER_FILTER_KEYS),
    ...advancedFilterOptions?.map((item) => item.filter),
    "date"
  ]

  const filterMap = keys.reduce((acc, key) => {
    if (filters[key]) {
      acc[key] = filters[key]
    }
    return acc
  }, {})

  ADDITIONAL_FILTERS.forEach((item) => {
    if (filters[item.globalKey]) {
      filterMap[item.localKey] = filters[item.globalKey]
    }
  })

  return [WIDGET_IDENTIFIER, filterMap]
}

export const buildPayload = ({
  filters,
  advancedFilterOptions = []
}) => {
  const keys = [
    ...Object.values(LOOKER_FILTER_KEYS),
    ...advancedFilterOptions?.map((item) => item.filter),
    "date"
  ]

  const filterMap = keys.reduce((acc, key) => {
    if (filters[key]) {
      acc[key] = filters[key]
    }
    return acc
  }, {})

  ADDITIONAL_FILTERS.forEach((item) => {
    if (filters[item.globalKey]) {
      filterMap[item.localKey] = filters[item.globalKey]
    }
  })

  return {
    filters: filterMap,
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

  return filterProps
}

export const CONFIG = {
  "showTitle": true,
  "title": "Current hiring pipeline",
  "openReqKey": "Open Jobs",
  "activeCandidatesKey": "Candidate Count",
  "estimatedHireKey": "Estimatehire",
  "columns": [
    {
      "title": "Stage",
      "key": "Stage",
    },
    {
      "title": "Candidates",
      "key": "Candidate Count",
      "type": "number"
    },
    {
      "title": "Percentage of active candidates",
      "key": "Percent of Current Hiring Pipeline Count",
    },
    {
      "title": "Average time in stage",
      "key": "Average Time in Stage (in min)",
      "type": "time"
    }
  ]
}

export const CURRENT_HIRING_PIPELINE_CONFIG_MAP = {
  buildFilterProps,
  buildPayload,
  buildQueryKey,
  identifierKey: WIDGET_IDENTIFIER,
  Component: CurrentHiringPipelineWidget,
  downloadedFileName: "Current hiring pipeline",
  config: CONFIG
}
