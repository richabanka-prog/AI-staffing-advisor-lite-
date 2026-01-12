import OutreachToApplyWidget from "../../../widgets/CRM/OutreachToApply";
import { GLOBAL_FILTER_KEYS } from "../../../constants/AppConstants";

const ADDITIONAL_FILTERS = [
  { globalKey: "outreachToApplyCampaign", localKey: "outreachCampaign" },
  { globalKey: "useOldNewTable", localKey: "useOldNewTable" }
]

const WIDGET_IDENTIFIER = "crm_outreach_to_apply"

export const buildQueryKey = ({
  advancedFilterOptions = [],
  filters,
}) => {
  const keys = [
    ...Object.values(GLOBAL_FILTER_KEYS),
    ...advancedFilterOptions?.map((item) => item.filter),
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
    ...Object.values(GLOBAL_FILTER_KEYS),
    ...advancedFilterOptions?.map((item) => item.filter),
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
  "title": "Outreach to apply",
  "optionSelection": true,
  icons: {
    mobile: "CRM__mobile",
    email: "CRM__email",
  },
  "campaignsKey": "Campaigns Count",
  "campaignUpdateFilter": "outreachToApplyCampaign",
  "prevCurrentKey": "Prev Current",
  "filterTargets": [
    {
      globalKey: "campaigns",
      localKey: "campaigns",
    },
    {
      globalKey: "outreachToApplyCampaign",
      localKey: "campaign",
    },
  ],
  "metrics": [
    {
      "name": "Delivery rate",
      "key": "Delivery Rate",
      "diffKey": "Totalsendsdifffromlastmonth",
      "emailCountKey": "Total Sends By Email",
      "emailPercentageKey": "Total Sends By Email Percentage",
      "smsCountKey": "Total Sends By Sms",
      "smsPercentageKey": "Total Sends By Sms Percentage",
      "progressBarColor": "#00AA77",
      "progressBarKey": "Delivery Rate",
    },
    {
      "name": "Open rate",
      "key": "Open Rate",
      "diffKey": "Openratedifffromlastmonth",
      "emailCountKey": "Opened By Email",
      "emailPercentageKey": "Opened By Email Percentage",
      "progressBarColor": "#0044AA",
      "progressBarKey": "Open Rate",
    },
    {
      "name": "Click rate",
      "key": "Click Rate",
      "diffKey": "Clickratedifffromlastmonth",
      "emailCountKey": "Clicked By Email",
      "emailPercentageKey": "Clicked By Email Percentage",
      "progressBarColor": "#6F4ECC",
      "progressBarKey": "Click Rate",
    },
    {
      "name": "Unsubscribe rate",
      "key": "Unsubscribe Rate",
      "diffKey": "Unsubscriberatedifffromlastmonth",
      "emailCountKey": "Unsubscribed By Email",
      "emailPercentageKey": "Unsubscribed By Email Percentage",
      "smsCountKey": "Unsubscribed By Sms",
      "smsPercentageKey": "Unsubscribed By Sms Percentage",
      "progressBarColor": "#E74B4B",
      "progressBarKey": "Unsubscribe Rate",
      "showReverseTrendIcon": true
    }
  ]
}

export const OUTREACH_TO_APPLY_CONFIG_MAP = {
  buildFilterProps,
  buildPayload,
  buildQueryKey,
  identifierKey: WIDGET_IDENTIFIER,
  Component: OutreachToApplyWidget,
  downloadedFileName: "Outreach to Apply",
  config: CONFIG
}