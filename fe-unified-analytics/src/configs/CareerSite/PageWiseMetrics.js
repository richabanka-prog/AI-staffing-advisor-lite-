
export const PAGE_WISE_METRICS_CONFIG = {
  showTitle: true,
  title: "Page wise metrics",
  sortSelection: true,
  columns: [
    {
      title: "Page",
      dataTargetKey: "career_site_events.page_title",
      dataValueKey: "value",
    },
    // {
    //   title: "CTR%",
    //   dataTargetKey: "hiring_funnel.ctr",
    //   dataValueKey: "value",
    //   type: "percentage"
    // },
    // {
    //   title: "Bounce rate",
    //   dataTargetKey: "hiring_funnel.bounce",
    //   dataValueKey: "value",
    //   type: "percentage"
    // },
    {
      title: "Average time spent",
      dataTargetKey: "career_site_events.session_duration",
      dataValueKey: "rendered",
    },
    {
      title: "Unique vistors",
      dataTargetKey: "career_site_events.unique_user",
      dataValueKey: "value",
      type: "number"
    },
    {
      title: "Total vistors",
      dataTargetKey: "career_site_events.total_event_count",
      dataValueKey: "value",
      type: "number"
    },
  ],
  sortOptions: [
    {
      "key": "All",
      "display": "All"
    },
    {
      "key": "Low CTR%",
      "display": "Low CTR%"
    },
    {
      "key": "High CTR%",
      "display": "High CTR%"
    },
    {
      "key": "High bounce rate",
      "display": "High bounce rate"
    },
    {
      "key": "Low bounce rate",
      "display": "Low bounce rate"
    },
    {
      "key": "Low visitors",
      "display": "Low visitors"
    },
  ]
}

export const PAGE_WISE_METRICS_DATA = [
  {
    "career_site_events.event_month": {
      "value": "2024-04",
    },
    "career_site_events.page_title": {
      "value": "Sales Associate job in Charlottetown at SportChek"
    },
    "career_site_events.session_duration": {
      "value": 0.000574411169,
      "rendered": "0:00:50"
    },
    "career_site_events.unique_user": {
      "value": 45
    },
    "career_site_events.total_event_count": {
      "value": 88
    }
  },
  {
    "career_site_events.event_month": {
      "value": "2024-04",
    },
    "career_site_events.page_title": {
      "value": "Mindfield Careers"
    },
    "career_site_events.session_duration": {
      "value": 17.060506009845,
      "rendered": "1:27:08"
    },
    "career_site_events.unique_user": {
      "value": 706
    },
    "career_site_events.total_event_count": {
      "value": 3488,
      "rendered": "3,488"
    }
  },
  {
    "career_site_events.event_month": {
      "value": "2024-04",
    },
    "career_site_events.page_title": {
      "value": "Automotive Parts Advisor job in Winnipeg at PartSource"
    },
    "career_site_events.session_duration": {
      "value": 0.000780093483,
      "rendered": "0:01:07"
    },
    "career_site_events.unique_user": {
      "value": 23
    },
    "career_site_events.total_event_count": {
      "value": 52
    }
  },
  {
    "career_site_events.event_month": {
      "value": "2024-04",
    },
    "career_site_events.page_title": {
      "value": "Sales Associate (Hard Goods - General) job in Saint John at SportChek | Mindfield Careers",
      "filterable_value": "\"Sales Associate (Hard Goods - General) job in Saint John at SportChek | Mindfield Careers\""
    },
    "career_site_events.session_duration": {
      "value": 0.000924652778,
      "rendered": "0:01:20"
    },
    "career_site_events.unique_user": {
      "value": 1
    },
    "career_site_events.total_event_count": {
      "value": 1
    }
  },
  {
    "career_site_events.event_month": {
      "value": "2024-04",
    },
    "career_site_events.page_title": {
      "value": "Retail Associate job in Smiths Falls at Mindfield | Mindfield Careers"
    },
    "career_site_events.session_duration": {
      "value": 0.003808287037,
      "rendered": "0:05:29"
    },
    "career_site_events.unique_user": {
      "value": 3
    },
    "career_site_events.total_event_count": {
      "value": 5
    }
  }
]
