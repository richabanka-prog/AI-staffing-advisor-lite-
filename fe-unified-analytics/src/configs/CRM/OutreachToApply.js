export const OUTREACH_TO_APPLY_CONFIG = {
  showTitle: true,
  title: "Outreach to apply",
  optionSelection: true,
  mobileIcon: "CRM__mobile",
  emailIcon: "CRM__email",
  valueKey: "value",
  renderedKey: "rendered",
  campaignsCountTargetKey: "crm_engagement_rate.campaigns_count",
  campaignsCountValueKey: "value",
  campaignUpdateFilter: "crm_engagement_rate.campaign",
  dynamicOptionSelection: true,
  isTriggerLocalFilterRequired: true,
  dataTimeKey: "crm_engagement_rate.prev_current",
  filterTargetKey1: "campaign",
  filterTargets: [
    {
      name: "date",
      target: "crm_engagement_rate.trend_period_filter",
      value: "value",
    },
    {
      name: "campaigns",
      target: "crm_engagement_rate.campaigns",
      value: "value",
    },
    {
      name: "campaign",
      target: "crm_engagement_rate.campaign",
      value: "value",
    },
  ],
  labelMap: [
    {
      name: "Delivery rate",
      descriptionTargetKey: "crm_engagement_rate.delivery_rate",
      descriptionValueKey: "rendered",
      diffFromLastMonthTargetKey: "total_sends_diff_from_last_month",
      diffFromLastMonthValueKey: "rendered",
      emailCountTargetKey: "crm_engagement_rate.total_sends_by_email",
      emailCountValueKey: "value",
      emailPercentageTargetKey:
        "crm_engagement_rate.total_sends_by_email_percentage",
      emailPercentageValueKey: "rendered",
      smsCountTargetKey: "crm_engagement_rate.total_sends_by_sms",
      smsCountValueKey: "value",
      smsPercentageTargetKey:
        "crm_engagement_rate.total_sends_by_sms_percentage",
      smsPercentageValueKey: "rendered",
      progressBarColor: "#00AA77",
      progressBarTargetKey: "crm_engagement_rate.delivery_rate",
      progressBarValueKey: "value",
    },
    {
      name: "Open rate",
      descriptionTargetKey: "crm_engagement_rate.open_rate",
      descriptionValueKey: "rendered",
      diffFromLastMonthTargetKey: "open_rate_diff_from_last_month",
      diffFromLastMonthValueKey: "rendered",
      emailCountTargetKey: "crm_engagement_rate.opened_by_email",
      emailCountValueKey: "value",
      emailPercentageTargetKey:
        "crm_engagement_rate.opened_by_email_percentage",
      emailPercentageValueKey: "rendered",
      progressBarColor: "#0044AA",
      progressBarTargetKey: "crm_engagement_rate.open_rate",
      progressBarValueKey: "value",
    },
    {
      name: "Click rate",
      descriptionTargetKey: "crm_engagement_rate.click_rate",
      descriptionValueKey: "rendered",
      diffFromLastMonthTargetKey: "click_rate_diff_from_last_month",
      diffFromLastMonthValueKey: "rendered",
      emailCountTargetKey: "crm_engagement_rate.clicked_by_email",
      emailCountValueKey: "value",
      emailPercentageTargetKey:
        "crm_engagement_rate.clicked_by_email_percentage",
      emailPercentageValueKey: "rendered",
      smsCountTargetKey: "crm_engagement_rate.clicked_by_sms",
      smsCountValueKey: "value",
      smsPercentageTargetKey: "crm_engagement_rate.clicked_by_sms_percentage",
      smsPercentageValueKey: "rendered",
      progressBarColor: "#6F4ECC",
      progressBarTargetKey: "crm_engagement_rate.click_rate",
      progressBarValueKey: "value",
    },
    {
      name: "Unsubscribe rate",
      descriptionTargetKey: "crm_engagement_rate.unsubscribe_rate",
      descriptionValueKey: "rendered",
      diffFromLastMonthTargetKey: "unsubscribe_rate_diff_from_last_month",
      diffFromLastMonthValueKey: "rendered",
      emailCountTargetKey: "crm_engagement_rate.unsubscribed_by_email",
      emailCountValueKey: "value",
      emailPercentageTargetKey:
        "crm_engagement_rate.unsubscribed_by_email_percentage",
      emailPercentageValueKey: "rendered",
      smsCountTargetKey: "crm_engagement_rate.unsubscribed_by_sms",
      smsCountValueKey: "value",
      smsPercentageTargetKey:
        "crm_engagement_rate.unsubscribed_by_sms_percentage",
      smsPercentageValueKey: "rendered",
      progressBarColor: "#E74B4B",
      progressBarTargetKey: "crm_engagement_rate.unsubscribe_rate",
      progressBarValueKey: "value",
      showReverseTrendIcon: true,
    },
  ],
};

