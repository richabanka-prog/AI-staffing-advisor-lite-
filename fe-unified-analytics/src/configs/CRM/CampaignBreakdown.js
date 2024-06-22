export const CAMPAIGN_BREAKDOWN_CONFIG = {
  showTitle: true,
  title: "Campaign breakdown",
  sortSelection: true,
  sortFilterKey: "crm_engagement_rate.sort_by",
  columns: [
    {
      title: "Campaign",
      dataTargetKey: "crm_engagement_rate.campaign",
      dataValueKey: "value",
    },
    {
      title: "Campaign type",
      dataTargetKey: "crm_engagement_rate.delivery_channel",
      dataValueKey: "value",
    },
    {
      title: "Delivery rate",
      dataTargetKey: "crm_engagement_rate.delivery_rate",
      dataValueKey: "rendered",
    },
    {
      title: "Open rate",
      dataTargetKey: "crm_engagement_rate.open_rate",
      dataValueKey: "rendered",
    },
    {
      title: "Click rate",
      dataTargetKey: "crm_engagement_rate.click_rate",
      dataValueKey: "rendered",
    },
    {
      title: "Audience",
      dataTargetKey: "crm_engagement_rate.audience",
      dataValueKey: "value",
      type: "number",
    },
    {
      title: "Delivery",
      dataTargetKey: "crm_engagement_rate.delivered",
      dataValueKey: "value",
      type: "number",
    },
    {
      title: "Unique opens",
      dataTargetKey: "crm_engagement_rate.unique_opens",
      dataValueKey: "value",
      type: "number",
    },
  ],
  sortOptions: [
    {
      key: "All",
      display: "All",
    },
    {
      key: "Low Open rate",
      display: "Low Open rate",
    },
    {
      key: "High Open rate",
      display: "High Open rate",
    },
    {
      key: "Low Click rate",
      display: "Low Click rate",
    },
    {
      key: "High Click rate",
      display: "High Click rate",
    },
  ],
  filterTargets: [
    {
      name: "sort",
      target: "crm_engagement_rate.sort_by",
      value: "value",
    },
  ],
};

export const CAMPAIGN_BREAKDOWN_DATA = [
  {
    "crm_engagement_rate.campaign": {
      value: null,
      filterable_value: "NULL",
    },
    "crm_engagement_rate.delivery_channel": {
      value: "SMS",
    },
    "crm_engagement_rate.delivery_rate": {
      value: 1.32923,
      rendered: "132.92%",
    },
    "crm_engagement_rate.open_rate": {
      value: 0,
      rendered: "0.00%",
    },
    "crm_engagement_rate.click_rate": {
      value: 0.086508,
      rendered: "8.65%",
    },
    "crm_engagement_rate.audience": {
      value: 7879,
      rendered: "7,879",
    },
    "crm_engagement_rate.delivered": {
      value: 10473,
      rendered: "10,473",
    },
    "crm_engagement_rate.unique_opens": {
      value: 0,
    },
  },
  {
    "crm_engagement_rate.campaign": {
      value: "8bacfce0-af51-47fe-a929-2f187e255ac5",
      filterable_value: '"8bacfce0-af51-47fe-a929-2f187e255ac5"',
    },
    "crm_engagement_rate.delivery_channel": {
      value: "EMAIL",
    },
    "crm_engagement_rate.delivery_rate": {
      value: 0.5,
      rendered: "50.00%",
    },
    "crm_engagement_rate.open_rate": {
      value: 1,
      rendered: "100.00%",
      filterable_value: "1.0",
    },
    "crm_engagement_rate.click_rate": {
      value: 0,
      rendered: "0.00%",
    },
    "crm_engagement_rate.audience": {
      value: 2,
    },
    "crm_engagement_rate.delivered": {
      value: 1,
    },
    "crm_engagement_rate.unique_opens": {
      value: 1,
    },
  },
  {
    "crm_engagement_rate.campaign": {
      value: "bc974d24-b52f-4899-9a47-85142162e743",
      filterable_value: '"bc974d24-b52f-4899-9a47-85142162e743"',
    },
    "crm_engagement_rate.delivery_channel": {
      value: "EMAIL",
    },
    "crm_engagement_rate.delivery_rate": {
      value: 0.5,
      rendered: "50.00%",
    },
    "crm_engagement_rate.open_rate": {
      value: 2,
      rendered: "200.00%",
      filterable_value: "2.0",
    },
    "crm_engagement_rate.click_rate": {
      value: 0,
      rendered: "0.00%",
    },
    "crm_engagement_rate.audience": {
      value: 2,
    },
    "crm_engagement_rate.delivered": {
      value: 1,
    },
    "crm_engagement_rate.unique_opens": {
      value: 2,
    },
  },
];
