import { GLOBAL_FILTER_KEYS, PROGRAMMATIC_IDENTIFIERS } from "../../../constants/AppConstants";
import { JOBGROUP_GROUP } from "../constants";
import { JOB_QUALITY_WIDGET_IDENTIFIER } from "../helpers";

const JOB_AGGREGATED_JOB_SCORE_WIDGET_IDENTIFIER = "quality_of_jobs_detailed_insights_job_level_score"

export const getWidgetId = ({ apiDashboards, widgetId }) => {
  const mainWidget = apiDashboards?.programmatic?.main?.find(item => item.widgetId.startsWith(JOB_QUALITY_WIDGET_IDENTIFIER))
  const widgetList = mainWidget?.detailedInsights || []
  const id = widgetList.find(item => item.widgetId.startsWith(widgetId))?.widgetId
  return id
}

export const buildPayload = ({
  filters,
  type,
  apiDashboards,
  entityId,
  enabled
}) => {
  if (!filters) return null

  const { dashboardId, filterId, ...filtersWithoutDb } = filters
  const productId = PROGRAMMATIC_IDENTIFIERS.apiIdentifierKey
  const keys = [
    ...Object.values(GLOBAL_FILTER_KEYS),
    "useOldNewTable"
  ]

  const filterMap = keys.reduce((acc, key) => {
    if (filtersWithoutDb[key]) {
      acc[key] = filtersWithoutDb[key]
    }
    return acc
  }, {})

  const idKey = type === JOBGROUP_GROUP ? GLOBAL_FILTER_KEYS.JOB_GROUP_ID : GLOBAL_FILTER_KEYS.CAMPAIGN_ID
  filterMap[idKey] = entityId
  const payload = { filters: filterMap }

  const widgetIdentifier = getWidgetId({ apiDashboards, widgetId: JOB_AGGREGATED_JOB_SCORE_WIDGET_IDENTIFIER })

  const queryKey = [widgetIdentifier, filterMap]

  return {
    queryKey,
    payload,
    apiIdentifier: widgetIdentifier,
    enabled,
    productId,
  }
}