export const OUTREACH_TO_APPLY_DATA = [
  {
    "crm_engagement_rate.prev_current": {
      value: "Previous",
    },
    "crm_engagement_rate.total_sends": {
      value: 756,
    },
    "crm_engagement_rate.total_sends_by_email_percentage": {
      value: 0.998677,
      rendered: "99.87%",
    },
    "crm_engagement_rate.total_sends_by_email": {
      value: 755,
    },
    "crm_engagement_rate.total_sends_by_sms_percentage": {
      value: 0.001323,
      rendered: "0.13%",
    },
    "crm_engagement_rate.total_sends_by_sms": {
      value: 1,
    },
    "crm_engagement_rate.open_rate": {
      value: 0.572751,
      rendered: "57.28%",
    },
    "crm_engagement_rate.opened_by_email_percentage": {
      value: 1,
      rendered: "100.00%",
      filterable_value: "1.0",
    },
    "crm_engagement_rate.opened_by_email": {
      value: 433,
    },
    "crm_engagement_rate.click_rate": {
      value: 0.075397,
      rendered: "7.54%",
    },
    "crm_engagement_rate.clicked_by_email_percentage": {
      value: 1,
      rendered: "100.00%",
      filterable_value: "1.0",
    },
    "crm_engagement_rate.clicked_by_email": {
      value: 57,
    },
    "crm_engagement_rate.clicked_by_sms_percentage": {
      value: 0,
      rendered: "0.00%",
    },
    "crm_engagement_rate.clicked_by_sms": {
      value: 0,
    },
    "crm_engagement_rate.unsubscribe_rate": {
      value: 0,
      rendered: "0.00%",
    },
    "crm_engagement_rate.unsubscribed_by_email_percentage": {
      value: 0,
      rendered: "0.00%",
    },
    "crm_engagement_rate.unsubscribed_by_email": {
      value: 0,
    },
    "crm_engagement_rate.unsubscribed_by_sms_percentage": {
      value: 0,
      rendered: "0.00%",
    },
    "crm_engagement_rate.unsubscribed_by_sms": {
      value: 0,
    },
    "crm_engagement_rate.campaigns_count": {
      value: 3,
    },
    total_sends_diff_from_last_month: {
      value: null,
      rendered: "null",
    },
    open_rate_diff_from_last_month: {
      value: null,
      rendered: "null",
    },
    click_rate_diff_from_last_month: {
      value: null,
      rendered: "null",
    },
    unsubscribe_rate_diff_from_last_month: {
      value: null,
      rendered: "null",
    },
  },
  {
    "crm_engagement_rate.prev_current": {
      value: "Current",
    },
    "crm_engagement_rate.total_sends": {
      value: 2,
    },
    "crm_engagement_rate.total_sends_by_email_percentage": {
      value: 1,
      rendered: "100.00%",
      filterable_value: "1.0",
    },
    "crm_engagement_rate.total_sends_by_email": {
      value: 2,
    },
    "crm_engagement_rate.total_sends_by_sms_percentage": {
      value: 0,
      rendered: "0.00%",
    },
    "crm_engagement_rate.total_sends_by_sms": {
      value: 0,
    },
    "crm_engagement_rate.open_rate": {
      value: 1.5,
      rendered: "150.00%",
    },
    "crm_engagement_rate.opened_by_email_percentage": {
      value: 1,
      rendered: "100.00%",
      filterable_value: "1.0",
    },
    "crm_engagement_rate.opened_by_email": {
      value: 3,
    },
    "crm_engagement_rate.click_rate": {
      value: 0,
      rendered: "0.00%",
    },
    "crm_engagement_rate.clicked_by_email_percentage": {
      value: 0,
      rendered: "0.00%",
    },
    "crm_engagement_rate.clicked_by_email": {
      value: 0,
    },
    "crm_engagement_rate.clicked_by_sms_percentage": {
      value: 0,
      rendered: "0.00%",
    },
    "crm_engagement_rate.clicked_by_sms": {
      value: 0,
    },
    "crm_engagement_rate.unsubscribe_rate": {
      value: 0,
      rendered: "0.00%",
    },
    "crm_engagement_rate.unsubscribed_by_email_percentage": {
      value: 0,
      rendered: "0.00%",
    },
    "crm_engagement_rate.unsubscribed_by_email": {
      value: 0,
    },
    "crm_engagement_rate.unsubscribed_by_sms_percentage": {
      value: 0,
      rendered: "0.00%",
    },
    "crm_engagement_rate.unsubscribed_by_sms": {
      value: 0,
    },
    "crm_engagement_rate.campaigns_count": {
      value: 2,
    },
    total_sends_diff_from_last_month: {
      value: -0.9973544973544973,
      rendered: "-99.74%",
    },
    open_rate_diff_from_last_month: {
      value: 1.618939120141213,
      rendered: "161.89%",
    },
    click_rate_diff_from_last_month: {
      value: -0.13164010189419137,
      rendered: "-13.16%",
    },
    unsubscribe_rate_diff_from_last_month: {
      value: null,
      rendered: "null",
    },
  },
];
