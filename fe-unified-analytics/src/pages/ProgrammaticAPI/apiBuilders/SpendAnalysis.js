import { getDate, isLastDayOfMonth } from "date-fns";

import SpendPredictionWidget from "../../../widgets/Programmatic/SpendPredictionWidget";

import { DATE_OPTIONS, LOOKER_FILTER_KEYS } from "../../../constants/AppConstants";
import { parseDateToCurrentTimezone } from "../../../utils/dateHelpers";

const ADDITIONAL_FILTERS = [
  { globalKey: "useOldNewTable", localKey: "useOldNewTable" },
]

const NOT_JOB_FIELDS = [
  "campaign_name",
  "client_name",
  "agency_id",
  "campaign_id",
  "client_id",
  "currency_rate",
  "entity_parameter",
  "event_publisher_date",
  "exchange_visibility",
  "job_group_id",
  "pixel_config",
  "publisher_name",
  "job_group_name",
  "account_id",
  "sub_account_id",
  "old_new_data",
]

const WIDGET_IDENTIFIER = "spend_analysis"

export const buildQueryKey = ({ advancedFilterOptions, filters }) => {
  const keys = [
    ...Object.values(LOOKER_FILTER_KEYS),
    ...advancedFilterOptions.map((item) => item.filter),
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
  advancedFilterOptions
}) => {
  const keys = [
    ...Object.values(LOOKER_FILTER_KEYS),
    ...advancedFilterOptions.map((item) => item.filter),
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

  const shouldDisplayBudget = (() => {
    const dateFilter = filters[LOOKER_FILTER_KEYS.DATE_PROJECTED_SPEND]
    let isDateValid = dateFilter?.startsWith("this month") ||
      (DATE_OPTIONS.find(
        (item) => item.key === "this month"
      ).getDateFilterStringTillEnd() === dateFilter)

    let isMonthFilter = false
    if (!isDateValid) {
      let [start, end] = dateFilter.split(" to ")
      start = parseDateToCurrentTimezone(start.split(" ")[0], "yyyy-MM-dd")
      end = parseDateToCurrentTimezone(end.split(" ")[0], "yyyy-MM-dd")
      isMonthFilter = (getDate(start) === 1 && isLastDayOfMonth(end))
    }

    isDateValid = isDateValid || isMonthFilter

    const filtersApplied = Object.entries(filters)
    const isJobFiltersApplied = filtersApplied.filter(([key]) => {
      const suffix = key.split(".").pop();
      return !NOT_JOB_FIELDS.includes(suffix)
    }).some(([_, value]) => !!value?.value)
    return isDateValid && (!isJobFiltersApplied)
  })()

  return { ...filterProps, shouldDisplayBudget }
}

export const SPEND_ANALYSIS_CONFIG_MAP = {
  buildPayload,
  buildQueryKey,
  buildFilterProps,
  identifierKey: WIDGET_IDENTIFIER,
  Component: SpendPredictionWidget,
  downloadedFileName: "Spend analysis"
}
