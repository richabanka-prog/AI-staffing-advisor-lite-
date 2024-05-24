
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
    {
      title: "Bounce rate",
      dataTargetKey: "bounce_rate.bounce_rate",
      dataValueKey: "value",
      type: "number"
    },
    {
      title: "Average time spent",
      dataTargetKey: "career_site_events.average_session_duration",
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
      dataTargetKey: "career_site_events.total_users",
      dataValueKey: "value",
      type: "number"
    },
  ],
  sortOptions: [
    {
      "key": "All",
      "display": "All"
    },
    // {
    //   "key": "Low CTR%",
    //   "display": "Low CTR%"
    // },
    // {
    //   "key": "High CTR%",
    //   "display": "High CTR%"
    // },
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
      "value": "2024-05",
      "links": [
        {
          "label": "by Event Week",
          "label_prefix": "by",
          "label_value": "Event Week",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_week,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        },
        {
          "label": "by Event Date",
          "label_prefix": "by",
          "label_value": "Event Date",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_date,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        }
      ]
    },
    "career_site_events.page_title": {
      "value": "Work as Data Scientist at Joveo in India"
    },
    "bounce_rate.bounce_rate": {
      "value": 0.6710716666666667,
      "rendered": "67.11%"
    },
    "career_site_events.average_session_duration": {
      "value": 0.000003198517,
      "rendered": "0:00:00",
      "filterable_value": "0.000003198517"
    },
    "career_site_events.unique_user": {
      "value": 35
    },
    "career_site_events.total_users": {
      "value": 37
    }
  },
  {
    "career_site_events.event_month": {
      "value": "2024-05",
      "links": [
        {
          "label": "by Event Week",
          "label_prefix": "by",
          "label_value": "Event Week",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_week,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        },
        {
          "label": "by Event Date",
          "label_prefix": "by",
          "label_value": "Event Date",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_date,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        }
      ]
    },
    "career_site_events.page_title": {
      "value": "Sales Associate (Clothing) job in Etobicoke at SportChek"
    },
    "bounce_rate.bounce_rate": {
      "value": 0.6710716666666667,
      "rendered": "67.11%"
    },
    "career_site_events.average_session_duration": {
      "value": 0.005530205366,
      "rendered": "0:07:58"
    },
    "career_site_events.unique_user": {
      "value": 22
    },
    "career_site_events.total_users": {
      "value": 24
    }
  },
  {
    "career_site_events.event_month": {
      "value": "2024-05",
      "links": [
        {
          "label": "by Event Week",
          "label_prefix": "by",
          "label_value": "Event Week",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_week,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        },
        {
          "label": "by Event Date",
          "label_prefix": "by",
          "label_value": "Event Date",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_date,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        }
      ]
    },
    "career_site_events.page_title": {
      "value": "Sales Associate job in London at Pro Hockey Life"
    },
    "bounce_rate.bounce_rate": {
      "value": 0.671006,
      "rendered": "67.10%"
    },
    "career_site_events.average_session_duration": {
      "value": 0.000168885031,
      "rendered": "0:00:15"
    },
    "career_site_events.unique_user": {
      "value": 2
    },
    "career_site_events.total_users": {
      "value": 2
    }
  },
  {
    "career_site_events.event_month": {
      "value": "2024-05",
      "links": [
        {
          "label": "by Event Week",
          "label_prefix": "by",
          "label_value": "Event Week",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_week,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        },
        {
          "label": "by Event Date",
          "label_prefix": "by",
          "label_value": "Event Date",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_date,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        }
      ]
    },
    "career_site_events.page_title": {
      "value": "Retail Customer Advisor Lead job in Regina at SportChek"
    },
    "bounce_rate.bounce_rate": {
      "value": 0.6766545,
      "rendered": "67.67%"
    },
    "career_site_events.average_session_duration": {
      "value": 0.006440983796,
      "rendered": "0:09:17"
    },
    "career_site_events.unique_user": {
      "value": 3
    },
    "career_site_events.total_users": {
      "value": 3
    }
  },
  {
    "career_site_events.event_month": {
      "value": "2024-05",
      "links": [
        {
          "label": "by Event Week",
          "label_prefix": "by",
          "label_value": "Event Week",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_week,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        },
        {
          "label": "by Event Date",
          "label_prefix": "by",
          "label_value": "Event Date",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_date,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        }
      ]
    },
    "career_site_events.page_title": {
      "value": "Pro Shop Technician job in Rocky View County at Pro Hockey Life"
    },
    "bounce_rate.bounce_rate": {
      "value": 0.671006,
      "rendered": "67.10%"
    },
    "career_site_events.average_session_duration": {
      "value": 0.001150515046,
      "rendered": "0:01:39"
    },
    "career_site_events.unique_user": {
      "value": 2
    },
    "career_site_events.total_users": {
      "value": 3
    }
  },
  {
    "career_site_events.event_month": {
      "value": "2024-05",
      "links": [
        {
          "label": "by Event Week",
          "label_prefix": "by",
          "label_value": "Event Week",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_week,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        },
        {
          "label": "by Event Date",
          "label_prefix": "by",
          "label_value": "Event Date",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_date,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        }
      ]
    },
    "career_site_events.page_title": {
      "value": "Cashier job in Barrie at Pro Hockey Life | Mindfield Careers"
    },
    "bounce_rate.bounce_rate": {
      "value": 0.659906,
      "rendered": "65.99%"
    },
    "career_site_events.average_session_duration": {
      "value": 0.000115407986,
      "rendered": "0:00:10"
    },
    "career_site_events.unique_user": {
      "value": 2
    },
    "career_site_events.total_users": {
      "value": 2
    }
  },
  {
    "career_site_events.event_month": {
      "value": "2024-05",
      "links": [
        {
          "label": "by Event Week",
          "label_prefix": "by",
          "label_value": "Event Week",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_week,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        },
        {
          "label": "by Event Date",
          "label_prefix": "by",
          "label_value": "Event Date",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_date,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        }
      ]
    },
    "career_site_events.page_title": {
      "value": "Sales Associate (Hard Goods - General) job in Winnipeg at SportChek",
      "filterable_value": "\"Sales Associate (Hard Goods - General) job in Winnipeg at SportChek\""
    },
    "bounce_rate.bounce_rate": {
      "value": 0.6710716666666667,
      "rendered": "67.11%"
    },
    "career_site_events.average_session_duration": {
      "value": 0.000755536748,
      "rendered": "0:01:05"
    },
    "career_site_events.unique_user": {
      "value": 13
    },
    "career_site_events.total_users": {
      "value": 14
    }
  },
  {
    "career_site_events.event_month": {
      "value": "2024-05",
      "links": [
        {
          "label": "by Event Week",
          "label_prefix": "by",
          "label_value": "Event Week",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_week,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        },
        {
          "label": "by Event Date",
          "label_prefix": "by",
          "label_value": "Event Date",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_date,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        }
      ]
    },
    "career_site_events.page_title": {
      "value": "Sales Associate (Footwear) job in Ajax at SportChek"
    },
    "bounce_rate.bounce_rate": {
      "value": 0.6710716666666667,
      "rendered": "67.11%"
    },
    "career_site_events.average_session_duration": {
      "value": 0.005205002315,
      "rendered": "0:07:30"
    },
    "career_site_events.unique_user": {
      "value": 22
    },
    "career_site_events.total_users": {
      "value": 25
    }
  },
  {
    "career_site_events.event_month": {
      "value": "2024-05",
      "links": [
        {
          "label": "by Event Week",
          "label_prefix": "by",
          "label_value": "Event Week",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_week,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        },
        {
          "label": "by Event Date",
          "label_prefix": "by",
          "label_value": "Event Date",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_date,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        }
      ]
    },
    "career_site_events.page_title": {
      "value": "Driver job in Scarborough at PartSource"
    },
    "bounce_rate.bounce_rate": {
      "value": 0.671006,
      "rendered": "67.10%"
    },
    "career_site_events.average_session_duration": {
      "value": 8.1019e-8,
      "rendered": "0:00:00",
      "filterable_value": "0.000000081019"
    },
    "career_site_events.unique_user": {
      "value": 1
    },
    "career_site_events.total_users": {
      "value": 1
    }
  },
  {
    "career_site_events.event_month": {
      "value": "2024-05",
      "links": [
        {
          "label": "by Event Week",
          "label_prefix": "by",
          "label_value": "Event Week",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_week,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        },
        {
          "label": "by Event Date",
          "label_prefix": "by",
          "label_value": "Event Date",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_date,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        }
      ]
    },
    "career_site_events.page_title": {
      "value": "Sales Associate job in Spruce Grove at Mark's",
      "filterable_value": "\"Sales Associate job in Spruce Grove at Mark's\""
    },
    "bounce_rate.bounce_rate": {
      "value": 0.671006,
      "rendered": "67.10%"
    },
    "career_site_events.average_session_duration": {
      "value": 0.000153003472,
      "rendered": "0:00:13"
    },
    "career_site_events.unique_user": {
      "value": 1
    },
    "career_site_events.total_users": {
      "value": 1
    }
  },
  {
    "career_site_events.event_month": {
      "value": "2024-05",
      "links": [
        {
          "label": "by Event Week",
          "label_prefix": "by",
          "label_value": "Event Week",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_week,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        },
        {
          "label": "by Event Date",
          "label_prefix": "by",
          "label_value": "Event Date",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_date,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        }
      ]
    },
    "career_site_events.page_title": {
      "value": "Retail Customer Advisor Lead job in North Battleford at SportChek"
    },
    "bounce_rate.bounce_rate": {
      "value": 0.659906,
      "rendered": "65.99%"
    },
    "career_site_events.average_session_duration": {
      "value": 0.002280243056,
      "rendered": "0:03:17"
    },
    "career_site_events.unique_user": {
      "value": 1
    },
    "career_site_events.total_users": {
      "value": 1
    }
  },
  {
    "career_site_events.event_month": {
      "value": "2024-05",
      "links": [
        {
          "label": "by Event Week",
          "label_prefix": "by",
          "label_value": "Event Week",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_week,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        },
        {
          "label": "by Event Date",
          "label_prefix": "by",
          "label_value": "Event Date",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_date,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        }
      ]
    },
    "career_site_events.page_title": {
      "value": "Sales Associate job in Mississauga at Mark's | Mindfield Careers",
      "filterable_value": "\"Sales Associate job in Mississauga at Mark's | Mindfield Careers\""
    },
    "bounce_rate.bounce_rate": {
      "value": 0.659906,
      "rendered": "65.99%"
    },
    "career_site_events.average_session_duration": {
      "value": 0.000195050154,
      "rendered": "0:00:17"
    },
    "career_site_events.unique_user": {
      "value": 2
    },
    "career_site_events.total_users": {
      "value": 2
    }
  },
  {
    "career_site_events.event_month": {
      "value": "2024-05",
      "links": [
        {
          "label": "by Event Week",
          "label_prefix": "by",
          "label_value": "Event Week",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_week,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        },
        {
          "label": "by Event Date",
          "label_prefix": "by",
          "label_value": "Event Date",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_date,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        }
      ]
    },
    "career_site_events.page_title": {
      "value": "Sales Associate (Footwear) job in Victoria at SportChek"
    },
    "bounce_rate.bounce_rate": {
      "value": 0.671006,
      "rendered": "67.10%"
    },
    "career_site_events.average_session_duration": {
      "value": 0.000464849537,
      "rendered": "0:00:40"
    },
    "career_site_events.unique_user": {
      "value": 1
    },
    "career_site_events.total_users": {
      "value": 1
    }
  },
  {
    "career_site_events.event_month": {
      "value": "2024-05",
      "links": [
        {
          "label": "by Event Week",
          "label_prefix": "by",
          "label_value": "Event Week",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_week,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        },
        {
          "label": "by Event Date",
          "label_prefix": "by",
          "label_value": "Event Date",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_date,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        }
      ]
    },
    "career_site_events.page_title": {
      "value": "Shift Leader job in Kanata at Mark's",
      "filterable_value": "\"Shift Leader job in Kanata at Mark's\""
    },
    "bounce_rate.bounce_rate": {
      "value": 0.6766545,
      "rendered": "67.67%"
    },
    "career_site_events.average_session_duration": {
      "value": 0.00004416956,
      "rendered": "0:00:04",
      "filterable_value": "0.00004416956"
    },
    "career_site_events.unique_user": {
      "value": 2
    },
    "career_site_events.total_users": {
      "value": 2
    }
  },
  {
    "career_site_events.event_month": {
      "value": "2024-05",
      "links": [
        {
          "label": "by Event Week",
          "label_prefix": "by",
          "label_value": "Event Week",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_week,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        },
        {
          "label": "by Event Date",
          "label_prefix": "by",
          "label_value": "Event Date",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_date,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        }
      ]
    },
    "career_site_events.page_title": {
      "value": "Sales Associate job in Niagara Falls at SportChek"
    },
    "bounce_rate.bounce_rate": {
      "value": 0.659906,
      "rendered": "65.99%"
    },
    "career_site_events.average_session_duration": {
      "value": 5.787e-8,
      "rendered": "0:00:00",
      "filterable_value": "0.00000005787"
    },
    "career_site_events.unique_user": {
      "value": 1
    },
    "career_site_events.total_users": {
      "value": 1
    }
  },
  {
    "career_site_events.event_month": {
      "value": "2024-05",
      "links": [
        {
          "label": "by Event Week",
          "label_prefix": "by",
          "label_value": "Event Week",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_week,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        },
        {
          "label": "by Event Date",
          "label_prefix": "by",
          "label_value": "Event Date",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_date,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        }
      ]
    },
    "career_site_events.page_title": {
      "value": "Sales Associate (Footwear) job in Nepean at SportChek"
    },
    "bounce_rate.bounce_rate": {
      "value": 0.671006,
      "rendered": "67.10%"
    },
    "career_site_events.average_session_duration": {
      "value": 0.000035428241,
      "rendered": "0:00:03",
      "filterable_value": "0.000035428241"
    },
    "career_site_events.unique_user": {
      "value": 1
    },
    "career_site_events.total_users": {
      "value": 1
    }
  },
  {
    "career_site_events.event_month": {
      "value": "2024-05",
      "links": [
        {
          "label": "by Event Week",
          "label_prefix": "by",
          "label_value": "Event Week",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_week,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        },
        {
          "label": "by Event Date",
          "label_prefix": "by",
          "label_value": "Event Date",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_date,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        }
      ]
    },
    "career_site_events.page_title": {
      "value": "Shift Leader job in Dawson Creek at Mark's",
      "filterable_value": "\"Shift Leader job in Dawson Creek at Mark's\""
    },
    "bounce_rate.bounce_rate": {
      "value": 0.659906,
      "rendered": "65.99%"
    },
    "career_site_events.average_session_duration": {
      "value": 4.05093e-7,
      "rendered": "0:00:00",
      "filterable_value": "0.000000405093"
    },
    "career_site_events.unique_user": {
      "value": 1
    },
    "career_site_events.total_users": {
      "value": 1
    }
  },
  {
    "career_site_events.event_month": {
      "value": "2024-05",
      "links": [
        {
          "label": "by Event Week",
          "label_prefix": "by",
          "label_value": "Event Week",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_week,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        },
        {
          "label": "by Event Date",
          "label_prefix": "by",
          "label_value": "Event Date",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_date,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        }
      ]
    },
    "career_site_events.page_title": {
      "value": "Visual Merchandising Lead job in Ottawa at SportChek"
    },
    "bounce_rate.bounce_rate": {
      "value": 0.665456,
      "rendered": "66.55%"
    },
    "career_site_events.average_session_duration": {
      "value": 0.092606949588,
      "rendered": "2:13:21"
    },
    "career_site_events.unique_user": {
      "value": 5
    },
    "career_site_events.total_users": {
      "value": 5
    }
  },
  {
    "career_site_events.event_month": {
      "value": "2024-05",
      "links": [
        {
          "label": "by Event Week",
          "label_prefix": "by",
          "label_value": "Event Week",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_week,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        },
        {
          "label": "by Event Date",
          "label_prefix": "by",
          "label_value": "Event Date",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_date,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        }
      ]
    },
    "career_site_events.page_title": {
      "value": "Retail Order Fulfillment Lead job in Winnipeg at SportChek"
    },
    "bounce_rate.bounce_rate": {
      "value": 0.6710716666666667,
      "rendered": "67.11%"
    },
    "career_site_events.average_session_duration": {
      "value": 0.000440561343,
      "rendered": "0:00:38"
    },
    "career_site_events.unique_user": {
      "value": 3
    },
    "career_site_events.total_users": {
      "value": 3
    }
  },
  {
    "career_site_events.event_month": {
      "value": "2024-05",
      "links": [
        {
          "label": "by Event Week",
          "label_prefix": "by",
          "label_value": "Event Week",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_week,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        },
        {
          "label": "by Event Date",
          "label_prefix": "by",
          "label_value": "Event Date",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_date,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        }
      ]
    },
    "career_site_events.page_title": {
      "value": "Carrières chez L'Équipeur",
      "filterable_value": "\"Carrières chez L'Équipeur\""
    },
    "bounce_rate.bounce_rate": {
      "value": 0.6710716666666667,
      "rendered": "67.11%"
    },
    "career_site_events.average_session_duration": {
      "value": 0.014531479605,
      "rendered": "0:20:56"
    },
    "career_site_events.unique_user": {
      "value": 26
    },
    "career_site_events.total_users": {
      "value": 34
    }
  },
  {
    "career_site_events.event_month": {
      "value": "2024-05",
      "links": [
        {
          "label": "by Event Week",
          "label_prefix": "by",
          "label_value": "Event Week",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_week,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        },
        {
          "label": "by Event Date",
          "label_prefix": "by",
          "label_value": "Event Date",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_date,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        }
      ]
    },
    "career_site_events.page_title": {
      "value": "Sales Associate (Footwear) job in Bowmanville at SportChek"
    },
    "bounce_rate.bounce_rate": {
      "value": 0.671006,
      "rendered": "67.10%"
    },
    "career_site_events.average_session_duration": {
      "value": 0.000124155093,
      "rendered": "0:00:11"
    },
    "career_site_events.unique_user": {
      "value": 1
    },
    "career_site_events.total_users": {
      "value": 1
    }
  },
  {
    "career_site_events.event_month": {
      "value": "2024-05",
      "links": [
        {
          "label": "by Event Week",
          "label_prefix": "by",
          "label_value": "Event Week",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_week,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        },
        {
          "label": "by Event Date",
          "label_prefix": "by",
          "label_value": "Event Date",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_date,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        }
      ]
    },
    "career_site_events.page_title": {
      "value": "Sales Associate job in Peterborough at SportChek"
    },
    "bounce_rate.bounce_rate": {
      "value": 0.659906,
      "rendered": "65.99%"
    },
    "career_site_events.average_session_duration": {
      "value": 6.9444e-8,
      "rendered": "0:00:00",
      "filterable_value": "0.000000069444"
    },
    "career_site_events.unique_user": {
      "value": 1
    },
    "career_site_events.total_users": {
      "value": 1
    }
  },
  {
    "career_site_events.event_month": {
      "value": "2024-05",
      "links": [
        {
          "label": "by Event Week",
          "label_prefix": "by",
          "label_value": "Event Week",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_week,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        },
        {
          "label": "by Event Date",
          "label_prefix": "by",
          "label_value": "Event Date",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_date,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        }
      ]
    },
    "career_site_events.page_title": {
      "value": "SportChek Careers"
    },
    "bounce_rate.bounce_rate": {
      "value": 0.6710716666666667,
      "rendered": "67.11%"
    },
    "career_site_events.average_session_duration": {
      "value": 0.000756190273,
      "rendered": "0:01:05"
    },
    "career_site_events.unique_user": {
      "value": 197
    },
    "career_site_events.total_users": {
      "value": 254
    }
  },
  {
    "career_site_events.event_month": {
      "value": "2024-05",
      "links": [
        {
          "label": "by Event Week",
          "label_prefix": "by",
          "label_value": "Event Week",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_week,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        },
        {
          "label": "by Event Date",
          "label_prefix": "by",
          "label_value": "Event Date",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_date,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        }
      ]
    },
    "career_site_events.page_title": {
      "value": "Sales Associate job in Whitby at SportChek"
    },
    "bounce_rate.bounce_rate": {
      "value": 0.659906,
      "rendered": "65.99%"
    },
    "career_site_events.average_session_duration": {
      "value": 0.000120283565,
      "rendered": "0:00:10"
    },
    "career_site_events.unique_user": {
      "value": 2
    },
    "career_site_events.total_users": {
      "value": 2
    }
  },
  {
    "career_site_events.event_month": {
      "value": "2024-05",
      "links": [
        {
          "label": "by Event Week",
          "label_prefix": "by",
          "label_value": "Event Week",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_week,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        },
        {
          "label": "by Event Date",
          "label_prefix": "by",
          "label_value": "Event Date",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_date,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        }
      ]
    },
    "career_site_events.page_title": {
      "value": "Sales Associate job in Scarborough at Mark's",
      "filterable_value": "\"Sales Associate job in Scarborough at Mark's\""
    },
    "bounce_rate.bounce_rate": {
      "value": 0.6710716666666667,
      "rendered": "67.11%"
    },
    "career_site_events.average_session_duration": {
      "value": 0.000081541179,
      "rendered": "0:00:07",
      "filterable_value": "0.000081541179"
    },
    "career_site_events.unique_user": {
      "value": 6
    },
    "career_site_events.total_users": {
      "value": 7
    }
  },
  {
    "career_site_events.event_month": {
      "value": "2024-05",
      "links": [
        {
          "label": "by Event Week",
          "label_prefix": "by",
          "label_value": "Event Week",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_week,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        },
        {
          "label": "by Event Date",
          "label_prefix": "by",
          "label_value": "Event Date",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_date,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        }
      ]
    },
    "career_site_events.page_title": {
      "value": "Sales Associate (Clothing) job in Newmarket at SportChek"
    },
    "bounce_rate.bounce_rate": {
      "value": 0.6710716666666667,
      "rendered": "67.11%"
    },
    "career_site_events.average_session_duration": {
      "value": 0.004935134259,
      "rendered": "0:07:06"
    },
    "career_site_events.unique_user": {
      "value": 7
    },
    "career_site_events.total_users": {
      "value": 8
    }
  },
  {
    "career_site_events.event_month": {
      "value": "2024-05",
      "links": [
        {
          "label": "by Event Week",
          "label_prefix": "by",
          "label_value": "Event Week",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_week,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        },
        {
          "label": "by Event Date",
          "label_prefix": "by",
          "label_value": "Event Date",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_date,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        }
      ]
    },
    "career_site_events.page_title": {
      "value": "Retail Customer Advisor Lead job in St Catharines at SportChek"
    },
    "bounce_rate.bounce_rate": {
      "value": 0.659906,
      "rendered": "65.99%"
    },
    "career_site_events.average_session_duration": {
      "value": 2.3148e-8,
      "rendered": "0:00:00",
      "filterable_value": "0.000000023148"
    },
    "career_site_events.unique_user": {
      "value": 1
    },
    "career_site_events.total_users": {
      "value": 1
    }
  },
  {
    "career_site_events.event_month": {
      "value": "2024-05",
      "links": [
        {
          "label": "by Event Week",
          "label_prefix": "by",
          "label_value": "Event Week",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_week,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        },
        {
          "label": "by Event Date",
          "label_prefix": "by",
          "label_value": "Event Date",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_date,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        }
      ]
    },
    "career_site_events.page_title": {
      "value": "Pro Shop Technician job in Edmonton at Pro Hockey Life"
    },
    "bounce_rate.bounce_rate": {
      "value": 0.671006,
      "rendered": "67.10%"
    },
    "career_site_events.average_session_duration": {
      "value": 0.000150914352,
      "rendered": "0:00:13"
    },
    "career_site_events.unique_user": {
      "value": 1
    },
    "career_site_events.total_users": {
      "value": 1
    }
  },
  {
    "career_site_events.event_month": {
      "value": "2024-05",
      "links": [
        {
          "label": "by Event Week",
          "label_prefix": "by",
          "label_value": "Event Week",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_week,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        },
        {
          "label": "by Event Date",
          "label_prefix": "by",
          "label_value": "Event Date",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_date,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        }
      ]
    },
    "career_site_events.page_title": {
      "value": "Pro Shop Technician job in Sudbury at Pro Hockey Life"
    },
    "bounce_rate.bounce_rate": {
      "value": 0.665456,
      "rendered": "66.55%"
    },
    "career_site_events.average_session_duration": {
      "value": 0.000280491898,
      "rendered": "0:00:24"
    },
    "career_site_events.unique_user": {
      "value": 2
    },
    "career_site_events.total_users": {
      "value": 2
    }
  },
  {
    "career_site_events.event_month": {
      "value": "2024-05",
      "links": [
        {
          "label": "by Event Week",
          "label_prefix": "by",
          "label_value": "Event Week",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_week,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        },
        {
          "label": "by Event Date",
          "label_prefix": "by",
          "label_value": "Event Date",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_date,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        }
      ]
    },
    "career_site_events.page_title": {
      "value": "Order Picker job in Pitt Meadows at PartSource"
    },
    "bounce_rate.bounce_rate": {
      "value": 0.682303,
      "rendered": "68.23%"
    },
    "career_site_events.average_session_duration": {
      "value": 5.787e-8,
      "rendered": "0:00:00",
      "filterable_value": "0.00000005787"
    },
    "career_site_events.unique_user": {
      "value": 1
    },
    "career_site_events.total_users": {
      "value": 1
    }
  },
  {
    "career_site_events.event_month": {
      "value": "2024-05",
      "links": [
        {
          "label": "by Event Week",
          "label_prefix": "by",
          "label_value": "Event Week",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_week,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        },
        {
          "label": "by Event Date",
          "label_prefix": "by",
          "label_value": "Event Date",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_date,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        }
      ]
    },
    "career_site_events.page_title": {
      "value": "Sales Associate job in Victoria at Mark's",
      "filterable_value": "\"Sales Associate job in Victoria at Mark's\""
    },
    "bounce_rate.bounce_rate": {
      "value": 0.671006,
      "rendered": "67.10%"
    },
    "career_site_events.average_session_duration": {
      "value": 6.48148e-7,
      "rendered": "0:00:00",
      "filterable_value": "0.000000648148"
    },
    "career_site_events.unique_user": {
      "value": 1
    },
    "career_site_events.total_users": {
      "value": 1
    }
  },
  {
    "career_site_events.event_month": {
      "value": "2024-05",
      "links": [
        {
          "label": "by Event Week",
          "label_prefix": "by",
          "label_value": "Event Week",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_week,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        },
        {
          "label": "by Event Date",
          "label_prefix": "by",
          "label_value": "Event Date",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_date,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        }
      ]
    },
    "career_site_events.page_title": {
      "value": "Retail Back of House Lead job in Calgary at Mark's | Mindfield Careers",
      "filterable_value": "\"Retail Back of House Lead job in Calgary at Mark's | Mindfield Careers\""
    },
    "bounce_rate.bounce_rate": {
      "value": 0.659906,
      "rendered": "65.99%"
    },
    "career_site_events.average_session_duration": {
      "value": 0.000218298611,
      "rendered": "0:00:19"
    },
    "career_site_events.unique_user": {
      "value": 1
    },
    "career_site_events.total_users": {
      "value": 1
    }
  },
  {
    "career_site_events.event_month": {
      "value": "2024-05",
      "links": [
        {
          "label": "by Event Week",
          "label_prefix": "by",
          "label_value": "Event Week",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_week,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        },
        {
          "label": "by Event Date",
          "label_prefix": "by",
          "label_value": "Event Date",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_date,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        }
      ]
    },
    "career_site_events.page_title": {
      "value": "Back of House Lead job in Ottawa at SportChek"
    },
    "bounce_rate.bounce_rate": {
      "value": 0.671006,
      "rendered": "67.10%"
    },
    "career_site_events.average_session_duration": {
      "value": 3.858e-8,
      "rendered": "0:00:00",
      "filterable_value": "0.00000003858"
    },
    "career_site_events.unique_user": {
      "value": 2
    },
    "career_site_events.total_users": {
      "value": 2
    }
  },
  {
    "career_site_events.event_month": {
      "value": "2024-05",
      "links": [
        {
          "label": "by Event Week",
          "label_prefix": "by",
          "label_value": "Event Week",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_week,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        },
        {
          "label": "by Event Date",
          "label_prefix": "by",
          "label_value": "Event Date",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_date,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        }
      ]
    },
    "career_site_events.page_title": {
      "value": "Carrières chez Canadian Tire"
    },
    "bounce_rate.bounce_rate": {
      "value": 0.6710716666666667,
      "rendered": "67.11%"
    },
    "career_site_events.average_session_duration": {
      "value": 0.000158161927,
      "rendered": "0:00:14"
    },
    "career_site_events.unique_user": {
      "value": 13
    },
    "career_site_events.total_users": {
      "value": 13
    }
  },
  {
    "career_site_events.event_month": {
      "value": "2024-05",
      "links": [
        {
          "label": "by Event Week",
          "label_prefix": "by",
          "label_value": "Event Week",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_week,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        },
        {
          "label": "by Event Date",
          "label_prefix": "by",
          "label_value": "Event Date",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_date,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        }
      ]
    },
    "career_site_events.page_title": {
      "value": "Робота торгового партнера в Міссісога в Mark's",
      "filterable_value": "\"Робота торгового партнера в Міссісога в Mark's\""
    },
    "bounce_rate.bounce_rate": {
      "value": 0.659906,
      "rendered": "65.99%"
    },
    "career_site_events.average_session_duration": {
      "value": 0.001705914352,
      "rendered": "0:02:27"
    },
    "career_site_events.unique_user": {
      "value": 1
    },
    "career_site_events.total_users": {
      "value": 1
    }
  },
  {
    "career_site_events.event_month": {
      "value": "2024-05",
      "links": [
        {
          "label": "by Event Week",
          "label_prefix": "by",
          "label_value": "Event Week",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_week,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        },
        {
          "label": "by Event Date",
          "label_prefix": "by",
          "label_value": "Event Date",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_date,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        }
      ]
    },
    "career_site_events.page_title": {
      "value": "Cashier job in Kingston at SportChek"
    },
    "bounce_rate.bounce_rate": {
      "value": 0.671006,
      "rendered": "67.10%"
    },
    "career_site_events.average_session_duration": {
      "value": 2.3148e-8,
      "rendered": "0:00:00",
      "filterable_value": "0.000000023148"
    },
    "career_site_events.unique_user": {
      "value": 1
    },
    "career_site_events.total_users": {
      "value": 1
    }
  },
  {
    "career_site_events.event_month": {
      "value": "2024-05",
      "links": [
        {
          "label": "by Event Week",
          "label_prefix": "by",
          "label_value": "Event Week",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_week,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        },
        {
          "label": "by Event Date",
          "label_prefix": "by",
          "label_value": "Event Date",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_date,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        }
      ]
    },
    "career_site_events.page_title": {
      "value": "Production Assembly Technician job in Vancouver at Mindfield | Mindfield Careers"
    },
    "bounce_rate.bounce_rate": {
      "value": 0.671006,
      "rendered": "67.10%"
    },
    "career_site_events.average_session_duration": {
      "value": 0.000173931327,
      "rendered": "0:00:15"
    },
    "career_site_events.unique_user": {
      "value": 2
    },
    "career_site_events.total_users": {
      "value": 3
    }
  },
  {
    "career_site_events.event_month": {
      "value": "2024-05",
      "links": [
        {
          "label": "by Event Week",
          "label_prefix": "by",
          "label_value": "Event Week",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_week,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        },
        {
          "label": "by Event Date",
          "label_prefix": "by",
          "label_value": "Event Date",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_date,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        }
      ]
    },
    "career_site_events.page_title": {
      "value": "Sales Associate job in Kanata at Mark's",
      "filterable_value": "\"Sales Associate job in Kanata at Mark's\""
    },
    "bounce_rate.bounce_rate": {
      "value": 0.682303,
      "rendered": "68.23%"
    },
    "career_site_events.average_session_duration": {
      "value": 0.0004798125,
      "rendered": "0:00:41"
    },
    "career_site_events.unique_user": {
      "value": 2
    },
    "career_site_events.total_users": {
      "value": 3
    }
  },
  {
    "career_site_events.event_month": {
      "value": "2024-05",
      "links": [
        {
          "label": "by Event Week",
          "label_prefix": "by",
          "label_value": "Event Week",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_week,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        },
        {
          "label": "by Event Date",
          "label_prefix": "by",
          "label_value": "Event Date",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_date,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        }
      ]
    },
    "career_site_events.page_title": {
      "value": "Sales Associate (Footwear) job in Nepean at SportChek | Mindfield Careers"
    },
    "bounce_rate.bounce_rate": {
      "value": 0.671006,
      "rendered": "67.10%"
    },
    "career_site_events.average_session_duration": {
      "value": 0.002279010417,
      "rendered": "0:03:17"
    },
    "career_site_events.unique_user": {
      "value": 1
    },
    "career_site_events.total_users": {
      "value": 1
    }
  },
  {
    "career_site_events.event_month": {
      "value": "2024-05",
      "links": [
        {
          "label": "by Event Week",
          "label_prefix": "by",
          "label_value": "Event Week",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_week,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        },
        {
          "label": "by Event Date",
          "label_prefix": "by",
          "label_value": "Event Date",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_date,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        }
      ]
    },
    "career_site_events.page_title": {
      "value": "Sales Associate job in Brampton at Mark's",
      "filterable_value": "\"Sales Associate job in Brampton at Mark's\""
    },
    "bounce_rate.bounce_rate": {
      "value": 0.671006,
      "rendered": "67.10%"
    },
    "career_site_events.average_session_duration": {
      "value": 3.4722e-8,
      "rendered": "0:00:00",
      "filterable_value": "0.000000034722"
    },
    "career_site_events.unique_user": {
      "value": 1
    },
    "career_site_events.total_users": {
      "value": 1
    }
  },
  {
    "career_site_events.event_month": {
      "value": "2024-05",
      "links": [
        {
          "label": "by Event Week",
          "label_prefix": "by",
          "label_value": "Event Week",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_week,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        },
        {
          "label": "by Event Date",
          "label_prefix": "by",
          "label_value": "Event Date",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_date,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        }
      ]
    },
    "career_site_events.page_title": {
      "value": "Retail Back of House Lead job in Hamilton at Mark's",
      "filterable_value": "\"Retail Back of House Lead job in Hamilton at Mark's\""
    },
    "bounce_rate.bounce_rate": {
      "value": 0.665456,
      "rendered": "66.55%"
    },
    "career_site_events.average_session_duration": {
      "value": 0.001889560185,
      "rendered": "0:02:43"
    },
    "career_site_events.unique_user": {
      "value": 12
    },
    "career_site_events.total_users": {
      "value": 14
    }
  },
  {
    "career_site_events.event_month": {
      "value": "2024-05",
      "links": [
        {
          "label": "by Event Week",
          "label_prefix": "by",
          "label_value": "Event Week",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_week,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        },
        {
          "label": "by Event Date",
          "label_prefix": "by",
          "label_value": "Event Date",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_date,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        }
      ]
    },
    "career_site_events.page_title": {
      "value": "Senior Automotive Parts Advisor job in Edmonton at PartSource"
    },
    "bounce_rate.bounce_rate": {
      "value": 0.665456,
      "rendered": "66.55%"
    },
    "career_site_events.average_session_duration": {
      "value": 0.000087664931,
      "rendered": "0:00:08",
      "filterable_value": "0.000087664931"
    },
    "career_site_events.unique_user": {
      "value": 2
    },
    "career_site_events.total_users": {
      "value": 2
    }
  },
  {
    "career_site_events.event_month": {
      "value": "2024-05",
      "links": [
        {
          "label": "by Event Week",
          "label_prefix": "by",
          "label_value": "Event Week",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_week,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        },
        {
          "label": "by Event Date",
          "label_prefix": "by",
          "label_value": "Event Date",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_date,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        }
      ]
    },
    "career_site_events.page_title": {
      "value": "Sales Associate job in Cranbrook at Mark's | Mindfield Careers",
      "filterable_value": "\"Sales Associate job in Cranbrook at Mark's | Mindfield Careers\""
    },
    "bounce_rate.bounce_rate": {
      "value": 0.671006,
      "rendered": "67.10%"
    },
    "career_site_events.average_session_duration": {
      "value": 0.020222405478,
      "rendered": "0:29:07"
    },
    "career_site_events.unique_user": {
      "value": 4
    },
    "career_site_events.total_users": {
      "value": 7
    }
  },
  {
    "career_site_events.event_month": {
      "value": "2024-05",
      "links": [
        {
          "label": "by Event Week",
          "label_prefix": "by",
          "label_value": "Event Week",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_week,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        },
        {
          "label": "by Event Date",
          "label_prefix": "by",
          "label_value": "Event Date",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_date,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        }
      ]
    },
    "career_site_events.page_title": {
      "value": "",
      "filterable_value": "EMPTY"
    },
    "bounce_rate.bounce_rate": {
      "value": 0.539018,
      "rendered": "53.90%"
    },
    "career_site_events.average_session_duration": {
      "value": 7.68109e-7,
      "rendered": "0:00:00",
      "filterable_value": "0.000000768109"
    },
    "career_site_events.unique_user": {
      "value": 70
    },
    "career_site_events.total_users": {
      "value": 94
    }
  },
  {
    "career_site_events.event_month": {
      "value": "2024-05",
      "links": [
        {
          "label": "by Event Week",
          "label_prefix": "by",
          "label_value": "Event Week",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_week,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        },
        {
          "label": "by Event Date",
          "label_prefix": "by",
          "label_value": "Event Date",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_date,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        }
      ]
    },
    "career_site_events.page_title": {
      "value": "Sales Associate (Hard Goods - General) job in Stouffville at SportChek",
      "filterable_value": "\"Sales Associate (Hard Goods - General) job in Stouffville at SportChek\""
    },
    "bounce_rate.bounce_rate": {
      "value": 0.665456,
      "rendered": "66.55%"
    },
    "career_site_events.average_session_duration": {
      "value": 0.000160865885,
      "rendered": "0:00:14"
    },
    "career_site_events.unique_user": {
      "value": 8
    },
    "career_site_events.total_users": {
      "value": 8
    }
  },
  {
    "career_site_events.event_month": {
      "value": "2024-05",
      "links": [
        {
          "label": "by Event Week",
          "label_prefix": "by",
          "label_value": "Event Week",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_week,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        },
        {
          "label": "by Event Date",
          "label_prefix": "by",
          "label_value": "Event Date",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_date,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        }
      ]
    },
    "career_site_events.page_title": {
      "value": "Retail eComm Lead job in Sherwood Park at Mark's",
      "filterable_value": "\"Retail eComm Lead job in Sherwood Park at Mark's\""
    },
    "bounce_rate.bounce_rate": {
      "value": 0.6766545,
      "rendered": "67.67%"
    },
    "career_site_events.average_session_duration": {
      "value": 0.0002190625,
      "rendered": "0:00:19"
    },
    "career_site_events.unique_user": {
      "value": 5
    },
    "career_site_events.total_users": {
      "value": 6
    }
  },
  {
    "career_site_events.event_month": {
      "value": "2024-05",
      "links": [
        {
          "label": "by Event Week",
          "label_prefix": "by",
          "label_value": "Event Week",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_week,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        },
        {
          "label": "by Event Date",
          "label_prefix": "by",
          "label_value": "Event Date",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_date,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        }
      ]
    },
    "career_site_events.page_title": {
      "value": "Service Shop Technician (Basic - Bike) job in Etobicoke at SportChek",
      "filterable_value": "\"Service Shop Technician (Basic - Bike) job in Etobicoke at SportChek\""
    },
    "bounce_rate.bounce_rate": {
      "value": 0.671006,
      "rendered": "67.10%"
    },
    "career_site_events.average_session_duration": {
      "value": 0.000368287037,
      "rendered": "0:00:32"
    },
    "career_site_events.unique_user": {
      "value": 1
    },
    "career_site_events.total_users": {
      "value": 1
    }
  },
  {
    "career_site_events.event_month": {
      "value": "2024-05",
      "links": [
        {
          "label": "by Event Week",
          "label_prefix": "by",
          "label_value": "Event Week",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_week,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        },
        {
          "label": "by Event Date",
          "label_prefix": "by",
          "label_value": "Event Date",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_date,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        }
      ]
    },
    "career_site_events.page_title": {
      "value": "Sales Associate job in Guelph at SportChek"
    },
    "bounce_rate.bounce_rate": {
      "value": 0.6710716666666667,
      "rendered": "67.11%"
    },
    "career_site_events.average_session_duration": {
      "value": 0.002557666489,
      "rendered": "0:03:41"
    },
    "career_site_events.unique_user": {
      "value": 9
    },
    "career_site_events.total_users": {
      "value": 9
    }
  },
  {
    "career_site_events.event_month": {
      "value": "2024-05",
      "links": [
        {
          "label": "by Event Week",
          "label_prefix": "by",
          "label_value": "Event Week",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_week,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        },
        {
          "label": "by Event Date",
          "label_prefix": "by",
          "label_value": "Event Date",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_date,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        }
      ]
    },
    "career_site_events.page_title": {
      "value": "Shift Leader job in Williams Lake at Mark's",
      "filterable_value": "\"Shift Leader job in Williams Lake at Mark's\""
    },
    "bounce_rate.bounce_rate": {
      "value": 0.659906,
      "rendered": "65.99%"
    },
    "career_site_events.average_session_duration": {
      "value": 6.8287e-7,
      "rendered": "0:00:00",
      "filterable_value": "0.00000068287"
    },
    "career_site_events.unique_user": {
      "value": 1
    },
    "career_site_events.total_users": {
      "value": 1
    }
  },
  {
    "career_site_events.event_month": {
      "value": "2024-05",
      "links": [
        {
          "label": "by Event Week",
          "label_prefix": "by",
          "label_value": "Event Week",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_week,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        },
        {
          "label": "by Event Date",
          "label_prefix": "by",
          "label_value": "Event Date",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_date,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        }
      ]
    },
    "career_site_events.page_title": {
      "value": "Sales Associate (Soft Goods) job in Brampton at SportChek"
    },
    "bounce_rate.bounce_rate": {
      "value": 0.665456,
      "rendered": "66.55%"
    },
    "career_site_events.average_session_duration": {
      "value": 0.000393492477,
      "rendered": "0:00:34"
    },
    "career_site_events.unique_user": {
      "value": 3
    },
    "career_site_events.total_users": {
      "value": 3
    }
  },
  {
    "career_site_events.event_month": {
      "value": "2024-05",
      "links": [
        {
          "label": "by Event Week",
          "label_prefix": "by",
          "label_value": "Event Week",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_week,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        },
        {
          "label": "by Event Date",
          "label_prefix": "by",
          "label_value": "Event Date",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_date,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        }
      ]
    },
    "career_site_events.page_title": {
      "value": "Sales Associate (Footwear) job in North York at SportChek"
    },
    "bounce_rate.bounce_rate": {
      "value": 0.6766545,
      "rendered": "67.67%"
    },
    "career_site_events.average_session_duration": {
      "value": 0.000095108989,
      "rendered": "0:00:08",
      "filterable_value": "0.000095108989"
    },
    "career_site_events.unique_user": {
      "value": 4
    },
    "career_site_events.total_users": {
      "value": 7
    }
  },
  {
    "career_site_events.event_month": {
      "value": "2024-05",
      "links": [
        {
          "label": "by Event Week",
          "label_prefix": "by",
          "label_value": "Event Week",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_week,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        },
        {
          "label": "by Event Date",
          "label_prefix": "by",
          "label_value": "Event Date",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_date,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        }
      ]
    },
    "career_site_events.page_title": {
      "value": "Sales Associate (Footwear) job in Windsor at SportChek"
    },
    "bounce_rate.bounce_rate": {
      "value": 0.6710716666666667,
      "rendered": "67.11%"
    },
    "career_site_events.average_session_duration": {
      "value": 0.013155990741,
      "rendered": "0:18:57"
    },
    "career_site_events.unique_user": {
      "value": 15
    },
    "career_site_events.total_users": {
      "value": 22
    }
  },
  {
    "career_site_events.event_month": {
      "value": "2024-05",
      "links": [
        {
          "label": "by Event Week",
          "label_prefix": "by",
          "label_value": "Event Week",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_week,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        },
        {
          "label": "by Event Date",
          "label_prefix": "by",
          "label_value": "Event Date",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_date,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        }
      ]
    },
    "career_site_events.page_title": {
      "value": "Emploi Chef de rayon en vente au détail en Trois-Rivieres chez L'Équipeur",
      "filterable_value": "\"Emploi Chef de rayon en vente au détail en Trois-Rivieres chez L'Équipeur\""
    },
    "bounce_rate.bounce_rate": {
      "value": 0.659906,
      "rendered": "65.99%"
    },
    "career_site_events.average_session_duration": {
      "value": 2.43056e-7,
      "rendered": "0:00:00",
      "filterable_value": "0.000000243056"
    },
    "career_site_events.unique_user": {
      "value": 1
    },
    "career_site_events.total_users": {
      "value": 1
    }
  },
  {
    "career_site_events.event_month": {
      "value": "2024-05",
      "links": [
        {
          "label": "by Event Week",
          "label_prefix": "by",
          "label_value": "Event Week",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_week,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        },
        {
          "label": "by Event Date",
          "label_prefix": "by",
          "label_value": "Event Date",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_date,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        }
      ]
    },
    "career_site_events.page_title": {
      "value": "Sales Associate (General) job in Edmonton at Pro Hockey Life"
    },
    "bounce_rate.bounce_rate": {
      "value": 0.665456,
      "rendered": "66.55%"
    },
    "career_site_events.average_session_duration": {
      "value": 0.000074737654,
      "rendered": "0:00:06",
      "filterable_value": "0.000074737654"
    },
    "career_site_events.unique_user": {
      "value": 2
    },
    "career_site_events.total_users": {
      "value": 2
    }
  },
  {
    "career_site_events.event_month": {
      "value": "2024-05",
      "links": [
        {
          "label": "by Event Week",
          "label_prefix": "by",
          "label_value": "Event Week",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_week,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        },
        {
          "label": "by Event Date",
          "label_prefix": "by",
          "label_value": "Event Date",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_date,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        }
      ]
    },
    "career_site_events.page_title": {
      "value": "Sales Associate job in Hamilton at SportChek"
    },
    "bounce_rate.bounce_rate": {
      "value": 0.6710716666666667,
      "rendered": "67.11%"
    },
    "career_site_events.average_session_duration": {
      "value": 0.004166003944,
      "rendered": "0:06:00"
    },
    "career_site_events.unique_user": {
      "value": 16
    },
    "career_site_events.total_users": {
      "value": 20
    }
  },
  {
    "career_site_events.event_month": {
      "value": "2024-05",
      "links": [
        {
          "label": "by Event Week",
          "label_prefix": "by",
          "label_value": "Event Week",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_week,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        },
        {
          "label": "by Event Date",
          "label_prefix": "by",
          "label_value": "Event Date",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_date,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        }
      ]
    },
    "career_site_events.page_title": {
      "value": "Cashier job in Milton at SportChek"
    },
    "bounce_rate.bounce_rate": {
      "value": 0.6710716666666667,
      "rendered": "67.11%"
    },
    "career_site_events.average_session_duration": {
      "value": 0.01349427381,
      "rendered": "0:19:26"
    },
    "career_site_events.unique_user": {
      "value": 21
    },
    "career_site_events.total_users": {
      "value": 25
    }
  },
  {
    "career_site_events.event_month": {
      "value": "2024-05",
      "links": [
        {
          "label": "by Event Week",
          "label_prefix": "by",
          "label_value": "Event Week",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_week,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        },
        {
          "label": "by Event Date",
          "label_prefix": "by",
          "label_value": "Event Date",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_date,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        }
      ]
    },
    "career_site_events.page_title": {
      "value": "Sales Associate (Hard Goods - Hockey) job in Steinbach at SportChek | Mindfield Careers",
      "filterable_value": "\"Sales Associate (Hard Goods - Hockey) job in Steinbach at SportChek | Mindfield Careers\""
    },
    "bounce_rate.bounce_rate": {
      "value": 0.671006,
      "rendered": "67.10%"
    },
    "career_site_events.average_session_duration": {
      "value": 0.000041508488,
      "rendered": "0:00:04",
      "filterable_value": "0.000041508488"
    },
    "career_site_events.unique_user": {
      "value": 1
    },
    "career_site_events.total_users": {
      "value": 1
    }
  },
  {
    "career_site_events.event_month": {
      "value": "2024-05",
      "links": [
        {
          "label": "by Event Week",
          "label_prefix": "by",
          "label_value": "Event Week",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_week,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        },
        {
          "label": "by Event Date",
          "label_prefix": "by",
          "label_value": "Event Date",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_date,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        }
      ]
    },
    "career_site_events.page_title": {
      "value": "Service Shop Technician (Basic - Bike) job in Kelowna at SportChek",
      "filterable_value": "\"Service Shop Technician (Basic - Bike) job in Kelowna at SportChek\""
    },
    "bounce_rate.bounce_rate": {
      "value": 0.665456,
      "rendered": "66.55%"
    },
    "career_site_events.average_session_duration": {
      "value": 0.000182502315,
      "rendered": "0:00:16"
    },
    "career_site_events.unique_user": {
      "value": 3
    },
    "career_site_events.total_users": {
      "value": 3
    }
  },
  {
    "career_site_events.event_month": {
      "value": "2024-05",
      "links": [
        {
          "label": "by Event Week",
          "label_prefix": "by",
          "label_value": "Event Week",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_week,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        },
        {
          "label": "by Event Date",
          "label_prefix": "by",
          "label_value": "Event Date",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_date,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        }
      ]
    },
    "career_site_events.page_title": {
      "value": "Cashier job in Whitby at SportChek | Mindfield Careers"
    },
    "bounce_rate.bounce_rate": {
      "value": 0.659906,
      "rendered": "65.99%"
    },
    "career_site_events.average_session_duration": {
      "value": 0.00023466821,
      "rendered": "0:00:20"
    },
    "career_site_events.unique_user": {
      "value": 1
    },
    "career_site_events.total_users": {
      "value": 1
    }
  },
  {
    "career_site_events.event_month": {
      "value": "2024-05",
      "links": [
        {
          "label": "by Event Week",
          "label_prefix": "by",
          "label_value": "Event Week",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_week,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        },
        {
          "label": "by Event Date",
          "label_prefix": "by",
          "label_value": "Event Date",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_date,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        }
      ]
    },
    "career_site_events.page_title": {
      "value": "Sales Associate job in Prince George at Atmosphere"
    },
    "bounce_rate.bounce_rate": {
      "value": 0.6766545,
      "rendered": "67.67%"
    },
    "career_site_events.average_session_duration": {
      "value": 0.001091276455,
      "rendered": "0:01:34"
    },
    "career_site_events.unique_user": {
      "value": 3
    },
    "career_site_events.total_users": {
      "value": 3
    }
  },
  {
    "career_site_events.event_month": {
      "value": "2024-05",
      "links": [
        {
          "label": "by Event Week",
          "label_prefix": "by",
          "label_value": "Event Week",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_week,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        },
        {
          "label": "by Event Date",
          "label_prefix": "by",
          "label_value": "Event Date",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_date,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        }
      ]
    },
    "career_site_events.page_title": {
      "value": "Sales Associate (Footwear) job in Gander at SportChek"
    },
    "bounce_rate.bounce_rate": {
      "value": 0.659906,
      "rendered": "65.99%"
    },
    "career_site_events.average_session_duration": {
      "value": 5.787e-8,
      "rendered": "0:00:00",
      "filterable_value": "0.00000005787"
    },
    "career_site_events.unique_user": {
      "value": 1
    },
    "career_site_events.total_users": {
      "value": 1
    }
  },
  {
    "career_site_events.event_month": {
      "value": "2024-05",
      "links": [
        {
          "label": "by Event Week",
          "label_prefix": "by",
          "label_value": "Event Week",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_week,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        },
        {
          "label": "by Event Date",
          "label_prefix": "by",
          "label_value": "Event Date",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_date,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        }
      ]
    },
    "career_site_events.page_title": {
      "value": "Retail Department Lead job in Sherwood Park at Mark's",
      "filterable_value": "\"Retail Department Lead job in Sherwood Park at Mark's\""
    },
    "bounce_rate.bounce_rate": {
      "value": 0.659906,
      "rendered": "65.99%"
    },
    "career_site_events.average_session_duration": {
      "value": 6.8287e-7,
      "rendered": "0:00:00",
      "filterable_value": "0.00000068287"
    },
    "career_site_events.unique_user": {
      "value": 1
    },
    "career_site_events.total_users": {
      "value": 1
    }
  },
  {
    "career_site_events.event_month": {
      "value": "2024-05",
      "links": [
        {
          "label": "by Event Week",
          "label_prefix": "by",
          "label_value": "Event Week",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_week,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        },
        {
          "label": "by Event Date",
          "label_prefix": "by",
          "label_value": "Event Date",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_date,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        }
      ]
    },
    "career_site_events.page_title": {
      "value": "Sales Associate (Clothing) job in Vancouver at SportChek"
    },
    "bounce_rate.bounce_rate": {
      "value": 0.6766545,
      "rendered": "67.67%"
    },
    "career_site_events.average_session_duration": {
      "value": 0.000519958767,
      "rendered": "0:00:45"
    },
    "career_site_events.unique_user": {
      "value": 7
    },
    "career_site_events.total_users": {
      "value": 8
    }
  },
  {
    "career_site_events.event_month": {
      "value": "2024-05",
      "links": [
        {
          "label": "by Event Week",
          "label_prefix": "by",
          "label_value": "Event Week",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_week,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        },
        {
          "label": "by Event Date",
          "label_prefix": "by",
          "label_value": "Event Date",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_date,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        }
      ]
    },
    "career_site_events.page_title": {
      "value": "Shipper/Receiver job in Etobicoke at SportChek"
    },
    "bounce_rate.bounce_rate": {
      "value": 0.665456,
      "rendered": "66.55%"
    },
    "career_site_events.average_session_duration": {
      "value": 0.001318704167,
      "rendered": "0:01:54"
    },
    "career_site_events.unique_user": {
      "value": 13
    },
    "career_site_events.total_users": {
      "value": 13
    }
  },
  {
    "career_site_events.event_month": {
      "value": "2024-05",
      "links": [
        {
          "label": "by Event Week",
          "label_prefix": "by",
          "label_value": "Event Week",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_week,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        },
        {
          "label": "by Event Date",
          "label_prefix": "by",
          "label_value": "Event Date",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_date,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        }
      ]
    },
    "career_site_events.page_title": {
      "value": "Sales Associate job in Cornwall at SportChek"
    },
    "bounce_rate.bounce_rate": {
      "value": 0.671006,
      "rendered": "67.10%"
    },
    "career_site_events.average_session_duration": {
      "value": 3.4722e-8,
      "rendered": "0:00:00",
      "filterable_value": "0.000000034722"
    },
    "career_site_events.unique_user": {
      "value": 1
    },
    "career_site_events.total_users": {
      "value": 1
    }
  },
  {
    "career_site_events.event_month": {
      "value": "2024-05",
      "links": [
        {
          "label": "by Event Week",
          "label_prefix": "by",
          "label_value": "Event Week",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_week,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        },
        {
          "label": "by Event Date",
          "label_prefix": "by",
          "label_value": "Event Date",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_date,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        }
      ]
    },
    "career_site_events.page_title": {
      "value": "Shift Leader job in Nanaimo at Mark's",
      "filterable_value": "\"Shift Leader job in Nanaimo at Mark's\""
    },
    "bounce_rate.bounce_rate": {
      "value": 0.671006,
      "rendered": "67.10%"
    },
    "career_site_events.average_session_duration": {
      "value": 0.003735578704,
      "rendered": "0:05:23"
    },
    "career_site_events.unique_user": {
      "value": 1
    },
    "career_site_events.total_users": {
      "value": 1
    }
  },
  {
    "career_site_events.event_month": {
      "value": "2024-05",
      "links": [
        {
          "label": "by Event Week",
          "label_prefix": "by",
          "label_value": "Event Week",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_week,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        },
        {
          "label": "by Event Date",
          "label_prefix": "by",
          "label_value": "Event Date",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_date,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        }
      ]
    },
    "career_site_events.page_title": {
      "value": "Sales Associate (Footwear) job in Burnaby at SportChek | Mindfield Careers"
    },
    "bounce_rate.bounce_rate": {
      "value": 0.671006,
      "rendered": "67.10%"
    },
    "career_site_events.average_session_duration": {
      "value": 0.000245622329,
      "rendered": "0:00:21"
    },
    "career_site_events.unique_user": {
      "value": 4
    },
    "career_site_events.total_users": {
      "value": 5
    }
  },
  {
    "career_site_events.event_month": {
      "value": "2024-05",
      "links": [
        {
          "label": "by Event Week",
          "label_prefix": "by",
          "label_value": "Event Week",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_week,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        },
        {
          "label": "by Event Date",
          "label_prefix": "by",
          "label_value": "Event Date",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_date,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        }
      ]
    },
    "career_site_events.page_title": {
      "value": "Shipper/Receiver job in Etobicoke at SportChek | Mindfield Careers"
    },
    "bounce_rate.bounce_rate": {
      "value": 0.659906,
      "rendered": "65.99%"
    },
    "career_site_events.average_session_duration": {
      "value": 0.000050966435,
      "rendered": "0:00:04",
      "filterable_value": "0.000050966435"
    },
    "career_site_events.unique_user": {
      "value": 1
    },
    "career_site_events.total_users": {
      "value": 1
    }
  },
  {
    "career_site_events.event_month": {
      "value": "2024-05",
      "links": [
        {
          "label": "by Event Week",
          "label_prefix": "by",
          "label_value": "Event Week",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_week,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        },
        {
          "label": "by Event Date",
          "label_prefix": "by",
          "label_value": "Event Date",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_date,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        }
      ]
    },
    "career_site_events.page_title": {
      "value": "Visual Merchandising Lead job in Nanaimo at SportChek"
    },
    "bounce_rate.bounce_rate": {
      "value": 0.682303,
      "rendered": "68.23%"
    },
    "career_site_events.average_session_duration": {
      "value": 0.000523726852,
      "rendered": "0:00:45"
    },
    "career_site_events.unique_user": {
      "value": 1
    },
    "career_site_events.total_users": {
      "value": 1
    }
  },
  {
    "career_site_events.event_month": {
      "value": "2024-05",
      "links": [
        {
          "label": "by Event Week",
          "label_prefix": "by",
          "label_value": "Event Week",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_week,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        },
        {
          "label": "by Event Date",
          "label_prefix": "by",
          "label_value": "Event Date",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_date,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        }
      ]
    },
    "career_site_events.page_title": {
      "value": "Avionte Test"
    },
    "bounce_rate.bounce_rate": {
      "value": 0.671006,
      "rendered": "67.10%"
    },
    "career_site_events.average_session_duration": {
      "value": 0.000036719393,
      "rendered": "0:00:03",
      "filterable_value": "0.000036719393"
    },
    "career_site_events.unique_user": {
      "value": 2
    },
    "career_site_events.total_users": {
      "value": 3
    }
  },
  {
    "career_site_events.event_month": {
      "value": "2024-05",
      "links": [
        {
          "label": "by Event Week",
          "label_prefix": "by",
          "label_value": "Event Week",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_week,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        },
        {
          "label": "by Event Date",
          "label_prefix": "by",
          "label_value": "Event Date",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_date,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        }
      ]
    },
    "career_site_events.page_title": {
      "value": "Sales Associate job in Sudbury at Mark's",
      "filterable_value": "\"Sales Associate job in Sudbury at Mark's\""
    },
    "bounce_rate.bounce_rate": {
      "value": 0.671006,
      "rendered": "67.10%"
    },
    "career_site_events.average_session_duration": {
      "value": 0.000456539352,
      "rendered": "0:00:39"
    },
    "career_site_events.unique_user": {
      "value": 1
    },
    "career_site_events.total_users": {
      "value": 1
    }
  },
  {
    "career_site_events.event_month": {
      "value": "2024-05",
      "links": [
        {
          "label": "by Event Week",
          "label_prefix": "by",
          "label_value": "Event Week",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_week,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        },
        {
          "label": "by Event Date",
          "label_prefix": "by",
          "label_value": "Event Date",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_date,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        }
      ]
    },
    "career_site_events.page_title": {
      "value": "Automotive Parts Advisor job in Scarborough at PartSource"
    },
    "bounce_rate.bounce_rate": {
      "value": 0.659906,
      "rendered": "65.99%"
    },
    "career_site_events.average_session_duration": {
      "value": 5.787e-8,
      "rendered": "0:00:00",
      "filterable_value": "0.00000005787"
    },
    "career_site_events.unique_user": {
      "value": 1
    },
    "career_site_events.total_users": {
      "value": 1
    }
  },
  {
    "career_site_events.event_month": {
      "value": "2024-05",
      "links": [
        {
          "label": "by Event Week",
          "label_prefix": "by",
          "label_value": "Event Week",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_week,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        },
        {
          "label": "by Event Date",
          "label_prefix": "by",
          "label_value": "Event Date",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_date,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        }
      ]
    },
    "career_site_events.page_title": {
      "value": "Sales Associate (Soft Goods) job in Swift Current at SportChek"
    },
    "bounce_rate.bounce_rate": {
      "value": 0.659906,
      "rendered": "65.99%"
    },
    "career_site_events.average_session_duration": {
      "value": 0.000027986111,
      "rendered": "0:00:02",
      "filterable_value": "0.000027986111"
    },
    "career_site_events.unique_user": {
      "value": 2
    },
    "career_site_events.total_users": {
      "value": 2
    }
  },
  {
    "career_site_events.event_month": {
      "value": "2024-05",
      "links": [
        {
          "label": "by Event Week",
          "label_prefix": "by",
          "label_value": "Event Week",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_week,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        },
        {
          "label": "by Event Date",
          "label_prefix": "by",
          "label_value": "Event Date",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_date,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        }
      ]
    },
    "career_site_events.page_title": {
      "value": "Sales Associate (Hard Goods - General) job in North York at SportChek",
      "filterable_value": "\"Sales Associate (Hard Goods - General) job in North York at SportChek\""
    },
    "bounce_rate.bounce_rate": {
      "value": 0.659906,
      "rendered": "65.99%"
    },
    "career_site_events.average_session_duration": {
      "value": 0.00010380787,
      "rendered": "0:00:09"
    },
    "career_site_events.unique_user": {
      "value": 1
    },
    "career_site_events.total_users": {
      "value": 1
    }
  },
  {
    "career_site_events.event_month": {
      "value": "2024-05",
      "links": [
        {
          "label": "by Event Week",
          "label_prefix": "by",
          "label_value": "Event Week",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_week,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        },
        {
          "label": "by Event Date",
          "label_prefix": "by",
          "label_value": "Event Date",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_date,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        }
      ]
    },
    "career_site_events.page_title": {
      "value": "Retail Customer Advisor Lead job in Cornwall at SportChek"
    },
    "bounce_rate.bounce_rate": {
      "value": 0.659906,
      "rendered": "65.99%"
    },
    "career_site_events.average_session_duration": {
      "value": 1.15741e-7,
      "rendered": "0:00:00",
      "filterable_value": "0.000000115741"
    },
    "career_site_events.unique_user": {
      "value": 1
    },
    "career_site_events.total_users": {
      "value": 1
    }
  },
  {
    "career_site_events.event_month": {
      "value": "2024-05",
      "links": [
        {
          "label": "by Event Week",
          "label_prefix": "by",
          "label_value": "Event Week",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_week,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        },
        {
          "label": "by Event Date",
          "label_prefix": "by",
          "label_value": "Event Date",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_date,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        }
      ]
    },
    "career_site_events.page_title": {
      "value": "Search jobs at Mindfield Careers"
    },
    "bounce_rate.bounce_rate": {
      "value": 0.6710716666666667,
      "rendered": "67.11%"
    },
    "career_site_events.average_session_duration": {
      "value": 0.001718069444,
      "rendered": "0:02:28"
    },
    "career_site_events.unique_user": {
      "value": 53
    },
    "career_site_events.total_users": {
      "value": 69
    }
  },
  {
    "career_site_events.event_month": {
      "value": "2024-05",
      "links": [
        {
          "label": "by Event Week",
          "label_prefix": "by",
          "label_value": "Event Week",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_week,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        },
        {
          "label": "by Event Date",
          "label_prefix": "by",
          "label_value": "Event Date",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_date,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        }
      ]
    },
    "career_site_events.page_title": {
      "value": "Shift Leader job in Duncan at Mark's",
      "filterable_value": "\"Shift Leader job in Duncan at Mark's\""
    },
    "bounce_rate.bounce_rate": {
      "value": 0.659906,
      "rendered": "65.99%"
    },
    "career_site_events.average_session_duration": {
      "value": 2.8935e-8,
      "rendered": "0:00:00",
      "filterable_value": "0.000000028935"
    },
    "career_site_events.unique_user": {
      "value": 1
    },
    "career_site_events.total_users": {
      "value": 2
    }
  },
  {
    "career_site_events.event_month": {
      "value": "2024-05",
      "links": [
        {
          "label": "by Event Week",
          "label_prefix": "by",
          "label_value": "Event Week",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_week,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        },
        {
          "label": "by Event Date",
          "label_prefix": "by",
          "label_value": "Event Date",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_date,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        }
      ]
    },
    "career_site_events.page_title": {
      "value": "Sales Associate (Hard Goods - General) job in Burnaby at SportChek",
      "filterable_value": "\"Sales Associate (Hard Goods - General) job in Burnaby at SportChek\""
    },
    "bounce_rate.bounce_rate": {
      "value": 0.665456,
      "rendered": "66.55%"
    },
    "career_site_events.average_session_duration": {
      "value": 0.000074275174,
      "rendered": "0:00:06",
      "filterable_value": "0.000074275174"
    },
    "career_site_events.unique_user": {
      "value": 5
    },
    "career_site_events.total_users": {
      "value": 5
    }
  },
  {
    "career_site_events.event_month": {
      "value": "2024-05",
      "links": [
        {
          "label": "by Event Week",
          "label_prefix": "by",
          "label_value": "Event Week",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_week,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        },
        {
          "label": "by Event Date",
          "label_prefix": "by",
          "label_value": "Event Date",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_date,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        }
      ]
    },
    "career_site_events.page_title": {
      "value": "Sales Associate job in Nepean at Mark's | Mindfield Careers",
      "filterable_value": "\"Sales Associate job in Nepean at Mark's | Mindfield Careers\""
    },
    "bounce_rate.bounce_rate": {
      "value": 0.671006,
      "rendered": "67.10%"
    },
    "career_site_events.average_session_duration": {
      "value": 0.000500914352,
      "rendered": "0:00:43"
    },
    "career_site_events.unique_user": {
      "value": 1
    },
    "career_site_events.total_users": {
      "value": 1
    }
  },
  {
    "career_site_events.event_month": {
      "value": "2024-05",
      "links": [
        {
          "label": "by Event Week",
          "label_prefix": "by",
          "label_value": "Event Week",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_week,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        },
        {
          "label": "by Event Date",
          "label_prefix": "by",
          "label_value": "Event Date",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_date,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        }
      ]
    },
    "career_site_events.page_title": {
      "value": "Pro Shop Technician job in Barrie at Pro Hockey Life"
    },
    "bounce_rate.bounce_rate": {
      "value": 0.6711045,
      "rendered": "67.11%"
    },
    "career_site_events.average_session_duration": {
      "value": 0.000154996142,
      "rendered": "0:00:13"
    },
    "career_site_events.unique_user": {
      "value": 3
    },
    "career_site_events.total_users": {
      "value": 3
    }
  },
  {
    "career_site_events.event_month": {
      "value": "2024-05",
      "links": [
        {
          "label": "by Event Week",
          "label_prefix": "by",
          "label_value": "Event Week",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_week,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        },
        {
          "label": "by Event Date",
          "label_prefix": "by",
          "label_value": "Event Date",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_date,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        }
      ]
    },
    "career_site_events.page_title": {
      "value": "Retail Back of House Lead job in Barrie at Mark's",
      "filterable_value": "\"Retail Back of House Lead job in Barrie at Mark's\""
    },
    "bounce_rate.bounce_rate": {
      "value": 0.6766545,
      "rendered": "67.67%"
    },
    "career_site_events.average_session_duration": {
      "value": 0.000312167245,
      "rendered": "0:00:27"
    },
    "career_site_events.unique_user": {
      "value": 4
    },
    "career_site_events.total_users": {
      "value": 4
    }
  },
  {
    "career_site_events.event_month": {
      "value": "2024-05",
      "links": [
        {
          "label": "by Event Week",
          "label_prefix": "by",
          "label_value": "Event Week",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_week,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        },
        {
          "label": "by Event Date",
          "label_prefix": "by",
          "label_value": "Event Date",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_date,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        }
      ]
    },
    "career_site_events.page_title": {
      "value": "Sales Associate job in Halifax at SportChek"
    },
    "bounce_rate.bounce_rate": {
      "value": 0.6710716666666667,
      "rendered": "67.11%"
    },
    "career_site_events.average_session_duration": {
      "value": 0.00509886725,
      "rendered": "0:07:21"
    },
    "career_site_events.unique_user": {
      "value": 14
    },
    "career_site_events.total_users": {
      "value": 17
    }
  },
  {
    "career_site_events.event_month": {
      "value": "2024-05",
      "links": [
        {
          "label": "by Event Week",
          "label_prefix": "by",
          "label_value": "Event Week",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_week,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        },
        {
          "label": "by Event Date",
          "label_prefix": "by",
          "label_value": "Event Date",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_date,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        }
      ]
    },
    "career_site_events.page_title": {
      "value": "Sales Associate (Clothing) job in Etobicoke at SportChek | Mindfield Careers"
    },
    "bounce_rate.bounce_rate": {
      "value": 0.665456,
      "rendered": "66.55%"
    },
    "career_site_events.average_session_duration": {
      "value": 0.000046491898,
      "rendered": "0:00:04",
      "filterable_value": "0.000046491898"
    },
    "career_site_events.unique_user": {
      "value": 3
    },
    "career_site_events.total_users": {
      "value": 3
    }
  },
  {
    "career_site_events.event_month": {
      "value": "2024-05",
      "links": [
        {
          "label": "by Event Week",
          "label_prefix": "by",
          "label_value": "Event Week",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_week,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        },
        {
          "label": "by Event Date",
          "label_prefix": "by",
          "label_value": "Event Date",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_date,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        }
      ]
    },
    "career_site_events.page_title": {
      "value": "Service Shop Technician (Advanced - Bike) job in Barrie at SportChek",
      "filterable_value": "\"Service Shop Technician (Advanced - Bike) job in Barrie at SportChek\""
    },
    "bounce_rate.bounce_rate": {
      "value": 0.671006,
      "rendered": "67.10%"
    },
    "career_site_events.average_session_duration": {
      "value": 0.010643206019,
      "rendered": "0:15:20"
    },
    "career_site_events.unique_user": {
      "value": 3
    },
    "career_site_events.total_users": {
      "value": 3
    }
  },
  {
    "career_site_events.event_month": {
      "value": "2024-05",
      "links": [
        {
          "label": "by Event Week",
          "label_prefix": "by",
          "label_value": "Event Week",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_week,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        },
        {
          "label": "by Event Date",
          "label_prefix": "by",
          "label_value": "Event Date",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_date,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        }
      ]
    },
    "career_site_events.page_title": {
      "value": "Order Fulfillment Associate job in Edmonton at SportChek"
    },
    "bounce_rate.bounce_rate": {
      "value": 0.6710716666666667,
      "rendered": "67.11%"
    },
    "career_site_events.average_session_duration": {
      "value": 0.000438475529,
      "rendered": "0:00:38"
    },
    "career_site_events.unique_user": {
      "value": 10
    },
    "career_site_events.total_users": {
      "value": 10
    }
  },
  {
    "career_site_events.event_month": {
      "value": "2024-05",
      "links": [
        {
          "label": "by Event Week",
          "label_prefix": "by",
          "label_value": "Event Week",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_week,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        },
        {
          "label": "by Event Date",
          "label_prefix": "by",
          "label_value": "Event Date",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_date,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        }
      ]
    },
    "career_site_events.page_title": {
      "value": "Work as Frontend Engineer at Joveo in India"
    },
    "bounce_rate.bounce_rate": {
      "value": 0.5720144285714286,
      "rendered": "57.20%"
    },
    "career_site_events.average_session_duration": {
      "value": 0.004426555638,
      "rendered": "0:06:22"
    },
    "career_site_events.unique_user": {
      "value": 37
    },
    "career_site_events.total_users": {
      "value": 60
    }
  },
  {
    "career_site_events.event_month": {
      "value": "2024-05",
      "links": [
        {
          "label": "by Event Week",
          "label_prefix": "by",
          "label_value": "Event Week",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_week,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        },
        {
          "label": "by Event Date",
          "label_prefix": "by",
          "label_value": "Event Date",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_date,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        }
      ]
    },
    "career_site_events.page_title": {
      "value": "Sales Associate job in Oakville at Mark's",
      "filterable_value": "\"Sales Associate job in Oakville at Mark's\""
    },
    "bounce_rate.bounce_rate": {
      "value": 0.665456,
      "rendered": "66.55%"
    },
    "career_site_events.average_session_duration": {
      "value": 0.000016392196,
      "rendered": "0:00:01",
      "filterable_value": "0.000016392196"
    },
    "career_site_events.unique_user": {
      "value": 5
    },
    "career_site_events.total_users": {
      "value": 6
    }
  },
  {
    "career_site_events.event_month": {
      "value": "2024-05",
      "links": [
        {
          "label": "by Event Week",
          "label_prefix": "by",
          "label_value": "Event Week",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_week,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        },
        {
          "label": "by Event Date",
          "label_prefix": "by",
          "label_value": "Event Date",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_date,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        }
      ]
    },
    "career_site_events.page_title": {
      "value": "Mark's Careers",
      "filterable_value": "\"Mark's Careers\""
    },
    "bounce_rate.bounce_rate": {
      "value": 0.6710716666666667,
      "rendered": "67.11%"
    },
    "career_site_events.average_session_duration": {
      "value": 0.001352246854,
      "rendered": "0:01:57"
    },
    "career_site_events.unique_user": {
      "value": 28
    },
    "career_site_events.total_users": {
      "value": 34
    }
  },
  {
    "career_site_events.event_month": {
      "value": "2024-05",
      "links": [
        {
          "label": "by Event Week",
          "label_prefix": "by",
          "label_value": "Event Week",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_week,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        },
        {
          "label": "by Event Date",
          "label_prefix": "by",
          "label_value": "Event Date",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_date,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        }
      ]
    },
    "career_site_events.page_title": {
      "value": "Retail Customer Advisor Lead (Clothing) job in Charlottetown at SportChek"
    },
    "bounce_rate.bounce_rate": {
      "value": 0.659906,
      "rendered": "65.99%"
    },
    "career_site_events.average_session_duration": {
      "value": 0.000121319444,
      "rendered": "0:00:10"
    },
    "career_site_events.unique_user": {
      "value": 1
    },
    "career_site_events.total_users": {
      "value": 1
    }
  },
  {
    "career_site_events.event_month": {
      "value": "2024-05",
      "links": [
        {
          "label": "by Event Week",
          "label_prefix": "by",
          "label_value": "Event Week",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_week,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        },
        {
          "label": "by Event Date",
          "label_prefix": "by",
          "label_value": "Event Date",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_date,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        }
      ]
    },
    "career_site_events.page_title": {
      "value": "Driver job in Mississauga at PartSource"
    },
    "bounce_rate.bounce_rate": {
      "value": 0.671006,
      "rendered": "67.10%"
    },
    "career_site_events.average_session_duration": {
      "value": 0.000075278742,
      "rendered": "0:00:07",
      "filterable_value": "0.000075278742"
    },
    "career_site_events.unique_user": {
      "value": 3
    },
    "career_site_events.total_users": {
      "value": 3
    }
  },
  {
    "career_site_events.event_month": {
      "value": "2024-05",
      "links": [
        {
          "label": "by Event Week",
          "label_prefix": "by",
          "label_value": "Event Week",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_week,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        },
        {
          "label": "by Event Date",
          "label_prefix": "by",
          "label_value": "Event Date",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_date,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        }
      ]
    },
    "career_site_events.page_title": {
      "value": "Order Fulfillment Associate job in Kelowna at SportChek"
    },
    "bounce_rate.bounce_rate": {
      "value": 0.665456,
      "rendered": "66.55%"
    },
    "career_site_events.average_session_duration": {
      "value": 0.000100461034,
      "rendered": "0:00:09"
    },
    "career_site_events.unique_user": {
      "value": 4
    },
    "career_site_events.total_users": {
      "value": 5
    }
  },
  {
    "career_site_events.event_month": {
      "value": "2024-05",
      "links": [
        {
          "label": "by Event Week",
          "label_prefix": "by",
          "label_value": "Event Week",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_week,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        },
        {
          "label": "by Event Date",
          "label_prefix": "by",
          "label_value": "Event Date",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_date,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        }
      ]
    },
    "career_site_events.page_title": {
      "value": "Automotive Parts Advisor job in Brampton at PartSource"
    },
    "bounce_rate.bounce_rate": {
      "value": 0.665456,
      "rendered": "66.55%"
    },
    "career_site_events.average_session_duration": {
      "value": 0.000031927807,
      "rendered": "0:00:03",
      "filterable_value": "0.000031927807"
    },
    "career_site_events.unique_user": {
      "value": 6
    },
    "career_site_events.total_users": {
      "value": 7
    }
  },
  {
    "career_site_events.event_month": {
      "value": "2024-05",
      "links": [
        {
          "label": "by Event Week",
          "label_prefix": "by",
          "label_value": "Event Week",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_week,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        },
        {
          "label": "by Event Date",
          "label_prefix": "by",
          "label_value": "Event Date",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_date,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        }
      ]
    },
    "career_site_events.page_title": {
      "value": "Sales Associate (Hard Goods - General) job in Sudbury at SportChek",
      "filterable_value": "\"Sales Associate (Hard Goods - General) job in Sudbury at SportChek\""
    },
    "bounce_rate.bounce_rate": {
      "value": 0.659906,
      "rendered": "65.99%"
    },
    "career_site_events.average_session_duration": {
      "value": 6.9444e-8,
      "rendered": "0:00:00",
      "filterable_value": "0.000000069444"
    },
    "career_site_events.unique_user": {
      "value": 1
    },
    "career_site_events.total_users": {
      "value": 1
    }
  },
  {
    "career_site_events.event_month": {
      "value": "2024-05",
      "links": [
        {
          "label": "by Event Week",
          "label_prefix": "by",
          "label_value": "Event Week",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_week,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        },
        {
          "label": "by Event Date",
          "label_prefix": "by",
          "label_value": "Event Date",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_date,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        }
      ]
    },
    "career_site_events.page_title": {
      "value": "Retail Customer Advisor Lead job in Calgary at SportChek"
    },
    "bounce_rate.bounce_rate": {
      "value": 0.6710716666666667,
      "rendered": "67.11%"
    },
    "career_site_events.average_session_duration": {
      "value": 0.000254719329,
      "rendered": "0:00:22"
    },
    "career_site_events.unique_user": {
      "value": 6
    },
    "career_site_events.total_users": {
      "value": 8
    }
  },
  {
    "career_site_events.event_month": {
      "value": "2024-05",
      "links": [
        {
          "label": "by Event Week",
          "label_prefix": "by",
          "label_value": "Event Week",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_week,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        },
        {
          "label": "by Event Date",
          "label_prefix": "by",
          "label_value": "Event Date",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_date,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        }
      ]
    },
    "career_site_events.page_title": {
      "value": "Cashier job in Peterborough at SportChek"
    },
    "bounce_rate.bounce_rate": {
      "value": 0.659906,
      "rendered": "65.99%"
    },
    "career_site_events.average_session_duration": {
      "value": 8.1019e-8,
      "rendered": "0:00:00",
      "filterable_value": "0.000000081019"
    },
    "career_site_events.unique_user": {
      "value": 2
    },
    "career_site_events.total_users": {
      "value": 3
    }
  },
  {
    "career_site_events.event_month": {
      "value": "2024-05",
      "links": [
        {
          "label": "by Event Week",
          "label_prefix": "by",
          "label_value": "Event Week",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_week,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        },
        {
          "label": "by Event Date",
          "label_prefix": "by",
          "label_value": "Event Date",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_date,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        }
      ]
    },
    "career_site_events.page_title": {
      "value": "Cashier job in Sudbury at SportChek"
    },
    "bounce_rate.bounce_rate": {
      "value": 0.6766545,
      "rendered": "67.67%"
    },
    "career_site_events.average_session_duration": {
      "value": 0.000062064043,
      "rendered": "0:00:05",
      "filterable_value": "0.000062064043"
    },
    "career_site_events.unique_user": {
      "value": 3
    },
    "career_site_events.total_users": {
      "value": 3
    }
  },
  {
    "career_site_events.event_month": {
      "value": "2024-05",
      "links": [
        {
          "label": "by Event Week",
          "label_prefix": "by",
          "label_value": "Event Week",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_week,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        },
        {
          "label": "by Event Date",
          "label_prefix": "by",
          "label_value": "Event Date",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_date,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        }
      ]
    },
    "career_site_events.page_title": {
      "value": "Sales Associate (Clothing) job in Edmonton at SportChek"
    },
    "bounce_rate.bounce_rate": {
      "value": 0.6710716666666667,
      "rendered": "67.11%"
    },
    "career_site_events.average_session_duration": {
      "value": 0.00035002568,
      "rendered": "0:00:30"
    },
    "career_site_events.unique_user": {
      "value": 18
    },
    "career_site_events.total_users": {
      "value": 21
    }
  },
  {
    "career_site_events.event_month": {
      "value": "2024-05",
      "links": [
        {
          "label": "by Event Week",
          "label_prefix": "by",
          "label_value": "Event Week",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_week,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        },
        {
          "label": "by Event Date",
          "label_prefix": "by",
          "label_value": "Event Date",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_date,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        }
      ]
    },
    "career_site_events.page_title": {
      "value": "Security ",
      "filterable_value": "\"Security \""
    },
    "bounce_rate.bounce_rate": {
      "value": 0.659906,
      "rendered": "65.99%"
    },
    "career_site_events.average_session_duration": {
      "value": 0.000093625579,
      "rendered": "0:00:08",
      "filterable_value": "0.000093625579"
    },
    "career_site_events.unique_user": {
      "value": 1
    },
    "career_site_events.total_users": {
      "value": 1
    }
  },
  {
    "career_site_events.event_month": {
      "value": "2024-05",
      "links": [
        {
          "label": "by Event Week",
          "label_prefix": "by",
          "label_value": "Event Week",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_week,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        },
        {
          "label": "by Event Date",
          "label_prefix": "by",
          "label_value": "Event Date",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_date,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        }
      ]
    },
    "career_site_events.page_title": {
      "value": "Emploi Associé aux ventes en Quebec chez L'Équipeur",
      "filterable_value": "\"Emploi Associé aux ventes en Quebec chez L'Équipeur\""
    },
    "bounce_rate.bounce_rate": {
      "value": 0.659906,
      "rendered": "65.99%"
    },
    "career_site_events.average_session_duration": {
      "value": 0.00005765625,
      "rendered": "0:00:05",
      "filterable_value": "0.00005765625"
    },
    "career_site_events.unique_user": {
      "value": 1
    },
    "career_site_events.total_users": {
      "value": 1
    }
  },
  {
    "career_site_events.event_month": {
      "value": "2024-05",
      "links": [
        {
          "label": "by Event Week",
          "label_prefix": "by",
          "label_value": "Event Week",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_week,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        },
        {
          "label": "by Event Date",
          "label_prefix": "by",
          "label_value": "Event Date",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_date,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        }
      ]
    },
    "career_site_events.page_title": {
      "value": "Sales Associate (Footwear) job in Victoria at SportChek | Mindfield Careers"
    },
    "bounce_rate.bounce_rate": {
      "value": 0.659906,
      "rendered": "65.99%"
    },
    "career_site_events.average_session_duration": {
      "value": 0.001577314815,
      "rendered": "0:02:16"
    },
    "career_site_events.unique_user": {
      "value": 1
    },
    "career_site_events.total_users": {
      "value": 1
    }
  },
  {
    "career_site_events.event_month": {
      "value": "2024-05",
      "links": [
        {
          "label": "by Event Week",
          "label_prefix": "by",
          "label_value": "Event Week",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_week,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        },
        {
          "label": "by Event Date",
          "label_prefix": "by",
          "label_value": "Event Date",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_date,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        }
      ]
    },
    "career_site_events.page_title": {
      "value": "VP of Engineering job in Berkeley at DaXtra Technologies"
    },
    "bounce_rate.bounce_rate": {
      "value": 0.671006,
      "rendered": "67.10%"
    },
    "career_site_events.average_session_duration": {
      "value": 0.000239324846,
      "rendered": "0:00:21"
    },
    "career_site_events.unique_user": {
      "value": 1
    },
    "career_site_events.total_users": {
      "value": 1
    }
  },
  {
    "career_site_events.event_month": {
      "value": "2024-05",
      "links": [
        {
          "label": "by Event Week",
          "label_prefix": "by",
          "label_value": "Event Week",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_week,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        },
        {
          "label": "by Event Date",
          "label_prefix": "by",
          "label_value": "Event Date",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_date,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        }
      ]
    },
    "career_site_events.page_title": {
      "value": "Driver job in Hamilton at PartSource"
    },
    "bounce_rate.bounce_rate": {
      "value": 0.659906,
      "rendered": "65.99%"
    },
    "career_site_events.average_session_duration": {
      "value": 1.1574e-8,
      "rendered": "0:00:00",
      "filterable_value": "0.000000011574"
    },
    "career_site_events.unique_user": {
      "value": 1
    },
    "career_site_events.total_users": {
      "value": 1
    }
  },
  {
    "career_site_events.event_month": {
      "value": "2024-05",
      "links": [
        {
          "label": "by Event Week",
          "label_prefix": "by",
          "label_value": "Event Week",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_week,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        },
        {
          "label": "by Event Date",
          "label_prefix": "by",
          "label_value": "Event Date",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_date,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        }
      ]
    },
    "career_site_events.page_title": {
      "value": "Sales Associate job in Brandon at SportChek"
    },
    "bounce_rate.bounce_rate": {
      "value": 0.659906,
      "rendered": "65.99%"
    },
    "career_site_events.average_session_duration": {
      "value": 0.000111866582,
      "rendered": "0:00:10"
    },
    "career_site_events.unique_user": {
      "value": 2
    },
    "career_site_events.total_users": {
      "value": 2
    }
  },
  {
    "career_site_events.event_month": {
      "value": "2024-05",
      "links": [
        {
          "label": "by Event Week",
          "label_prefix": "by",
          "label_value": "Event Week",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_week,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        },
        {
          "label": "by Event Date",
          "label_prefix": "by",
          "label_value": "Event Date",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_date,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        }
      ]
    },
    "career_site_events.page_title": {
      "value": "Shift Leader job in Labrador City at Mark's",
      "filterable_value": "\"Shift Leader job in Labrador City at Mark's\""
    },
    "bounce_rate.bounce_rate": {
      "value": 0.659906,
      "rendered": "65.99%"
    },
    "career_site_events.average_session_duration": {
      "value": 0.000817899306,
      "rendered": "0:01:11"
    },
    "career_site_events.unique_user": {
      "value": 2
    },
    "career_site_events.total_users": {
      "value": 2
    }
  },
  {
    "career_site_events.event_month": {
      "value": "2024-05",
      "links": [
        {
          "label": "by Event Week",
          "label_prefix": "by",
          "label_value": "Event Week",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_week,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        },
        {
          "label": "by Event Date",
          "label_prefix": "by",
          "label_value": "Event Date",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_date,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        }
      ]
    },
    "career_site_events.page_title": {
      "value": "Sales Associate job in Sudbury at Pro Hockey Life"
    },
    "bounce_rate.bounce_rate": {
      "value": 0.659906,
      "rendered": "65.99%"
    },
    "career_site_events.average_session_duration": {
      "value": 0.000088128472,
      "rendered": "0:00:08",
      "filterable_value": "0.000088128472"
    },
    "career_site_events.unique_user": {
      "value": 5
    },
    "career_site_events.total_users": {
      "value": 8
    }
  },
  {
    "career_site_events.event_month": {
      "value": "2024-05",
      "links": [
        {
          "label": "by Event Week",
          "label_prefix": "by",
          "label_value": "Event Week",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_week,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        },
        {
          "label": "by Event Date",
          "label_prefix": "by",
          "label_value": "Event Date",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_date,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        }
      ]
    },
    "career_site_events.page_title": {
      "value": "Retail Customer Advisor Lead (Footwear) job in Winnipeg at SportChek"
    },
    "bounce_rate.bounce_rate": {
      "value": 0.671006,
      "rendered": "67.10%"
    },
    "career_site_events.average_session_duration": {
      "value": 0.00038375,
      "rendered": "0:00:33"
    },
    "career_site_events.unique_user": {
      "value": 1
    },
    "career_site_events.total_users": {
      "value": 1
    }
  },
  {
    "career_site_events.event_month": {
      "value": "2024-05",
      "links": [
        {
          "label": "by Event Week",
          "label_prefix": "by",
          "label_value": "Event Week",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_week,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        },
        {
          "label": "by Event Date",
          "label_prefix": "by",
          "label_value": "Event Date",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_date,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        }
      ]
    },
    "career_site_events.page_title": {
      "value": "Rechercher des emplois chez Canadian Tire Carrières"
    },
    "bounce_rate.bounce_rate": {
      "value": 0.671006,
      "rendered": "67.10%"
    },
    "career_site_events.average_session_duration": {
      "value": 3.4722e-8,
      "rendered": "0:00:00",
      "filterable_value": "0.000000034722"
    },
    "career_site_events.unique_user": {
      "value": 1
    },
    "career_site_events.total_users": {
      "value": 1
    }
  },
  {
    "career_site_events.event_month": {
      "value": "2024-05",
      "links": [
        {
          "label": "by Event Week",
          "label_prefix": "by",
          "label_value": "Event Week",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_week,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        },
        {
          "label": "by Event Date",
          "label_prefix": "by",
          "label_value": "Event Date",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_date,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        }
      ]
    },
    "career_site_events.page_title": {
      "value": "Sales Associate job in Miramichi at Mark's",
      "filterable_value": "\"Sales Associate job in Miramichi at Mark's\""
    },
    "bounce_rate.bounce_rate": {
      "value": 0.659906,
      "rendered": "65.99%"
    },
    "career_site_events.average_session_duration": {
      "value": 6.3657e-8,
      "rendered": "0:00:00",
      "filterable_value": "0.000000063657"
    },
    "career_site_events.unique_user": {
      "value": 1
    },
    "career_site_events.total_users": {
      "value": 2
    }
  },
  {
    "career_site_events.event_month": {
      "value": "2024-05",
      "links": [
        {
          "label": "by Event Week",
          "label_prefix": "by",
          "label_value": "Event Week",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_week,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        },
        {
          "label": "by Event Date",
          "label_prefix": "by",
          "label_value": "Event Date",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_date,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        }
      ]
    },
    "career_site_events.page_title": {
      "value": "Mindfield Jobs"
    },
    "bounce_rate.bounce_rate": {
      "value": 0.659906,
      "rendered": "65.99%"
    },
    "career_site_events.average_session_duration": {
      "value": 2.3148e-8,
      "rendered": "0:00:00",
      "filterable_value": "0.000000023148"
    },
    "career_site_events.unique_user": {
      "value": 1
    },
    "career_site_events.total_users": {
      "value": 1
    }
  },
  {
    "career_site_events.event_month": {
      "value": "2024-05",
      "links": [
        {
          "label": "by Event Week",
          "label_prefix": "by",
          "label_value": "Event Week",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_week,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        },
        {
          "label": "by Event Date",
          "label_prefix": "by",
          "label_value": "Event Date",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_date,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        }
      ]
    },
    "career_site_events.page_title": {
      "value": "Sales Associate (Hard Goods - Hockey) job in Steinbach at SportChek",
      "filterable_value": "\"Sales Associate (Hard Goods - Hockey) job in Steinbach at SportChek\""
    },
    "bounce_rate.bounce_rate": {
      "value": 0.6710716666666667,
      "rendered": "67.11%"
    },
    "career_site_events.average_session_duration": {
      "value": 0.000094241175,
      "rendered": "0:00:08",
      "filterable_value": "0.000094241175"
    },
    "career_site_events.unique_user": {
      "value": 5
    },
    "career_site_events.total_users": {
      "value": 5
    }
  },
  {
    "career_site_events.event_month": {
      "value": "2024-05",
      "links": [
        {
          "label": "by Event Week",
          "label_prefix": "by",
          "label_value": "Event Week",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_week,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        },
        {
          "label": "by Event Date",
          "label_prefix": "by",
          "label_value": "Event Date",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_date,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        }
      ]
    },
    "career_site_events.page_title": {
      "value": "Sales Associate job in Tsawwassen at SportChek"
    },
    "bounce_rate.bounce_rate": {
      "value": 0.6710716666666667,
      "rendered": "67.11%"
    },
    "career_site_events.average_session_duration": {
      "value": 0.006062468171,
      "rendered": "0:08:44"
    },
    "career_site_events.unique_user": {
      "value": 4
    },
    "career_site_events.total_users": {
      "value": 6
    }
  },
  {
    "career_site_events.event_month": {
      "value": "2024-05",
      "links": [
        {
          "label": "by Event Week",
          "label_prefix": "by",
          "label_value": "Event Week",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_week,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        },
        {
          "label": "by Event Date",
          "label_prefix": "by",
          "label_value": "Event Date",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_date,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        }
      ]
    },
    "career_site_events.page_title": {
      "value": "Work as Data Engineer at Joveo in India"
    },
    "bounce_rate.bounce_rate": {
      "value": 0.6076828571428571,
      "rendered": "60.77%"
    },
    "career_site_events.average_session_duration": {
      "value": 0.000007557111,
      "rendered": "0:00:01",
      "filterable_value": "0.000007557111"
    },
    "career_site_events.unique_user": {
      "value": 30
    },
    "career_site_events.total_users": {
      "value": 34
    }
  },
  {
    "career_site_events.event_month": {
      "value": "2024-05",
      "links": [
        {
          "label": "by Event Week",
          "label_prefix": "by",
          "label_value": "Event Week",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_week,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        },
        {
          "label": "by Event Date",
          "label_prefix": "by",
          "label_value": "Event Date",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_date,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        }
      ]
    },
    "career_site_events.page_title": {
      "value": "Work as Enterprise Sales Executive at Joveo in United States"
    },
    "bounce_rate.bounce_rate": {
      "value": 0.5720144285714286,
      "rendered": "57.20%"
    },
    "career_site_events.average_session_duration": {
      "value": 0.013602837077,
      "rendered": "0:19:35"
    },
    "career_site_events.unique_user": {
      "value": 38
    },
    "career_site_events.total_users": {
      "value": 43
    }
  },
  {
    "career_site_events.event_month": {
      "value": "2024-05",
      "links": [
        {
          "label": "by Event Week",
          "label_prefix": "by",
          "label_value": "Event Week",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_week,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        },
        {
          "label": "by Event Date",
          "label_prefix": "by",
          "label_value": "Event Date",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_date,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        }
      ]
    },
    "career_site_events.page_title": {
      "value": "Shift Leader job in Essex at Mark's",
      "filterable_value": "\"Shift Leader job in Essex at Mark's\""
    },
    "bounce_rate.bounce_rate": {
      "value": 0.665456,
      "rendered": "66.55%"
    },
    "career_site_events.average_session_duration": {
      "value": 0.087740870949,
      "rendered": "2:06:21"
    },
    "career_site_events.unique_user": {
      "value": 7
    },
    "career_site_events.total_users": {
      "value": 7
    }
  },
  {
    "career_site_events.event_month": {
      "value": "2024-05",
      "links": [
        {
          "label": "by Event Week",
          "label_prefix": "by",
          "label_value": "Event Week",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_week,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        },
        {
          "label": "by Event Date",
          "label_prefix": "by",
          "label_value": "Event Date",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_date,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        }
      ]
    },
    "career_site_events.page_title": {
      "value": "Sales Associate job in Mississauga at Mark's",
      "filterable_value": "\"Sales Associate job in Mississauga at Mark's\""
    },
    "bounce_rate.bounce_rate": {
      "value": 0.6710716666666667,
      "rendered": "67.11%"
    },
    "career_site_events.average_session_duration": {
      "value": 0.00148647895,
      "rendered": "0:02:08"
    },
    "career_site_events.unique_user": {
      "value": 33
    },
    "career_site_events.total_users": {
      "value": 36
    }
  },
  {
    "career_site_events.event_month": {
      "value": "2024-05",
      "links": [
        {
          "label": "by Event Week",
          "label_prefix": "by",
          "label_value": "Event Week",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_week,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        },
        {
          "label": "by Event Date",
          "label_prefix": "by",
          "label_value": "Event Date",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_date,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        }
      ]
    },
    "career_site_events.page_title": {
      "value": "Cashier job in Calgary at SportChek"
    },
    "bounce_rate.bounce_rate": {
      "value": 0.665456,
      "rendered": "66.55%"
    },
    "career_site_events.average_session_duration": {
      "value": 0.010672928241,
      "rendered": "0:15:22"
    },
    "career_site_events.unique_user": {
      "value": 2
    },
    "career_site_events.total_users": {
      "value": 2
    }
  },
  {
    "career_site_events.event_month": {
      "value": "2024-05",
      "links": [
        {
          "label": "by Event Week",
          "label_prefix": "by",
          "label_value": "Event Week",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_week,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        },
        {
          "label": "by Event Date",
          "label_prefix": "by",
          "label_value": "Event Date",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_date,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        }
      ]
    },
    "career_site_events.page_title": {
      "value": "Your saved jobs at Mindfield Careers"
    },
    "bounce_rate.bounce_rate": {
      "value": 0.665456,
      "rendered": "66.55%"
    },
    "career_site_events.average_session_duration": {
      "value": 0.000009405271,
      "rendered": "0:00:01",
      "filterable_value": "0.000009405271"
    },
    "career_site_events.unique_user": {
      "value": 2
    },
    "career_site_events.total_users": {
      "value": 2
    }
  },
  {
    "career_site_events.event_month": {
      "value": "2024-05",
      "links": [
        {
          "label": "by Event Week",
          "label_prefix": "by",
          "label_value": "Event Week",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_week,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        },
        {
          "label": "by Event Date",
          "label_prefix": "by",
          "label_value": "Event Date",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_date,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        }
      ]
    },
    "career_site_events.page_title": {
      "value": "Automotive Parts Advisor job in Hamilton at PartSource"
    },
    "bounce_rate.bounce_rate": {
      "value": 0.665456,
      "rendered": "66.55%"
    },
    "career_site_events.average_session_duration": {
      "value": 0.000048847222,
      "rendered": "0:00:04",
      "filterable_value": "0.000048847222"
    },
    "career_site_events.unique_user": {
      "value": 3
    },
    "career_site_events.total_users": {
      "value": 4
    }
  },
  {
    "career_site_events.event_month": {
      "value": "2024-05",
      "links": [
        {
          "label": "by Event Week",
          "label_prefix": "by",
          "label_value": "Event Week",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_week,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        },
        {
          "label": "by Event Date",
          "label_prefix": "by",
          "label_value": "Event Date",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_date,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        }
      ]
    },
    "career_site_events.page_title": {
      "value": "Sales Associate (Footwear) job in Ottawa at SportChek"
    },
    "bounce_rate.bounce_rate": {
      "value": 0.6710716666666667,
      "rendered": "67.11%"
    },
    "career_site_events.average_session_duration": {
      "value": 0.004806721731,
      "rendered": "0:06:55"
    },
    "career_site_events.unique_user": {
      "value": 18
    },
    "career_site_events.total_users": {
      "value": 19
    }
  },
  {
    "career_site_events.event_month": {
      "value": "2024-05",
      "links": [
        {
          "label": "by Event Week",
          "label_prefix": "by",
          "label_value": "Event Week",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_week,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        },
        {
          "label": "by Event Date",
          "label_prefix": "by",
          "label_value": "Event Date",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_date,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        }
      ]
    },
    "career_site_events.page_title": {
      "value": "Shift Leader job in St Thomas at Mark's",
      "filterable_value": "\"Shift Leader job in St Thomas at Mark's\""
    },
    "bounce_rate.bounce_rate": {
      "value": 0.671006,
      "rendered": "67.10%"
    },
    "career_site_events.average_session_duration": {
      "value": 2.8935e-8,
      "rendered": "0:00:00",
      "filterable_value": "0.000000028935"
    },
    "career_site_events.unique_user": {
      "value": 2
    },
    "career_site_events.total_users": {
      "value": 2
    }
  },
  {
    "career_site_events.event_month": {
      "value": "2024-05",
      "links": [
        {
          "label": "by Event Week",
          "label_prefix": "by",
          "label_value": "Event Week",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_week,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        },
        {
          "label": "by Event Date",
          "label_prefix": "by",
          "label_value": "Event Date",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_date,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        }
      ]
    },
    "career_site_events.page_title": {
      "value": "Sales Associate (General) job in Langley at Atmosphere"
    },
    "bounce_rate.bounce_rate": {
      "value": 0.665456,
      "rendered": "66.55%"
    },
    "career_site_events.average_session_duration": {
      "value": 0.022661212963,
      "rendered": "0:32:38"
    },
    "career_site_events.unique_user": {
      "value": 3
    },
    "career_site_events.total_users": {
      "value": 4
    }
  },
  {
    "career_site_events.event_month": {
      "value": "2024-05",
      "links": [
        {
          "label": "by Event Week",
          "label_prefix": "by",
          "label_value": "Event Week",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_week,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        },
        {
          "label": "by Event Date",
          "label_prefix": "by",
          "label_value": "Event Date",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_date,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        }
      ]
    },
    "career_site_events.page_title": {
      "value": "Sales Associate (Hard Goods - General) job in Woodstock at SportChek",
      "filterable_value": "\"Sales Associate (Hard Goods - General) job in Woodstock at SportChek\""
    },
    "bounce_rate.bounce_rate": {
      "value": 0.671006,
      "rendered": "67.10%"
    },
    "career_site_events.average_session_duration": {
      "value": 9.2593e-8,
      "rendered": "0:00:00",
      "filterable_value": "0.000000092593"
    },
    "career_site_events.unique_user": {
      "value": 1
    },
    "career_site_events.total_users": {
      "value": 1
    }
  },
  {
    "career_site_events.event_month": {
      "value": "2024-05",
      "links": [
        {
          "label": "by Event Week",
          "label_prefix": "by",
          "label_value": "Event Week",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_week,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        },
        {
          "label": "by Event Date",
          "label_prefix": "by",
          "label_value": "Event Date",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_date,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        }
      ]
    },
    "career_site_events.page_title": {
      "value": "Cashier job in Oakville at SportChek"
    },
    "bounce_rate.bounce_rate": {
      "value": 0.6710716666666667,
      "rendered": "67.11%"
    },
    "career_site_events.average_session_duration": {
      "value": 0.005526032407,
      "rendered": "0:07:57"
    },
    "career_site_events.unique_user": {
      "value": 8
    },
    "career_site_events.total_users": {
      "value": 8
    }
  },
  {
    "career_site_events.event_month": {
      "value": "2024-05",
      "links": [
        {
          "label": "by Event Week",
          "label_prefix": "by",
          "label_value": "Event Week",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_week,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        },
        {
          "label": "by Event Date",
          "label_prefix": "by",
          "label_value": "Event Date",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_date,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        }
      ]
    },
    "career_site_events.page_title": {
      "value": "Sales Associate (Footwear) job in Orleans at SportChek"
    },
    "bounce_rate.bounce_rate": {
      "value": 0.659906,
      "rendered": "65.99%"
    },
    "career_site_events.average_session_duration": {
      "value": 0.000539542824,
      "rendered": "0:00:47"
    },
    "career_site_events.unique_user": {
      "value": 1
    },
    "career_site_events.total_users": {
      "value": 1
    }
  },
  {
    "career_site_events.event_month": {
      "value": "2024-05",
      "links": [
        {
          "label": "by Event Week",
          "label_prefix": "by",
          "label_value": "Event Week",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_week,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        },
        {
          "label": "by Event Date",
          "label_prefix": "by",
          "label_value": "Event Date",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_date,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        }
      ]
    },
    "career_site_events.page_title": {
      "value": "Sales Associate job in Hawkesbury at Mark's",
      "filterable_value": "\"Sales Associate job in Hawkesbury at Mark's\""
    },
    "bounce_rate.bounce_rate": {
      "value": 0.671006,
      "rendered": "67.10%"
    },
    "career_site_events.average_session_duration": {
      "value": 0.000095329861,
      "rendered": "0:00:08",
      "filterable_value": "0.000095329861"
    },
    "career_site_events.unique_user": {
      "value": 2
    },
    "career_site_events.total_users": {
      "value": 2
    }
  },
  {
    "career_site_events.event_month": {
      "value": "2024-05",
      "links": [
        {
          "label": "by Event Week",
          "label_prefix": "by",
          "label_value": "Event Week",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_week,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        },
        {
          "label": "by Event Date",
          "label_prefix": "by",
          "label_value": "Event Date",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_date,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        }
      ]
    },
    "career_site_events.page_title": {
      "value": "Cashier job in Sudbury at Pro Hockey Life"
    },
    "bounce_rate.bounce_rate": {
      "value": 0.6710716666666667,
      "rendered": "67.11%"
    },
    "career_site_events.average_session_duration": {
      "value": 0.001329759615,
      "rendered": "0:01:55"
    },
    "career_site_events.unique_user": {
      "value": 11
    },
    "career_site_events.total_users": {
      "value": 20
    }
  },
  {
    "career_site_events.event_month": {
      "value": "2024-05",
      "links": [
        {
          "label": "by Event Week",
          "label_prefix": "by",
          "label_value": "Event Week",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_week,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        },
        {
          "label": "by Event Date",
          "label_prefix": "by",
          "label_value": "Event Date",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_date,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        }
      ]
    },
    "career_site_events.page_title": {
      "value": "Sales Associate (Hard Goods - General) job in Huntsville at SportChek",
      "filterable_value": "\"Sales Associate (Hard Goods - General) job in Huntsville at SportChek\""
    },
    "bounce_rate.bounce_rate": {
      "value": 0.671006,
      "rendered": "67.10%"
    },
    "career_site_events.average_session_duration": {
      "value": 0.000045868056,
      "rendered": "0:00:04",
      "filterable_value": "0.000045868056"
    },
    "career_site_events.unique_user": {
      "value": 1
    },
    "career_site_events.total_users": {
      "value": 1
    }
  },
  {
    "career_site_events.event_month": {
      "value": "2024-05",
      "links": [
        {
          "label": "by Event Week",
          "label_prefix": "by",
          "label_value": "Event Week",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_week,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        },
        {
          "label": "by Event Date",
          "label_prefix": "by",
          "label_value": "Event Date",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_date,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        }
      ]
    },
    "career_site_events.page_title": {
      "value": "Shift Leader job in Selkirk at Mark's",
      "filterable_value": "\"Shift Leader job in Selkirk at Mark's\""
    },
    "bounce_rate.bounce_rate": {
      "value": 0.665456,
      "rendered": "66.55%"
    },
    "career_site_events.average_session_duration": {
      "value": 0.00008947338,
      "rendered": "0:00:08",
      "filterable_value": "0.00008947338"
    },
    "career_site_events.unique_user": {
      "value": 4
    },
    "career_site_events.total_users": {
      "value": 5
    }
  },
  {
    "career_site_events.event_month": {
      "value": "2024-05",
      "links": [
        {
          "label": "by Event Week",
          "label_prefix": "by",
          "label_value": "Event Week",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_week,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        },
        {
          "label": "by Event Date",
          "label_prefix": "by",
          "label_value": "Event Date",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_date,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        }
      ]
    },
    "career_site_events.page_title": {
      "value": "Cashier job in Sault Ste. Marie at SportChek"
    },
    "bounce_rate.bounce_rate": {
      "value": 0.671006,
      "rendered": "67.10%"
    },
    "career_site_events.average_session_duration": {
      "value": 4.0509e-8,
      "rendered": "0:00:00",
      "filterable_value": "0.000000040509"
    },
    "career_site_events.unique_user": {
      "value": 2
    },
    "career_site_events.total_users": {
      "value": 2
    }
  },
  {
    "career_site_events.event_month": {
      "value": "2024-05",
      "links": [
        {
          "label": "by Event Week",
          "label_prefix": "by",
          "label_value": "Event Week",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_week,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        },
        {
          "label": "by Event Date",
          "label_prefix": "by",
          "label_value": "Event Date",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_date,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        }
      ]
    },
    "career_site_events.page_title": {
      "value": "Sales Associate (Soft Goods) job in Victoria at SportChek"
    },
    "bounce_rate.bounce_rate": {
      "value": 0.671006,
      "rendered": "67.10%"
    },
    "career_site_events.average_session_duration": {
      "value": 0.00010920317,
      "rendered": "0:00:09"
    },
    "career_site_events.unique_user": {
      "value": 2
    },
    "career_site_events.total_users": {
      "value": 3
    }
  },
  {
    "career_site_events.event_month": {
      "value": "2024-05",
      "links": [
        {
          "label": "by Event Week",
          "label_prefix": "by",
          "label_value": "Event Week",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_week,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        },
        {
          "label": "by Event Date",
          "label_prefix": "by",
          "label_value": "Event Date",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_date,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        }
      ]
    },
    "career_site_events.page_title": {
      "value": "Sales Associate (Hard Goods - General) job in Edmonton at SportChek",
      "filterable_value": "\"Sales Associate (Hard Goods - General) job in Edmonton at SportChek\""
    },
    "bounce_rate.bounce_rate": {
      "value": 0.671006,
      "rendered": "67.10%"
    },
    "career_site_events.average_session_duration": {
      "value": 0.000165115741,
      "rendered": "0:00:14"
    },
    "career_site_events.unique_user": {
      "value": 1
    },
    "career_site_events.total_users": {
      "value": 1
    }
  },
  {
    "career_site_events.event_month": {
      "value": "2024-05",
      "links": [
        {
          "label": "by Event Week",
          "label_prefix": "by",
          "label_value": "Event Week",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_week,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        },
        {
          "label": "by Event Date",
          "label_prefix": "by",
          "label_value": "Event Date",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_date,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        }
      ]
    },
    "career_site_events.page_title": {
      "value": "Shift Leader job in Labrador City at Mark's | Mindfield Careers",
      "filterable_value": "\"Shift Leader job in Labrador City at Mark's | Mindfield Careers\""
    },
    "bounce_rate.bounce_rate": {
      "value": 0.671006,
      "rendered": "67.10%"
    },
    "career_site_events.average_session_duration": {
      "value": 0.000088678241,
      "rendered": "0:00:08",
      "filterable_value": "0.000088678241"
    },
    "career_site_events.unique_user": {
      "value": 1
    },
    "career_site_events.total_users": {
      "value": 1
    }
  },
  {
    "career_site_events.event_month": {
      "value": "2024-05",
      "links": [
        {
          "label": "by Event Week",
          "label_prefix": "by",
          "label_value": "Event Week",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_week,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        },
        {
          "label": "by Event Date",
          "label_prefix": "by",
          "label_value": "Event Date",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_date,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        }
      ]
    },
    "career_site_events.page_title": {
      "value": "Sales Associate (Clothing) job in Sudbury at SportChek"
    },
    "bounce_rate.bounce_rate": {
      "value": 0.659906,
      "rendered": "65.99%"
    },
    "career_site_events.average_session_duration": {
      "value": 0.000055564236,
      "rendered": "0:00:05",
      "filterable_value": "0.000055564236"
    },
    "career_site_events.unique_user": {
      "value": 2
    },
    "career_site_events.total_users": {
      "value": 2
    }
  },
  {
    "career_site_events.event_month": {
      "value": "2024-05",
      "links": [
        {
          "label": "by Event Week",
          "label_prefix": "by",
          "label_value": "Event Week",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_week,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        },
        {
          "label": "by Event Date",
          "label_prefix": "by",
          "label_value": "Event Date",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_date,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        }
      ]
    },
    "career_site_events.page_title": {
      "value": "Cashier Lead job in Orangeville at SportChek"
    },
    "bounce_rate.bounce_rate": {
      "value": 0.671006,
      "rendered": "67.10%"
    },
    "career_site_events.average_session_duration": {
      "value": 0.002838402778,
      "rendered": "0:04:05"
    },
    "career_site_events.unique_user": {
      "value": 1
    },
    "career_site_events.total_users": {
      "value": 1
    }
  },
  {
    "career_site_events.event_month": {
      "value": "2024-05",
      "links": [
        {
          "label": "by Event Week",
          "label_prefix": "by",
          "label_value": "Event Week",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_week,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        },
        {
          "label": "by Event Date",
          "label_prefix": "by",
          "label_value": "Event Date",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_date,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        }
      ]
    },
    "career_site_events.page_title": {
      "value": "Automotive Parts Advisor job in Sault Ste. Marie at PartSource"
    },
    "bounce_rate.bounce_rate": {
      "value": 0.671006,
      "rendered": "67.10%"
    },
    "career_site_events.average_session_duration": {
      "value": 1.38889e-7,
      "rendered": "0:00:00",
      "filterable_value": "0.000000138889"
    },
    "career_site_events.unique_user": {
      "value": 1
    },
    "career_site_events.total_users": {
      "value": 1
    }
  },
  {
    "career_site_events.event_month": {
      "value": "2024-05",
      "links": [
        {
          "label": "by Event Week",
          "label_prefix": "by",
          "label_value": "Event Week",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_week,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        },
        {
          "label": "by Event Date",
          "label_prefix": "by",
          "label_value": "Event Date",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_date,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        }
      ]
    },
    "career_site_events.page_title": {
      "value": "Sales Associate (Footwear) job in Truro at SportChek"
    },
    "bounce_rate.bounce_rate": {
      "value": 0.659906,
      "rendered": "65.99%"
    },
    "career_site_events.average_session_duration": {
      "value": 0.000088946759,
      "rendered": "0:00:08",
      "filterable_value": "0.000088946759"
    },
    "career_site_events.unique_user": {
      "value": 1
    },
    "career_site_events.total_users": {
      "value": 1
    }
  },
  {
    "career_site_events.event_month": {
      "value": "2024-05",
      "links": [
        {
          "label": "by Event Week",
          "label_prefix": "by",
          "label_value": "Event Week",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_week,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        },
        {
          "label": "by Event Date",
          "label_prefix": "by",
          "label_value": "Event Date",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_date,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        }
      ]
    },
    "career_site_events.page_title": {
      "value": "Driver job in Edmonton at PartSource | Mindfield Careers"
    },
    "bounce_rate.bounce_rate": {
      "value": 0.659906,
      "rendered": "65.99%"
    },
    "career_site_events.average_session_duration": {
      "value": 2.5463e-8,
      "rendered": "0:00:00",
      "filterable_value": "0.000000025463"
    },
    "career_site_events.unique_user": {
      "value": 1
    },
    "career_site_events.total_users": {
      "value": 1
    }
  },
  {
    "career_site_events.event_month": {
      "value": "2024-05",
      "links": [
        {
          "label": "by Event Week",
          "label_prefix": "by",
          "label_value": "Event Week",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_week,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        },
        {
          "label": "by Event Date",
          "label_prefix": "by",
          "label_value": "Event Date",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_date,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        }
      ]
    },
    "career_site_events.page_title": {
      "value": "Sales Associate (Soft Goods) job in St Catharines at SportChek"
    },
    "bounce_rate.bounce_rate": {
      "value": 0.6710716666666667,
      "rendered": "67.11%"
    },
    "career_site_events.average_session_duration": {
      "value": 0.011418105008,
      "rendered": "0:16:27"
    },
    "career_site_events.unique_user": {
      "value": 12
    },
    "career_site_events.total_users": {
      "value": 16
    }
  },
  {
    "career_site_events.event_month": {
      "value": "2024-05",
      "links": [
        {
          "label": "by Event Week",
          "label_prefix": "by",
          "label_value": "Event Week",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_week,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        },
        {
          "label": "by Event Date",
          "label_prefix": "by",
          "label_value": "Event Date",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_date,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        }
      ]
    },
    "career_site_events.page_title": {
      "value": "Retail Back of House Lead job in Duncan at Mark's",
      "filterable_value": "\"Retail Back of House Lead job in Duncan at Mark's\""
    },
    "bounce_rate.bounce_rate": {
      "value": 0.682303,
      "rendered": "68.23%"
    },
    "career_site_events.average_session_duration": {
      "value": 0.000126802662,
      "rendered": "0:00:11"
    },
    "career_site_events.unique_user": {
      "value": 1
    },
    "career_site_events.total_users": {
      "value": 1
    }
  },
  {
    "career_site_events.event_month": {
      "value": "2024-05",
      "links": [
        {
          "label": "by Event Week",
          "label_prefix": "by",
          "label_value": "Event Week",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_week,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        },
        {
          "label": "by Event Date",
          "label_prefix": "by",
          "label_value": "Event Date",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_date,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        }
      ]
    },
    "career_site_events.page_title": {
      "value": "Retail Back of House Lead job in Calgary at Mark's",
      "filterable_value": "\"Retail Back of House Lead job in Calgary at Mark's\""
    },
    "bounce_rate.bounce_rate": {
      "value": 0.6710716666666667,
      "rendered": "67.11%"
    },
    "career_site_events.average_session_duration": {
      "value": 0.001926528403,
      "rendered": "0:02:46"
    },
    "career_site_events.unique_user": {
      "value": 13
    },
    "career_site_events.total_users": {
      "value": 13
    }
  },
  {
    "career_site_events.event_month": {
      "value": "2024-05",
      "links": [
        {
          "label": "by Event Week",
          "label_prefix": "by",
          "label_value": "Event Week",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_week,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        },
        {
          "label": "by Event Date",
          "label_prefix": "by",
          "label_value": "Event Date",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_date,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        }
      ]
    },
    "career_site_events.page_title": {
      "value": "Retail Back of House Lead job in Sarnia at Mark's",
      "filterable_value": "\"Retail Back of House Lead job in Sarnia at Mark's\""
    },
    "bounce_rate.bounce_rate": {
      "value": 0.665456,
      "rendered": "66.55%"
    },
    "career_site_events.average_session_duration": {
      "value": 4.1667e-8,
      "rendered": "0:00:00",
      "filterable_value": "0.000000041667"
    },
    "career_site_events.unique_user": {
      "value": 4
    },
    "career_site_events.total_users": {
      "value": 5
    }
  },
  {
    "career_site_events.event_month": {
      "value": "2024-05",
      "links": [
        {
          "label": "by Event Week",
          "label_prefix": "by",
          "label_value": "Event Week",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_week,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        },
        {
          "label": "by Event Date",
          "label_prefix": "by",
          "label_value": "Event Date",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_date,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        }
      ]
    },
    "career_site_events.page_title": {
      "value": "Commercial Auto Parts Sales Specialist job in Mississauga at PartSource"
    },
    "bounce_rate.bounce_rate": {
      "value": 0.6710716666666667,
      "rendered": "67.11%"
    },
    "career_site_events.average_session_duration": {
      "value": 0.000245266204,
      "rendered": "0:00:21"
    },
    "career_site_events.unique_user": {
      "value": 3
    },
    "career_site_events.total_users": {
      "value": 3
    }
  },
  {
    "career_site_events.event_month": {
      "value": "2024-05",
      "links": [
        {
          "label": "by Event Week",
          "label_prefix": "by",
          "label_value": "Event Week",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_week,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        },
        {
          "label": "by Event Date",
          "label_prefix": "by",
          "label_value": "Event Date",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_date,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        }
      ]
    },
    "career_site_events.page_title": {
      "value": "Work as Assistant Manager - Presales and Business Advisory at Joveo in India",
      "filterable_value": "\"Work as Assistant Manager - Presales and Business Advisory at Joveo in India\""
    },
    "bounce_rate.bounce_rate": {
      "value": 0.5555158333333333,
      "rendered": "55.55%"
    },
    "career_site_events.average_session_duration": {
      "value": 0.000003034633,
      "rendered": "0:00:00",
      "filterable_value": "0.000003034633"
    },
    "career_site_events.unique_user": {
      "value": 19
    },
    "career_site_events.total_users": {
      "value": 19
    }
  },
  {
    "career_site_events.event_month": {
      "value": "2024-05",
      "links": [
        {
          "label": "by Event Week",
          "label_prefix": "by",
          "label_value": "Event Week",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_week,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        },
        {
          "label": "by Event Date",
          "label_prefix": "by",
          "label_value": "Event Date",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_date,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        }
      ]
    },
    "career_site_events.page_title": {
      "value": "Sales Associate (Footwear) job in St. John's at SportChek",
      "filterable_value": "\"Sales Associate (Footwear) job in St. John's at SportChek\""
    },
    "bounce_rate.bounce_rate": {
      "value": 0.665456,
      "rendered": "66.55%"
    },
    "career_site_events.average_session_duration": {
      "value": 0.000021931584,
      "rendered": "0:00:02",
      "filterable_value": "0.000021931584"
    },
    "career_site_events.unique_user": {
      "value": 7
    },
    "career_site_events.total_users": {
      "value": 7
    }
  },
  {
    "career_site_events.event_month": {
      "value": "2024-05",
      "links": [
        {
          "label": "by Event Week",
          "label_prefix": "by",
          "label_value": "Event Week",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_week,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        },
        {
          "label": "by Event Date",
          "label_prefix": "by",
          "label_value": "Event Date",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_date,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        }
      ]
    },
    "career_site_events.page_title": {
      "value": "Retail Back of House Lead job in Smiths Falls at Mark's",
      "filterable_value": "\"Retail Back of House Lead job in Smiths Falls at Mark's\""
    },
    "bounce_rate.bounce_rate": {
      "value": 0.6710716666666667,
      "rendered": "67.11%"
    },
    "career_site_events.average_session_duration": {
      "value": 0.000089630239,
      "rendered": "0:00:08",
      "filterable_value": "0.000089630239"
    },
    "career_site_events.unique_user": {
      "value": 13
    },
    "career_site_events.total_users": {
      "value": 15
    }
  },
  {
    "career_site_events.event_month": {
      "value": "2024-05",
      "links": [
        {
          "label": "by Event Week",
          "label_prefix": "by",
          "label_value": "Event Week",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_week,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        },
        {
          "label": "by Event Date",
          "label_prefix": "by",
          "label_value": "Event Date",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_date,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        }
      ]
    },
    "career_site_events.page_title": {
      "value": "Work as Technical Support Engineer at Joveo in India"
    },
    "bounce_rate.bounce_rate": {
      "value": 0.5720144285714286,
      "rendered": "57.20%"
    },
    "career_site_events.average_session_duration": {
      "value": 0.000577322573,
      "rendered": "0:00:50"
    },
    "career_site_events.unique_user": {
      "value": 23
    },
    "career_site_events.total_users": {
      "value": 41
    }
  },
  {
    "career_site_events.event_month": {
      "value": "2024-05",
      "links": [
        {
          "label": "by Event Week",
          "label_prefix": "by",
          "label_value": "Event Week",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_week,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        },
        {
          "label": "by Event Date",
          "label_prefix": "by",
          "label_value": "Event Date",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_date,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        }
      ]
    },
    "career_site_events.page_title": {
      "value": "Sales Associate (Hard Goods - General) job in Pembroke at SportChek",
      "filterable_value": "\"Sales Associate (Hard Goods - General) job in Pembroke at SportChek\""
    },
    "bounce_rate.bounce_rate": {
      "value": 0.659906,
      "rendered": "65.99%"
    },
    "career_site_events.average_session_duration": {
      "value": 9.838e-8,
      "rendered": "0:00:00",
      "filterable_value": "0.00000009838"
    },
    "career_site_events.unique_user": {
      "value": 1
    },
    "career_site_events.total_users": {
      "value": 2
    }
  },
  {
    "career_site_events.event_month": {
      "value": "2024-05",
      "links": [
        {
          "label": "by Event Week",
          "label_prefix": "by",
          "label_value": "Event Week",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_week,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        },
        {
          "label": "by Event Date",
          "label_prefix": "by",
          "label_value": "Event Date",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_date,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        }
      ]
    },
    "career_site_events.page_title": {
      "value": "Service Shop Technician (Basic - Bike) job in North York at SportChek",
      "filterable_value": "\"Service Shop Technician (Basic - Bike) job in North York at SportChek\""
    },
    "bounce_rate.bounce_rate": {
      "value": 0.665456,
      "rendered": "66.55%"
    },
    "career_site_events.average_session_duration": {
      "value": 0.000069265572,
      "rendered": "0:00:06",
      "filterable_value": "0.000069265572"
    },
    "career_site_events.unique_user": {
      "value": 6
    },
    "career_site_events.total_users": {
      "value": 9
    }
  },
  {
    "career_site_events.event_month": {
      "value": "2024-05",
      "links": [
        {
          "label": "by Event Week",
          "label_prefix": "by",
          "label_value": "Event Week",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_week,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        },
        {
          "label": "by Event Date",
          "label_prefix": "by",
          "label_value": "Event Date",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_date,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        }
      ]
    },
    "career_site_events.page_title": {
      "value": "Search jobs at Canadian Tire Careers"
    },
    "bounce_rate.bounce_rate": {
      "value": 0.6710716666666667,
      "rendered": "67.11%"
    },
    "career_site_events.average_session_duration": {
      "value": 3.611973719681,
      "rendered": "14:41:15"
    },
    "career_site_events.unique_user": {
      "value": 2300,
      "rendered": "2,300"
    },
    "career_site_events.total_users": {
      "value": 3541,
      "rendered": "3,541"
    }
  },
  {
    "career_site_events.event_month": {
      "value": "2024-05",
      "links": [
        {
          "label": "by Event Week",
          "label_prefix": "by",
          "label_value": "Event Week",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_week,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        },
        {
          "label": "by Event Date",
          "label_prefix": "by",
          "label_value": "Event Date",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_date,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        }
      ]
    },
    "career_site_events.page_title": {
      "value": "Rechercher des emplois chez Carrières Canadian Tire"
    },
    "bounce_rate.bounce_rate": {
      "value": 0.6710716666666667,
      "rendered": "67.11%"
    },
    "career_site_events.average_session_duration": {
      "value": 0.000092868668,
      "rendered": "0:00:08",
      "filterable_value": "0.000092868668"
    },
    "career_site_events.unique_user": {
      "value": 25
    },
    "career_site_events.total_users": {
      "value": 27
    }
  },
  {
    "career_site_events.event_month": {
      "value": "2024-05",
      "links": [
        {
          "label": "by Event Week",
          "label_prefix": "by",
          "label_value": "Event Week",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_week,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        },
        {
          "label": "by Event Date",
          "label_prefix": "by",
          "label_value": "Event Date",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_date,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        }
      ]
    },
    "career_site_events.page_title": {
      "value": "Sales Associate (Footwear) job in Etobicoke at SportChek | Mindfield Careers"
    },
    "bounce_rate.bounce_rate": {
      "value": 0.671006,
      "rendered": "67.10%"
    },
    "career_site_events.average_session_duration": {
      "value": 0.000003452932,
      "rendered": "0:00:00",
      "filterable_value": "0.000003452932"
    },
    "career_site_events.unique_user": {
      "value": 2
    },
    "career_site_events.total_users": {
      "value": 2
    }
  },
  {
    "career_site_events.event_month": {
      "value": "2024-05",
      "links": [
        {
          "label": "by Event Week",
          "label_prefix": "by",
          "label_value": "Event Week",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_week,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        },
        {
          "label": "by Event Date",
          "label_prefix": "by",
          "label_value": "Event Date",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_date,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        }
      ]
    },
    "career_site_events.page_title": {
      "value": "Sales Associate (Hard Goods - General) job in Calgary at SportChek",
      "filterable_value": "\"Sales Associate (Hard Goods - General) job in Calgary at SportChek\""
    },
    "bounce_rate.bounce_rate": {
      "value": 0.6710716666666667,
      "rendered": "67.11%"
    },
    "career_site_events.average_session_duration": {
      "value": 0.046006606385,
      "rendered": "1:06:15"
    },
    "career_site_events.unique_user": {
      "value": 16
    },
    "career_site_events.total_users": {
      "value": 18
    }
  },
  {
    "career_site_events.event_month": {
      "value": "2024-05",
      "links": [
        {
          "label": "by Event Week",
          "label_prefix": "by",
          "label_value": "Event Week",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_week,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        },
        {
          "label": "by Event Date",
          "label_prefix": "by",
          "label_value": "Event Date",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_date,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        }
      ]
    },
    "career_site_events.page_title": {
      "value": "Sales Associate (Hard Goods - General) job in Windsor at SportChek",
      "filterable_value": "\"Sales Associate (Hard Goods - General) job in Windsor at SportChek\""
    },
    "bounce_rate.bounce_rate": {
      "value": 0.671006,
      "rendered": "67.10%"
    },
    "career_site_events.average_session_duration": {
      "value": 9.83796e-7,
      "rendered": "0:00:00",
      "filterable_value": "0.000000983796"
    },
    "career_site_events.unique_user": {
      "value": 1
    },
    "career_site_events.total_users": {
      "value": 1
    }
  },
  {
    "career_site_events.event_month": {
      "value": "2024-05",
      "links": [
        {
          "label": "by Event Week",
          "label_prefix": "by",
          "label_value": "Event Week",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_week,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        },
        {
          "label": "by Event Date",
          "label_prefix": "by",
          "label_value": "Event Date",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_date,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        }
      ]
    },
    "career_site_events.page_title": {
      "value": "Order Fulfillment Associate job in Winnipeg at SportChek"
    },
    "bounce_rate.bounce_rate": {
      "value": 0.665456,
      "rendered": "66.55%"
    },
    "career_site_events.average_session_duration": {
      "value": 0.000073554067,
      "rendered": "0:00:06",
      "filterable_value": "0.000073554067"
    },
    "career_site_events.unique_user": {
      "value": 5
    },
    "career_site_events.total_users": {
      "value": 6
    }
  },
  {
    "career_site_events.event_month": {
      "value": "2024-05",
      "links": [
        {
          "label": "by Event Week",
          "label_prefix": "by",
          "label_value": "Event Week",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_week,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        },
        {
          "label": "by Event Date",
          "label_prefix": "by",
          "label_value": "Event Date",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_date,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        }
      ]
    },
    "career_site_events.page_title": {
      "value": "Sales Associate job in Oakville at Pro Hockey Life"
    },
    "bounce_rate.bounce_rate": {
      "value": 0.665456,
      "rendered": "66.55%"
    },
    "career_site_events.average_session_duration": {
      "value": 0.001954666832,
      "rendered": "0:02:49"
    },
    "career_site_events.unique_user": {
      "value": 7
    },
    "career_site_events.total_users": {
      "value": 7
    }
  },
  {
    "career_site_events.event_month": {
      "value": "2024-05",
      "links": [
        {
          "label": "by Event Week",
          "label_prefix": "by",
          "label_value": "Event Week",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_week,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        },
        {
          "label": "by Event Date",
          "label_prefix": "by",
          "label_value": "Event Date",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_date,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        }
      ]
    },
    "career_site_events.page_title": {
      "value": "Sales Associate (Clothing) job in Moncton at SportChek"
    },
    "bounce_rate.bounce_rate": {
      "value": 0.659906,
      "rendered": "65.99%"
    },
    "career_site_events.average_session_duration": {
      "value": 0.000146041667,
      "rendered": "0:00:13"
    },
    "career_site_events.unique_user": {
      "value": 2
    },
    "career_site_events.total_users": {
      "value": 2
    }
  },
  {
    "career_site_events.event_month": {
      "value": "2024-05",
      "links": [
        {
          "label": "by Event Week",
          "label_prefix": "by",
          "label_value": "Event Week",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_week,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        },
        {
          "label": "by Event Date",
          "label_prefix": "by",
          "label_value": "Event Date",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_date,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        }
      ]
    },
    "career_site_events.page_title": {
      "value": "Sales Associate job in Steinbach at Mark's",
      "filterable_value": "\"Sales Associate job in Steinbach at Mark's\""
    },
    "bounce_rate.bounce_rate": {
      "value": 0.682303,
      "rendered": "68.23%"
    },
    "career_site_events.average_session_duration": {
      "value": 0.000104427083,
      "rendered": "0:00:09"
    },
    "career_site_events.unique_user": {
      "value": 1
    },
    "career_site_events.total_users": {
      "value": 1
    }
  },
  {
    "career_site_events.event_month": {
      "value": "2024-05",
      "links": [
        {
          "label": "by Event Week",
          "label_prefix": "by",
          "label_value": "Event Week",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_week,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        },
        {
          "label": "by Event Date",
          "label_prefix": "by",
          "label_value": "Event Date",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_date,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        }
      ]
    },
    "career_site_events.page_title": {
      "value": "Retail Customer Advisor Lead (Footwear) job in London at SportChek"
    },
    "bounce_rate.bounce_rate": {
      "value": 0.6710716666666667,
      "rendered": "67.11%"
    },
    "career_site_events.average_session_duration": {
      "value": 0.001756297515,
      "rendered": "0:02:32"
    },
    "career_site_events.unique_user": {
      "value": 10
    },
    "career_site_events.total_users": {
      "value": 11
    }
  },
  {
    "career_site_events.event_month": {
      "value": "2024-05",
      "links": [
        {
          "label": "by Event Week",
          "label_prefix": "by",
          "label_value": "Event Week",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_week,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        },
        {
          "label": "by Event Date",
          "label_prefix": "by",
          "label_value": "Event Date",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_date,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        }
      ]
    },
    "career_site_events.page_title": {
      "value": "Sales Associate job in St Catharines at Mark's",
      "filterable_value": "\"Sales Associate job in St Catharines at Mark's\""
    },
    "bounce_rate.bounce_rate": {
      "value": 0.665456,
      "rendered": "66.55%"
    },
    "career_site_events.average_session_duration": {
      "value": 0.000062274074,
      "rendered": "0:00:05",
      "filterable_value": "0.000062274074"
    },
    "career_site_events.unique_user": {
      "value": 7
    },
    "career_site_events.total_users": {
      "value": 14
    }
  },
  {
    "career_site_events.event_month": {
      "value": "2024-05",
      "links": [
        {
          "label": "by Event Week",
          "label_prefix": "by",
          "label_value": "Event Week",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_week,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        },
        {
          "label": "by Event Date",
          "label_prefix": "by",
          "label_value": "Event Date",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_date,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        }
      ]
    },
    "career_site_events.page_title": {
      "value": "Sales Associate job in Nanaimo at SportChek"
    },
    "bounce_rate.bounce_rate": {
      "value": 0.659906,
      "rendered": "65.99%"
    },
    "career_site_events.average_session_duration": {
      "value": 0.00031369213,
      "rendered": "0:00:27"
    },
    "career_site_events.unique_user": {
      "value": 1
    },
    "career_site_events.total_users": {
      "value": 1
    }
  },
  {
    "career_site_events.event_month": {
      "value": "2024-05",
      "links": [
        {
          "label": "by Event Week",
          "label_prefix": "by",
          "label_value": "Event Week",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_week,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        },
        {
          "label": "by Event Date",
          "label_prefix": "by",
          "label_value": "Event Date",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_date,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        }
      ]
    },
    "career_site_events.page_title": {
      "value": "Sales Associate job in Selkirk at SportChek"
    },
    "bounce_rate.bounce_rate": {
      "value": 0.659906,
      "rendered": "65.99%"
    },
    "career_site_events.average_session_duration": {
      "value": 3.4722e-8,
      "rendered": "0:00:00",
      "filterable_value": "0.000000034722"
    },
    "career_site_events.unique_user": {
      "value": 1
    },
    "career_site_events.total_users": {
      "value": 1
    }
  },
  {
    "career_site_events.event_month": {
      "value": "2024-05",
      "links": [
        {
          "label": "by Event Week",
          "label_prefix": "by",
          "label_value": "Event Week",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_week,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        },
        {
          "label": "by Event Date",
          "label_prefix": "by",
          "label_value": "Event Date",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_date,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        }
      ]
    },
    "career_site_events.page_title": {
      "value": "gtm-msr",
      "filterable_value": "\"gtm-msr\""
    },
    "bounce_rate.bounce_rate": {
      "value": 0.5350938000000001,
      "rendered": "53.51%"
    },
    "career_site_events.average_session_duration": {
      "value": 0,
      "rendered": "0:00:00"
    },
    "career_site_events.unique_user": {
      "value": 13
    },
    "career_site_events.total_users": {
      "value": 13
    }
  },
  {
    "career_site_events.event_month": {
      "value": "2024-05",
      "links": [
        {
          "label": "by Event Week",
          "label_prefix": "by",
          "label_value": "Event Week",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_week,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        },
        {
          "label": "by Event Date",
          "label_prefix": "by",
          "label_value": "Event Date",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_date,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        }
      ]
    },
    "career_site_events.page_title": {
      "value": "Service Shop Technician (Basic - Bike) job in Kelowna at SportChek | Mindfield Careers",
      "filterable_value": "\"Service Shop Technician (Basic - Bike) job in Kelowna at SportChek | Mindfield Careers\""
    },
    "bounce_rate.bounce_rate": {
      "value": 0.659906,
      "rendered": "65.99%"
    },
    "career_site_events.average_session_duration": {
      "value": 2.0255e-8,
      "rendered": "0:00:00",
      "filterable_value": "0.000000020255"
    },
    "career_site_events.unique_user": {
      "value": 1
    },
    "career_site_events.total_users": {
      "value": 1
    }
  },
  {
    "career_site_events.event_month": {
      "value": "2024-05",
      "links": [
        {
          "label": "by Event Week",
          "label_prefix": "by",
          "label_value": "Event Week",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_week,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        },
        {
          "label": "by Event Date",
          "label_prefix": "by",
          "label_value": "Event Date",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_date,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        }
      ]
    },
    "career_site_events.page_title": {
      "value": "Atmosphere Careers"
    },
    "bounce_rate.bounce_rate": {
      "value": 0.6710716666666667,
      "rendered": "67.11%"
    },
    "career_site_events.average_session_duration": {
      "value": 0.000036758814,
      "rendered": "0:00:03",
      "filterable_value": "0.000036758814"
    },
    "career_site_events.unique_user": {
      "value": 17
    },
    "career_site_events.total_users": {
      "value": 21
    }
  },
  {
    "career_site_events.event_month": {
      "value": "2024-05",
      "links": [
        {
          "label": "by Event Week",
          "label_prefix": "by",
          "label_value": "Event Week",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_week,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        },
        {
          "label": "by Event Date",
          "label_prefix": "by",
          "label_value": "Event Date",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_date,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        }
      ]
    },
    "career_site_events.page_title": {
      "value": "Automotive Parts Advisor job in Chatham at PartSource"
    },
    "bounce_rate.bounce_rate": {
      "value": 0.671006,
      "rendered": "67.10%"
    },
    "career_site_events.average_session_duration": {
      "value": 5.787e-8,
      "rendered": "0:00:00",
      "filterable_value": "0.00000005787"
    },
    "career_site_events.unique_user": {
      "value": 1
    },
    "career_site_events.total_users": {
      "value": 1
    }
  },
  {
    "career_site_events.event_month": {
      "value": "2024-05",
      "links": [
        {
          "label": "by Event Week",
          "label_prefix": "by",
          "label_value": "Event Week",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_week,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        },
        {
          "label": "by Event Date",
          "label_prefix": "by",
          "label_value": "Event Date",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_date,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        }
      ]
    },
    "career_site_events.page_title": {
      "value": "Retail Back of House Associate job in Winnipeg at Mark's",
      "filterable_value": "\"Retail Back of House Associate job in Winnipeg at Mark's\""
    },
    "bounce_rate.bounce_rate": {
      "value": 0.671006,
      "rendered": "67.10%"
    },
    "career_site_events.average_session_duration": {
      "value": 3.64583e-7,
      "rendered": "0:00:00",
      "filterable_value": "0.000000364583"
    },
    "career_site_events.unique_user": {
      "value": 1
    },
    "career_site_events.total_users": {
      "value": 2
    }
  },
  {
    "career_site_events.event_month": {
      "value": "2024-05",
      "links": [
        {
          "label": "by Event Week",
          "label_prefix": "by",
          "label_value": "Event Week",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_week,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        },
        {
          "label": "by Event Date",
          "label_prefix": "by",
          "label_value": "Event Date",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_date,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        }
      ]
    },
    "career_site_events.page_title": {
      "value": "Automotive Parts Advisor job in Windsor at PartSource"
    },
    "bounce_rate.bounce_rate": {
      "value": 0.659906,
      "rendered": "65.99%"
    },
    "career_site_events.average_session_duration": {
      "value": 1.04167e-7,
      "rendered": "0:00:00",
      "filterable_value": "0.000000104167"
    },
    "career_site_events.unique_user": {
      "value": 1
    },
    "career_site_events.total_users": {
      "value": 1
    }
  },
  {
    "career_site_events.event_month": {
      "value": "2024-05",
      "links": [
        {
          "label": "by Event Week",
          "label_prefix": "by",
          "label_value": "Event Week",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_week,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        },
        {
          "label": "by Event Date",
          "label_prefix": "by",
          "label_value": "Event Date",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_date,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        }
      ]
    },
    "career_site_events.page_title": {
      "value": "Sales Associate job in Lloydminster at Mark's",
      "filterable_value": "\"Sales Associate job in Lloydminster at Mark's\""
    },
    "bounce_rate.bounce_rate": {
      "value": 0.659906,
      "rendered": "65.99%"
    },
    "career_site_events.average_session_duration": {
      "value": 2.3148e-8,
      "rendered": "0:00:00",
      "filterable_value": "0.000000023148"
    },
    "career_site_events.unique_user": {
      "value": 1
    },
    "career_site_events.total_users": {
      "value": 3
    }
  },
  {
    "career_site_events.event_month": {
      "value": "2024-05",
      "links": [
        {
          "label": "by Event Week",
          "label_prefix": "by",
          "label_value": "Event Week",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_week,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        },
        {
          "label": "by Event Date",
          "label_prefix": "by",
          "label_value": "Event Date",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_date,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        }
      ]
    },
    "career_site_events.page_title": {
      "value": "Cashier job in Kelowna at SportChek"
    },
    "bounce_rate.bounce_rate": {
      "value": 0.659906,
      "rendered": "65.99%"
    },
    "career_site_events.average_session_duration": {
      "value": 0.000029681713,
      "rendered": "0:00:03",
      "filterable_value": "0.000029681713"
    },
    "career_site_events.unique_user": {
      "value": 1
    },
    "career_site_events.total_users": {
      "value": 1
    }
  },
  {
    "career_site_events.event_month": {
      "value": "2024-05",
      "links": [
        {
          "label": "by Event Week",
          "label_prefix": "by",
          "label_value": "Event Week",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_week,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        },
        {
          "label": "by Event Date",
          "label_prefix": "by",
          "label_value": "Event Date",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_date,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        }
      ]
    },
    "career_site_events.page_title": {
      "value": "Sales Associate (Soft Goods) job in Vancouver at SportChek"
    },
    "bounce_rate.bounce_rate": {
      "value": 0.6710716666666667,
      "rendered": "67.11%"
    },
    "career_site_events.average_session_duration": {
      "value": 0.000015562678,
      "rendered": "0:00:01",
      "filterable_value": "0.000015562678"
    },
    "career_site_events.unique_user": {
      "value": 9
    },
    "career_site_events.total_users": {
      "value": 10
    }
  },
  {
    "career_site_events.event_month": {
      "value": "2024-05",
      "links": [
        {
          "label": "by Event Week",
          "label_prefix": "by",
          "label_value": "Event Week",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_week,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        },
        {
          "label": "by Event Date",
          "label_prefix": "by",
          "label_value": "Event Date",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_date,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        }
      ]
    },
    "career_site_events.page_title": {
      "value": "Sales Associate job in Canmore at Mark's",
      "filterable_value": "\"Sales Associate job in Canmore at Mark's\""
    },
    "bounce_rate.bounce_rate": {
      "value": 0.671006,
      "rendered": "67.10%"
    },
    "career_site_events.average_session_duration": {
      "value": 0.014687436343,
      "rendered": "0:21:09"
    },
    "career_site_events.unique_user": {
      "value": 2
    },
    "career_site_events.total_users": {
      "value": 2
    }
  },
  {
    "career_site_events.event_month": {
      "value": "2024-05",
      "links": [
        {
          "label": "by Event Week",
          "label_prefix": "by",
          "label_value": "Event Week",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_week,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        },
        {
          "label": "by Event Date",
          "label_prefix": "by",
          "label_value": "Event Date",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_date,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        }
      ]
    },
    "career_site_events.page_title": {
      "value": "Sales Associate job in Scarborough at Mark's | Mindfield Careers",
      "filterable_value": "\"Sales Associate job in Scarborough at Mark's | Mindfield Careers\""
    },
    "bounce_rate.bounce_rate": {
      "value": 0.659906,
      "rendered": "65.99%"
    },
    "career_site_events.average_session_duration": {
      "value": 0.001965358796,
      "rendered": "0:02:50"
    },
    "career_site_events.unique_user": {
      "value": 4
    },
    "career_site_events.total_users": {
      "value": 6
    }
  },
  {
    "career_site_events.event_month": {
      "value": "2024-05",
      "links": [
        {
          "label": "by Event Week",
          "label_prefix": "by",
          "label_value": "Event Week",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_week,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        },
        {
          "label": "by Event Date",
          "label_prefix": "by",
          "label_value": "Event Date",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_date,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        }
      ]
    },
    "career_site_events.page_title": {
      "value": "Automotive Parts Advisor job in Oshawa at PartSource"
    },
    "bounce_rate.bounce_rate": {
      "value": 0.6710716666666667,
      "rendered": "67.11%"
    },
    "career_site_events.average_session_duration": {
      "value": 0.007036132813,
      "rendered": "0:10:08"
    },
    "career_site_events.unique_user": {
      "value": 5
    },
    "career_site_events.total_users": {
      "value": 6
    }
  },
  {
    "career_site_events.event_month": {
      "value": "2024-05",
      "links": [
        {
          "label": "by Event Week",
          "label_prefix": "by",
          "label_value": "Event Week",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_week,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        },
        {
          "label": "by Event Date",
          "label_prefix": "by",
          "label_value": "Event Date",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_date,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        }
      ]
    },
    "career_site_events.page_title": {
      "value": "Shift Leader job in Listowel at Mark's",
      "filterable_value": "\"Shift Leader job in Listowel at Mark's\""
    },
    "bounce_rate.bounce_rate": {
      "value": 0.659906,
      "rendered": "65.99%"
    },
    "career_site_events.average_session_duration": {
      "value": 2.8935e-8,
      "rendered": "0:00:00",
      "filterable_value": "0.000000028935"
    },
    "career_site_events.unique_user": {
      "value": 1
    },
    "career_site_events.total_users": {
      "value": 2
    }
  },
  {
    "career_site_events.event_month": {
      "value": "2024-05",
      "links": [
        {
          "label": "by Event Week",
          "label_prefix": "by",
          "label_value": "Event Week",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_week,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        },
        {
          "label": "by Event Date",
          "label_prefix": "by",
          "label_value": "Event Date",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_date,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        }
      ]
    },
    "career_site_events.page_title": {
      "value": "Sales Associate job in Selkirk at Mark's",
      "filterable_value": "\"Sales Associate job in Selkirk at Mark's\""
    },
    "bounce_rate.bounce_rate": {
      "value": 0.659906,
      "rendered": "65.99%"
    },
    "career_site_events.average_session_duration": {
      "value": 2.3148e-8,
      "rendered": "0:00:00",
      "filterable_value": "0.000000023148"
    },
    "career_site_events.unique_user": {
      "value": 1
    },
    "career_site_events.total_users": {
      "value": 1
    }
  },
  {
    "career_site_events.event_month": {
      "value": "2024-05",
      "links": [
        {
          "label": "by Event Week",
          "label_prefix": "by",
          "label_value": "Event Week",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_week,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        },
        {
          "label": "by Event Date",
          "label_prefix": "by",
          "label_value": "Event Date",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_date,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        }
      ]
    },
    "career_site_events.page_title": {
      "value": "Retail Back of House Lead job in Barrie at Mark's | Mindfield Careers",
      "filterable_value": "\"Retail Back of House Lead job in Barrie at Mark's | Mindfield Careers\""
    },
    "bounce_rate.bounce_rate": {
      "value": 0.659906,
      "rendered": "65.99%"
    },
    "career_site_events.average_session_duration": {
      "value": 0.000040477431,
      "rendered": "0:00:03",
      "filterable_value": "0.000040477431"
    },
    "career_site_events.unique_user": {
      "value": 1
    },
    "career_site_events.total_users": {
      "value": 1
    }
  },
  {
    "career_site_events.event_month": {
      "value": "2024-05",
      "links": [
        {
          "label": "by Event Week",
          "label_prefix": "by",
          "label_value": "Event Week",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_week,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        },
        {
          "label": "by Event Date",
          "label_prefix": "by",
          "label_value": "Event Date",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_date,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        }
      ]
    },
    "career_site_events.page_title": {
      "value": "Explorez les opportunités d'emploi avec Mindfield",
      "filterable_value": "\"Explorez les opportunités d'emploi avec Mindfield\""
    },
    "bounce_rate.bounce_rate": {
      "value": 0.671006,
      "rendered": "67.10%"
    },
    "career_site_events.average_session_duration": {
      "value": 7.3302e-8,
      "rendered": "0:00:00",
      "filterable_value": "0.000000073302"
    },
    "career_site_events.unique_user": {
      "value": 1
    },
    "career_site_events.total_users": {
      "value": 1
    }
  },
  {
    "career_site_events.event_month": {
      "value": "2024-05",
      "links": [
        {
          "label": "by Event Week",
          "label_prefix": "by",
          "label_value": "Event Week",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_week,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        },
        {
          "label": "by Event Date",
          "label_prefix": "by",
          "label_value": "Event Date",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_date,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        }
      ]
    },
    "career_site_events.page_title": {
      "value": "Sales Associate job in Merritt at Mark's",
      "filterable_value": "\"Sales Associate job in Merritt at Mark's\""
    },
    "bounce_rate.bounce_rate": {
      "value": 0.659906,
      "rendered": "65.99%"
    },
    "career_site_events.average_session_duration": {
      "value": 1.85185e-7,
      "rendered": "0:00:00",
      "filterable_value": "0.000000185185"
    },
    "career_site_events.unique_user": {
      "value": 1
    },
    "career_site_events.total_users": {
      "value": 1
    }
  },
  {
    "career_site_events.event_month": {
      "value": "2024-05",
      "links": [
        {
          "label": "by Event Week",
          "label_prefix": "by",
          "label_value": "Event Week",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_week,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        },
        {
          "label": "by Event Date",
          "label_prefix": "by",
          "label_value": "Event Date",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_date,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        }
      ]
    },
    "career_site_events.page_title": {
      "value": "Sales Associate (Clothing) job in Red Deer at SportChek"
    },
    "bounce_rate.bounce_rate": {
      "value": 0.665456,
      "rendered": "66.55%"
    },
    "career_site_events.average_session_duration": {
      "value": 0.002174333965,
      "rendered": "0:03:08"
    },
    "career_site_events.unique_user": {
      "value": 5
    },
    "career_site_events.total_users": {
      "value": 8
    }
  },
  {
    "career_site_events.event_month": {
      "value": "2024-05",
      "links": [
        {
          "label": "by Event Week",
          "label_prefix": "by",
          "label_value": "Event Week",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_week,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        },
        {
          "label": "by Event Date",
          "label_prefix": "by",
          "label_value": "Event Date",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_date,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        }
      ]
    },
    "career_site_events.page_title": {
      "value": "Sales Associate (Footwear) job in Edmonton at SportChek"
    },
    "bounce_rate.bounce_rate": {
      "value": 0.6766545,
      "rendered": "67.67%"
    },
    "career_site_events.average_session_duration": {
      "value": 0.000215717593,
      "rendered": "0:00:19"
    },
    "career_site_events.unique_user": {
      "value": 3
    },
    "career_site_events.total_users": {
      "value": 3
    }
  },
  {
    "career_site_events.event_month": {
      "value": "2024-05",
      "links": [
        {
          "label": "by Event Week",
          "label_prefix": "by",
          "label_value": "Event Week",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_week,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        },
        {
          "label": "by Event Date",
          "label_prefix": "by",
          "label_value": "Event Date",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_date,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        }
      ]
    },
    "career_site_events.page_title": {
      "value": "Sales Associate (Footwear) job in Etobicoke at SportChek"
    },
    "bounce_rate.bounce_rate": {
      "value": 0.6710716666666667,
      "rendered": "67.11%"
    },
    "career_site_events.average_session_duration": {
      "value": 0.001553241938,
      "rendered": "0:02:14"
    },
    "career_site_events.unique_user": {
      "value": 23
    },
    "career_site_events.total_users": {
      "value": 24
    }
  },
  {
    "career_site_events.event_month": {
      "value": "2024-05",
      "links": [
        {
          "label": "by Event Week",
          "label_prefix": "by",
          "label_value": "Event Week",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_week,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        },
        {
          "label": "by Event Date",
          "label_prefix": "by",
          "label_value": "Event Date",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_date,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        }
      ]
    },
    "career_site_events.page_title": {
      "value": "Cashier job in London at Pro Hockey Life"
    },
    "bounce_rate.bounce_rate": {
      "value": 0.659906,
      "rendered": "65.99%"
    },
    "career_site_events.average_session_duration": {
      "value": 0.00424849537,
      "rendered": "0:06:07"
    },
    "career_site_events.unique_user": {
      "value": 1
    },
    "career_site_events.total_users": {
      "value": 1
    }
  },
  {
    "career_site_events.event_month": {
      "value": "2024-05",
      "links": [
        {
          "label": "by Event Week",
          "label_prefix": "by",
          "label_value": "Event Week",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_week,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        },
        {
          "label": "by Event Date",
          "label_prefix": "by",
          "label_value": "Event Date",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_date,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        }
      ]
    },
    "career_site_events.page_title": {
      "value": "Sales Associate job in Kamloops at Mark's",
      "filterable_value": "\"Sales Associate job in Kamloops at Mark's\""
    },
    "bounce_rate.bounce_rate": {
      "value": 0.665456,
      "rendered": "66.55%"
    },
    "career_site_events.average_session_duration": {
      "value": 0.000150850694,
      "rendered": "0:00:13"
    },
    "career_site_events.unique_user": {
      "value": 2
    },
    "career_site_events.total_users": {
      "value": 2
    }
  },
  {
    "career_site_events.event_month": {
      "value": "2024-05",
      "links": [
        {
          "label": "by Event Week",
          "label_prefix": "by",
          "label_value": "Event Week",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_week,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        },
        {
          "label": "by Event Date",
          "label_prefix": "by",
          "label_value": "Event Date",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_date,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        }
      ]
    },
    "career_site_events.page_title": {
      "value": "Cashier job in Barrie at Pro Hockey Life"
    },
    "bounce_rate.bounce_rate": {
      "value": 0.659906,
      "rendered": "65.99%"
    },
    "career_site_events.average_session_duration": {
      "value": 0.001627655607,
      "rendered": "0:02:21"
    },
    "career_site_events.unique_user": {
      "value": 3
    },
    "career_site_events.total_users": {
      "value": 4
    }
  },
  {
    "career_site_events.event_month": {
      "value": "2024-05",
      "links": [
        {
          "label": "by Event Week",
          "label_prefix": "by",
          "label_value": "Event Week",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_week,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        },
        {
          "label": "by Event Date",
          "label_prefix": "by",
          "label_value": "Event Date",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_date,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        }
      ]
    },
    "career_site_events.page_title": {
      "value": "Visual Merchandiser job in Coquitlam at SportChek"
    },
    "bounce_rate.bounce_rate": {
      "value": 0.659906,
      "rendered": "65.99%"
    },
    "career_site_events.average_session_duration": {
      "value": 0.00001390625,
      "rendered": "0:00:01",
      "filterable_value": "0.00001390625"
    },
    "career_site_events.unique_user": {
      "value": 1
    },
    "career_site_events.total_users": {
      "value": 1
    }
  },
  {
    "career_site_events.event_month": {
      "value": "2024-05",
      "links": [
        {
          "label": "by Event Week",
          "label_prefix": "by",
          "label_value": "Event Week",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_week,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        },
        {
          "label": "by Event Date",
          "label_prefix": "by",
          "label_value": "Event Date",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_date,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        }
      ]
    },
    "career_site_events.page_title": {
      "value": "Sales Associate job in Simcoe at Mark's",
      "filterable_value": "\"Sales Associate job in Simcoe at Mark's\""
    },
    "bounce_rate.bounce_rate": {
      "value": 0.671006,
      "rendered": "67.10%"
    },
    "career_site_events.average_session_duration": {
      "value": 0.000001909722,
      "rendered": "0:00:00",
      "filterable_value": "0.000001909722"
    },
    "career_site_events.unique_user": {
      "value": 1
    },
    "career_site_events.total_users": {
      "value": 1
    }
  },
  {
    "career_site_events.event_month": {
      "value": "2024-05",
      "links": [
        {
          "label": "by Event Week",
          "label_prefix": "by",
          "label_value": "Event Week",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_week,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        },
        {
          "label": "by Event Date",
          "label_prefix": "by",
          "label_value": "Event Date",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_date,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        }
      ]
    },
    "career_site_events.page_title": {
      "value": "Cashier job in Edmonton at Pro Hockey Life | Mindfield Careers"
    },
    "bounce_rate.bounce_rate": {
      "value": 0.659906,
      "rendered": "65.99%"
    },
    "career_site_events.average_session_duration": {
      "value": 0.000044803241,
      "rendered": "0:00:04",
      "filterable_value": "0.000044803241"
    },
    "career_site_events.unique_user": {
      "value": 1
    },
    "career_site_events.total_users": {
      "value": 1
    }
  },
  {
    "career_site_events.event_month": {
      "value": "2024-05",
      "links": [
        {
          "label": "by Event Week",
          "label_prefix": "by",
          "label_value": "Event Week",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_week,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        },
        {
          "label": "by Event Date",
          "label_prefix": "by",
          "label_value": "Event Date",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_date,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        }
      ]
    },
    "career_site_events.page_title": {
      "value": "Shift Leader job in London at Mark's",
      "filterable_value": "\"Shift Leader job in London at Mark's\""
    },
    "bounce_rate.bounce_rate": {
      "value": 0.6710716666666667,
      "rendered": "67.11%"
    },
    "career_site_events.average_session_duration": {
      "value": 0.00006526765,
      "rendered": "0:00:06",
      "filterable_value": "0.00006526765"
    },
    "career_site_events.unique_user": {
      "value": 4
    },
    "career_site_events.total_users": {
      "value": 5
    }
  },
  {
    "career_site_events.event_month": {
      "value": "2024-05",
      "links": [
        {
          "label": "by Event Week",
          "label_prefix": "by",
          "label_value": "Event Week",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_week,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        },
        {
          "label": "by Event Date",
          "label_prefix": "by",
          "label_value": "Event Date",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_date,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        }
      ]
    },
    "career_site_events.page_title": {
      "value": "Retail Order Fulfillment Lead job in Langley at Atmosphere"
    },
    "bounce_rate.bounce_rate": {
      "value": 0.665456,
      "rendered": "66.55%"
    },
    "career_site_events.average_session_duration": {
      "value": 0.000021967593,
      "rendered": "0:00:02",
      "filterable_value": "0.000021967593"
    },
    "career_site_events.unique_user": {
      "value": 3
    },
    "career_site_events.total_users": {
      "value": 3
    }
  },
  {
    "career_site_events.event_month": {
      "value": "2024-05",
      "links": [
        {
          "label": "by Event Week",
          "label_prefix": "by",
          "label_value": "Event Week",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_week,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        },
        {
          "label": "by Event Date",
          "label_prefix": "by",
          "label_value": "Event Date",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_date,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        }
      ]
    },
    "career_site_events.page_title": {
      "value": "Sales Associate job in Nepean at Mark's",
      "filterable_value": "\"Sales Associate job in Nepean at Mark's\""
    },
    "bounce_rate.bounce_rate": {
      "value": 0.671006,
      "rendered": "67.10%"
    },
    "career_site_events.average_session_duration": {
      "value": 0.00039953125,
      "rendered": "0:00:35"
    },
    "career_site_events.unique_user": {
      "value": 2
    },
    "career_site_events.total_users": {
      "value": 2
    }
  },
  {
    "career_site_events.event_month": {
      "value": "2024-05",
      "links": [
        {
          "label": "by Event Week",
          "label_prefix": "by",
          "label_value": "Event Week",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_week,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        },
        {
          "label": "by Event Date",
          "label_prefix": "by",
          "label_value": "Event Date",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_date,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        }
      ]
    },
    "career_site_events.page_title": {
      "value": "Automotive Parts Advisor job in Brampton at PartSource | Mindfield Careers"
    },
    "bounce_rate.bounce_rate": {
      "value": 0.671006,
      "rendered": "67.10%"
    },
    "career_site_events.average_session_duration": {
      "value": 0.000286828704,
      "rendered": "0:00:25"
    },
    "career_site_events.unique_user": {
      "value": 1
    },
    "career_site_events.total_users": {
      "value": 1
    }
  },
  {
    "career_site_events.event_month": {
      "value": "2024-05",
      "links": [
        {
          "label": "by Event Week",
          "label_prefix": "by",
          "label_value": "Event Week",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_week,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        },
        {
          "label": "by Event Date",
          "label_prefix": "by",
          "label_value": "Event Date",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_date,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        }
      ]
    },
    "career_site_events.page_title": {
      "value": "Cashier job in Timmins at SportChek"
    },
    "bounce_rate.bounce_rate": {
      "value": 0.6710716666666667,
      "rendered": "67.11%"
    },
    "career_site_events.average_session_duration": {
      "value": 7.5955e-8,
      "rendered": "0:00:00",
      "filterable_value": "0.000000075955"
    },
    "career_site_events.unique_user": {
      "value": 11
    },
    "career_site_events.total_users": {
      "value": 12
    }
  },
  {
    "career_site_events.event_month": {
      "value": "2024-05",
      "links": [
        {
          "label": "by Event Week",
          "label_prefix": "by",
          "label_value": "Event Week",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_week,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        },
        {
          "label": "by Event Date",
          "label_prefix": "by",
          "label_value": "Event Date",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_date,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        }
      ]
    },
    "career_site_events.page_title": {
      "value": "Sales Associate job in Spruce Grove at Mark's | Mindfield Careers",
      "filterable_value": "\"Sales Associate job in Spruce Grove at Mark's | Mindfield Careers\""
    },
    "bounce_rate.bounce_rate": {
      "value": 0.659906,
      "rendered": "65.99%"
    },
    "career_site_events.average_session_duration": {
      "value": 0.000565183738,
      "rendered": "0:00:49"
    },
    "career_site_events.unique_user": {
      "value": 1
    },
    "career_site_events.total_users": {
      "value": 1
    }
  },
  {
    "career_site_events.event_month": {
      "value": "2024-05",
      "links": [
        {
          "label": "by Event Week",
          "label_prefix": "by",
          "label_value": "Event Week",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_week,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        },
        {
          "label": "by Event Date",
          "label_prefix": "by",
          "label_value": "Event Date",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_date,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        }
      ]
    },
    "career_site_events.page_title": {
      "value": "Sales Associate job in Woodbridge at SportChek"
    },
    "bounce_rate.bounce_rate": {
      "value": 0.6710716666666667,
      "rendered": "67.11%"
    },
    "career_site_events.average_session_duration": {
      "value": 0.004804643374,
      "rendered": "0:06:55"
    },
    "career_site_events.unique_user": {
      "value": 10
    },
    "career_site_events.total_users": {
      "value": 13
    }
  },
  {
    "career_site_events.event_month": {
      "value": "2024-05",
      "links": [
        {
          "label": "by Event Week",
          "label_prefix": "by",
          "label_value": "Event Week",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_week,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        },
        {
          "label": "by Event Date",
          "label_prefix": "by",
          "label_value": "Event Date",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_date,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        }
      ]
    },
    "career_site_events.page_title": {
      "value": "Visual Merchandiser job in Winnipeg at SportChek"
    },
    "bounce_rate.bounce_rate": {
      "value": 0.665456,
      "rendered": "66.55%"
    },
    "career_site_events.average_session_duration": {
      "value": 0.000975420525,
      "rendered": "0:01:24"
    },
    "career_site_events.unique_user": {
      "value": 8
    },
    "career_site_events.total_users": {
      "value": 8
    }
  },
  {
    "career_site_events.event_month": {
      "value": "2024-05",
      "links": [
        {
          "label": "by Event Week",
          "label_prefix": "by",
          "label_value": "Event Week",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_week,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        },
        {
          "label": "by Event Date",
          "label_prefix": "by",
          "label_value": "Event Date",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_date,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        }
      ]
    },
    "career_site_events.page_title": {
      "value": "Sales Associate (General) job in Barrie at Pro Hockey Life"
    },
    "bounce_rate.bounce_rate": {
      "value": 0.665456,
      "rendered": "66.55%"
    },
    "career_site_events.average_session_duration": {
      "value": 0.000051778067,
      "rendered": "0:00:04",
      "filterable_value": "0.000051778067"
    },
    "career_site_events.unique_user": {
      "value": 6
    },
    "career_site_events.total_users": {
      "value": 7
    }
  },
  {
    "career_site_events.event_month": {
      "value": "2024-05",
      "links": [
        {
          "label": "by Event Week",
          "label_prefix": "by",
          "label_value": "Event Week",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_week,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        },
        {
          "label": "by Event Date",
          "label_prefix": "by",
          "label_value": "Event Date",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_date,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        }
      ]
    },
    "career_site_events.page_title": {
      "value": "Sales Associate (Soft Goods) job in Ottawa at SportChek"
    },
    "bounce_rate.bounce_rate": {
      "value": 0.659906,
      "rendered": "65.99%"
    },
    "career_site_events.average_session_duration": {
      "value": 4.6296e-8,
      "rendered": "0:00:00",
      "filterable_value": "0.000000046296"
    },
    "career_site_events.unique_user": {
      "value": 1
    },
    "career_site_events.total_users": {
      "value": 1
    }
  },
  {
    "career_site_events.event_month": {
      "value": "2024-05",
      "links": [
        {
          "label": "by Event Week",
          "label_prefix": "by",
          "label_value": "Event Week",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_week,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        },
        {
          "label": "by Event Date",
          "label_prefix": "by",
          "label_value": "Event Date",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_date,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        }
      ]
    },
    "career_site_events.page_title": {
      "value": "Driver job in Calgary at PartSource"
    },
    "bounce_rate.bounce_rate": {
      "value": 0.6766545,
      "rendered": "67.67%"
    },
    "career_site_events.average_session_duration": {
      "value": 0.007126288931,
      "rendered": "0:10:16"
    },
    "career_site_events.unique_user": {
      "value": 4
    },
    "career_site_events.total_users": {
      "value": 6
    }
  },
  {
    "career_site_events.event_month": {
      "value": "2024-05",
      "links": [
        {
          "label": "by Event Week",
          "label_prefix": "by",
          "label_value": "Event Week",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_week,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        },
        {
          "label": "by Event Date",
          "label_prefix": "by",
          "label_value": "Event Date",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_date,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        }
      ]
    },
    "career_site_events.page_title": {
      "value": "Pro Hockey Life Careers"
    },
    "bounce_rate.bounce_rate": {
      "value": 0.665456,
      "rendered": "66.55%"
    },
    "career_site_events.average_session_duration": {
      "value": 0.000273124391,
      "rendered": "0:00:24"
    },
    "career_site_events.unique_user": {
      "value": 17
    },
    "career_site_events.total_users": {
      "value": 18
    }
  },
  {
    "career_site_events.event_month": {
      "value": "2024-05",
      "links": [
        {
          "label": "by Event Week",
          "label_prefix": "by",
          "label_value": "Event Week",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_week,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        },
        {
          "label": "by Event Date",
          "label_prefix": "by",
          "label_value": "Event Date",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_date,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        }
      ]
    },
    "career_site_events.page_title": {
      "value": "Sales Associate job in Oshawa at SportChek"
    },
    "bounce_rate.bounce_rate": {
      "value": 0.671006,
      "rendered": "67.10%"
    },
    "career_site_events.average_session_duration": {
      "value": 3.4722e-8,
      "rendered": "0:00:00",
      "filterable_value": "0.000000034722"
    },
    "career_site_events.unique_user": {
      "value": 1
    },
    "career_site_events.total_users": {
      "value": 1
    }
  },
  {
    "career_site_events.event_month": {
      "value": "2024-05",
      "links": [
        {
          "label": "by Event Week",
          "label_prefix": "by",
          "label_value": "Event Week",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_week,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        },
        {
          "label": "by Event Date",
          "label_prefix": "by",
          "label_value": "Event Date",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_date,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        }
      ]
    },
    "career_site_events.page_title": {
      "value": "Cashier job in St. John's at SportChek",
      "filterable_value": "\"Cashier job in St. John's at SportChek\""
    },
    "bounce_rate.bounce_rate": {
      "value": 0.671006,
      "rendered": "67.10%"
    },
    "career_site_events.average_session_duration": {
      "value": 0.000129327418,
      "rendered": "0:00:11"
    },
    "career_site_events.unique_user": {
      "value": 2
    },
    "career_site_events.total_users": {
      "value": 3
    }
  },
  {
    "career_site_events.event_month": {
      "value": "2024-05",
      "links": [
        {
          "label": "by Event Week",
          "label_prefix": "by",
          "label_value": "Event Week",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_week,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        },
        {
          "label": "by Event Date",
          "label_prefix": "by",
          "label_value": "Event Date",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_date,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        }
      ]
    },
    "career_site_events.page_title": {
      "value": "Order Fulfillment Associate job in East York at SportChek"
    },
    "bounce_rate.bounce_rate": {
      "value": 0.6710716666666667,
      "rendered": "67.11%"
    },
    "career_site_events.average_session_duration": {
      "value": 0.000237282886,
      "rendered": "0:00:21"
    },
    "career_site_events.unique_user": {
      "value": 16
    },
    "career_site_events.total_users": {
      "value": 17
    }
  },
  {
    "career_site_events.event_month": {
      "value": "2024-05",
      "links": [
        {
          "label": "by Event Week",
          "label_prefix": "by",
          "label_value": "Event Week",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_week,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        },
        {
          "label": "by Event Date",
          "label_prefix": "by",
          "label_value": "Event Date",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_date,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        }
      ]
    },
    "career_site_events.page_title": {
      "value": "Sales Associate (Footwear) job in Sudbury at SportChek"
    },
    "bounce_rate.bounce_rate": {
      "value": 0.6710716666666667,
      "rendered": "67.11%"
    },
    "career_site_events.average_session_duration": {
      "value": 4.6296e-8,
      "rendered": "0:00:00",
      "filterable_value": "0.000000046296"
    },
    "career_site_events.unique_user": {
      "value": 4
    },
    "career_site_events.total_users": {
      "value": 8
    }
  },
  {
    "career_site_events.event_month": {
      "value": "2024-05",
      "links": [
        {
          "label": "by Event Week",
          "label_prefix": "by",
          "label_value": "Event Week",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_week,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        },
        {
          "label": "by Event Date",
          "label_prefix": "by",
          "label_value": "Event Date",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_date,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        }
      ]
    },
    "career_site_events.page_title": {
      "value": "Material Handler job in Pitt Meadows at PartSource"
    },
    "bounce_rate.bounce_rate": {
      "value": 0.671006,
      "rendered": "67.10%"
    },
    "career_site_events.average_session_duration": {
      "value": 0.000075775463,
      "rendered": "0:00:07",
      "filterable_value": "0.000075775463"
    },
    "career_site_events.unique_user": {
      "value": 1
    },
    "career_site_events.total_users": {
      "value": 1
    }
  },
  {
    "career_site_events.event_month": {
      "value": "2024-05",
      "links": [
        {
          "label": "by Event Week",
          "label_prefix": "by",
          "label_value": "Event Week",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_week,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        },
        {
          "label": "by Event Date",
          "label_prefix": "by",
          "label_value": "Event Date",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_date,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        }
      ]
    },
    "career_site_events.page_title": {
      "value": "Cashier job in Edmonton at Pro Hockey Life"
    },
    "bounce_rate.bounce_rate": {
      "value": 0.6710716666666667,
      "rendered": "67.11%"
    },
    "career_site_events.average_session_duration": {
      "value": 0.000582052469,
      "rendered": "0:00:50"
    },
    "career_site_events.unique_user": {
      "value": 9
    },
    "career_site_events.total_users": {
      "value": 9
    }
  },
  {
    "career_site_events.event_month": {
      "value": "2024-05",
      "links": [
        {
          "label": "by Event Week",
          "label_prefix": "by",
          "label_value": "Event Week",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_week,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        },
        {
          "label": "by Event Date",
          "label_prefix": "by",
          "label_value": "Event Date",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_date,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        }
      ]
    },
    "career_site_events.page_title": {
      "value": "Sales Associate (Clothing) job in Rocky View County at SportChek"
    },
    "bounce_rate.bounce_rate": {
      "value": 0.682303,
      "rendered": "68.23%"
    },
    "career_site_events.average_session_duration": {
      "value": 0.000391479552,
      "rendered": "0:00:34"
    },
    "career_site_events.unique_user": {
      "value": 2
    },
    "career_site_events.total_users": {
      "value": 2
    }
  },
  {
    "career_site_events.event_month": {
      "value": "2024-05",
      "links": [
        {
          "label": "by Event Week",
          "label_prefix": "by",
          "label_value": "Event Week",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_week,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        },
        {
          "label": "by Event Date",
          "label_prefix": "by",
          "label_value": "Event Date",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_date,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        }
      ]
    },
    "career_site_events.page_title": {
      "value": "Cashier job in Salmon Arm at SportChek"
    },
    "bounce_rate.bounce_rate": {
      "value": 0.671006,
      "rendered": "67.10%"
    },
    "career_site_events.average_session_duration": {
      "value": 3.4722e-8,
      "rendered": "0:00:00",
      "filterable_value": "0.000000034722"
    },
    "career_site_events.unique_user": {
      "value": 1
    },
    "career_site_events.total_users": {
      "value": 1
    }
  },
  {
    "career_site_events.event_month": {
      "value": "2024-05",
      "links": [
        {
          "label": "by Event Week",
          "label_prefix": "by",
          "label_value": "Event Week",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_week,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        },
        {
          "label": "by Event Date",
          "label_prefix": "by",
          "label_value": "Event Date",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_date,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        }
      ]
    },
    "career_site_events.page_title": {
      "value": "Retail Department Lead job in Ajax at Mark's",
      "filterable_value": "\"Retail Department Lead job in Ajax at Mark's\""
    },
    "bounce_rate.bounce_rate": {
      "value": 0.671006,
      "rendered": "67.10%"
    },
    "career_site_events.average_session_duration": {
      "value": 2.3148e-8,
      "rendered": "0:00:00",
      "filterable_value": "0.000000023148"
    },
    "career_site_events.unique_user": {
      "value": 1
    },
    "career_site_events.total_users": {
      "value": 1
    }
  },
  {
    "career_site_events.event_month": {
      "value": "2024-05",
      "links": [
        {
          "label": "by Event Week",
          "label_prefix": "by",
          "label_value": "Event Week",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_week,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        },
        {
          "label": "by Event Date",
          "label_prefix": "by",
          "label_value": "Event Date",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_date,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        }
      ]
    },
    "career_site_events.page_title": {
      "value": "Retail Department Lead job in Thompson at Mark's",
      "filterable_value": "\"Retail Department Lead job in Thompson at Mark's\""
    },
    "bounce_rate.bounce_rate": {
      "value": 0.671006,
      "rendered": "67.10%"
    },
    "career_site_events.average_session_duration": {
      "value": 0.000096869213,
      "rendered": "0:00:08",
      "filterable_value": "0.000096869213"
    },
    "career_site_events.unique_user": {
      "value": 1
    },
    "career_site_events.total_users": {
      "value": 1
    }
  },
  {
    "career_site_events.event_month": {
      "value": "2024-05",
      "links": [
        {
          "label": "by Event Week",
          "label_prefix": "by",
          "label_value": "Event Week",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_week,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        },
        {
          "label": "by Event Date",
          "label_prefix": "by",
          "label_value": "Event Date",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_date,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        }
      ]
    },
    "career_site_events.page_title": {
      "value": "Sales Associate job in Listowel at Mark's",
      "filterable_value": "\"Sales Associate job in Listowel at Mark's\""
    },
    "bounce_rate.bounce_rate": {
      "value": 0.6766545,
      "rendered": "67.67%"
    },
    "career_site_events.average_session_duration": {
      "value": 0.000323279321,
      "rendered": "0:00:28"
    },
    "career_site_events.unique_user": {
      "value": 3
    },
    "career_site_events.total_users": {
      "value": 3
    }
  },
  {
    "career_site_events.event_month": {
      "value": "2024-05",
      "links": [
        {
          "label": "by Event Week",
          "label_prefix": "by",
          "label_value": "Event Week",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_week,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        },
        {
          "label": "by Event Date",
          "label_prefix": "by",
          "label_value": "Event Date",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_date,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        }
      ]
    },
    "career_site_events.page_title": {
      "value": "Cashier job in Nanaimo at SportChek"
    },
    "bounce_rate.bounce_rate": {
      "value": 0.671006,
      "rendered": "67.10%"
    },
    "career_site_events.average_session_duration": {
      "value": 5.787e-8,
      "rendered": "0:00:00",
      "filterable_value": "0.00000005787"
    },
    "career_site_events.unique_user": {
      "value": 1
    },
    "career_site_events.total_users": {
      "value": 1
    }
  },
  {
    "career_site_events.event_month": {
      "value": "2024-05",
      "links": [
        {
          "label": "by Event Week",
          "label_prefix": "by",
          "label_value": "Event Week",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_week,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        },
        {
          "label": "by Event Date",
          "label_prefix": "by",
          "label_value": "Event Date",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_date,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        }
      ]
    },
    "career_site_events.page_title": {
      "value": "PartSource Careers"
    },
    "bounce_rate.bounce_rate": {
      "value": 0.665456,
      "rendered": "66.55%"
    },
    "career_site_events.average_session_duration": {
      "value": 1.54024e-7,
      "rendered": "0:00:00",
      "filterable_value": "0.000000154024"
    },
    "career_site_events.unique_user": {
      "value": 13
    },
    "career_site_events.total_users": {
      "value": 13
    }
  },
  {
    "career_site_events.event_month": {
      "value": "2024-05",
      "links": [
        {
          "label": "by Event Week",
          "label_prefix": "by",
          "label_value": "Event Week",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_week,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        },
        {
          "label": "by Event Date",
          "label_prefix": "by",
          "label_value": "Event Date",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_date,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        }
      ]
    },
    "career_site_events.page_title": {
      "value": "Retail Customer Advisor Lead (Hard Goods) job in Nepean at SportChek"
    },
    "bounce_rate.bounce_rate": {
      "value": 0.671006,
      "rendered": "67.10%"
    },
    "career_site_events.average_session_duration": {
      "value": 0.00026943287,
      "rendered": "0:00:23"
    },
    "career_site_events.unique_user": {
      "value": 1
    },
    "career_site_events.total_users": {
      "value": 1
    }
  },
  {
    "career_site_events.event_month": {
      "value": "2024-05",
      "links": [
        {
          "label": "by Event Week",
          "label_prefix": "by",
          "label_value": "Event Week",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_week,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        },
        {
          "label": "by Event Date",
          "label_prefix": "by",
          "label_value": "Event Date",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_date,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        }
      ]
    },
    "career_site_events.page_title": {
      "value": "Mindfield Careers"
    },
    "bounce_rate.bounce_rate": {
      "value": 0.6710716666666667,
      "rendered": "67.11%"
    },
    "career_site_events.average_session_duration": {
      "value": 34.838811994782,
      "rendered": "20:07:53"
    },
    "career_site_events.unique_user": {
      "value": 125
    },
    "career_site_events.total_users": {
      "value": 219
    }
  },
  {
    "career_site_events.event_month": {
      "value": "2024-05",
      "links": [
        {
          "label": "by Event Week",
          "label_prefix": "by",
          "label_value": "Event Week",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_week,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        },
        {
          "label": "by Event Date",
          "label_prefix": "by",
          "label_value": "Event Date",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_date,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        }
      ]
    },
    "career_site_events.page_title": {
      "value": "Order Fulfillment Associate job in Edmonton at SportChek | Mindfield Careers"
    },
    "bounce_rate.bounce_rate": {
      "value": 0.671006,
      "rendered": "67.10%"
    },
    "career_site_events.average_session_duration": {
      "value": 0.000069331597,
      "rendered": "0:00:06",
      "filterable_value": "0.000069331597"
    },
    "career_site_events.unique_user": {
      "value": 1
    },
    "career_site_events.total_users": {
      "value": 1
    }
  },
  {
    "career_site_events.event_month": {
      "value": "2024-05",
      "links": [
        {
          "label": "by Event Week",
          "label_prefix": "by",
          "label_value": "Event Week",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_week,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        },
        {
          "label": "by Event Date",
          "label_prefix": "by",
          "label_value": "Event Date",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_date,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        }
      ]
    },
    "career_site_events.page_title": {
      "value": "Sales Associate job in Carbonear at Mark's",
      "filterable_value": "\"Sales Associate job in Carbonear at Mark's\""
    },
    "bounce_rate.bounce_rate": {
      "value": 0.671006,
      "rendered": "67.10%"
    },
    "career_site_events.average_session_duration": {
      "value": 3.4722e-8,
      "rendered": "0:00:00",
      "filterable_value": "0.000000034722"
    },
    "career_site_events.unique_user": {
      "value": 1
    },
    "career_site_events.total_users": {
      "value": 1
    }
  },
  {
    "career_site_events.event_month": {
      "value": "2024-05",
      "links": [
        {
          "label": "by Event Week",
          "label_prefix": "by",
          "label_value": "Event Week",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_week,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        },
        {
          "label": "by Event Date",
          "label_prefix": "by",
          "label_value": "Event Date",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_date,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        }
      ]
    },
    "career_site_events.page_title": {
      "value": "Cashier job in Woodstock at SportChek"
    },
    "bounce_rate.bounce_rate": {
      "value": 0.659906,
      "rendered": "65.99%"
    },
    "career_site_events.average_session_duration": {
      "value": 0.000051059028,
      "rendered": "0:00:04",
      "filterable_value": "0.000051059028"
    },
    "career_site_events.unique_user": {
      "value": 3
    },
    "career_site_events.total_users": {
      "value": 3
    }
  },
  {
    "career_site_events.event_month": {
      "value": "2024-05",
      "links": [
        {
          "label": "by Event Week",
          "label_prefix": "by",
          "label_value": "Event Week",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_week,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        },
        {
          "label": "by Event Date",
          "label_prefix": "by",
          "label_value": "Event Date",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_date,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        }
      ]
    },
    "career_site_events.page_title": {
      "value": "Service Shop Technician job in St. John's at SportChek",
      "filterable_value": "\"Service Shop Technician job in St. John's at SportChek\""
    },
    "bounce_rate.bounce_rate": {
      "value": 0.659906,
      "rendered": "65.99%"
    },
    "career_site_events.average_session_duration": {
      "value": 0.000154768519,
      "rendered": "0:00:13"
    },
    "career_site_events.unique_user": {
      "value": 1
    },
    "career_site_events.total_users": {
      "value": 1
    }
  },
  {
    "career_site_events.event_month": {
      "value": "2024-05",
      "links": [
        {
          "label": "by Event Week",
          "label_prefix": "by",
          "label_value": "Event Week",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_week,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        },
        {
          "label": "by Event Date",
          "label_prefix": "by",
          "label_value": "Event Date",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_date,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        }
      ]
    },
    "career_site_events.page_title": {
      "value": "Application error: a client-side exception has occurred",
      "filterable_value": "\"Application error: a client-side exception has occurred\""
    },
    "bounce_rate.bounce_rate": {
      "value": 0.659906,
      "rendered": "65.99%"
    },
    "career_site_events.average_session_duration": {
      "value": 0.000494861111,
      "rendered": "0:00:43"
    },
    "career_site_events.unique_user": {
      "value": 1
    },
    "career_site_events.total_users": {
      "value": 1
    }
  },
  {
    "career_site_events.event_month": {
      "value": "2024-05",
      "links": [
        {
          "label": "by Event Week",
          "label_prefix": "by",
          "label_value": "Event Week",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_week,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        },
        {
          "label": "by Event Date",
          "label_prefix": "by",
          "label_value": "Event Date",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_date,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        }
      ]
    },
    "career_site_events.page_title": {
      "value": "Cashier job in Vancouver at SportChek"
    },
    "bounce_rate.bounce_rate": {
      "value": 0.659906,
      "rendered": "65.99%"
    },
    "career_site_events.average_session_duration": {
      "value": 0.007296888503,
      "rendered": "0:10:30"
    },
    "career_site_events.unique_user": {
      "value": 5
    },
    "career_site_events.total_users": {
      "value": 5
    }
  },
  {
    "career_site_events.event_month": {
      "value": "2024-05",
      "links": [
        {
          "label": "by Event Week",
          "label_prefix": "by",
          "label_value": "Event Week",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_week,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        },
        {
          "label": "by Event Date",
          "label_prefix": "by",
          "label_value": "Event Date",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_date,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        }
      ]
    },
    "career_site_events.page_title": {
      "value": "Sales Associate (Hard Goods - General) job in Kingston at SportChek",
      "filterable_value": "\"Sales Associate (Hard Goods - General) job in Kingston at SportChek\""
    },
    "bounce_rate.bounce_rate": {
      "value": 0.659906,
      "rendered": "65.99%"
    },
    "career_site_events.average_session_duration": {
      "value": 0.003723333333,
      "rendered": "0:05:22"
    },
    "career_site_events.unique_user": {
      "value": 1
    },
    "career_site_events.total_users": {
      "value": 1
    }
  },
  {
    "career_site_events.event_month": {
      "value": "2024-05",
      "links": [
        {
          "label": "by Event Week",
          "label_prefix": "by",
          "label_value": "Event Week",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_week,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        },
        {
          "label": "by Event Date",
          "label_prefix": "by",
          "label_value": "Event Date",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_date,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        }
      ]
    },
    "career_site_events.page_title": {
      "value": "Shift Leader job in Kingston at Mark's | Mindfield Careers",
      "filterable_value": "\"Shift Leader job in Kingston at Mark's | Mindfield Careers\""
    },
    "bounce_rate.bounce_rate": {
      "value": 0.671006,
      "rendered": "67.10%"
    },
    "career_site_events.average_session_duration": {
      "value": 1.1574e-8,
      "rendered": "0:00:00",
      "filterable_value": "0.000000011574"
    },
    "career_site_events.unique_user": {
      "value": 1
    },
    "career_site_events.total_users": {
      "value": 1
    }
  },
  {
    "career_site_events.event_month": {
      "value": "2024-05",
      "links": [
        {
          "label": "by Event Week",
          "label_prefix": "by",
          "label_value": "Event Week",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_week,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        },
        {
          "label": "by Event Date",
          "label_prefix": "by",
          "label_value": "Event Date",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_date,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        }
      ]
    },
    "career_site_events.page_title": {
      "value": "Shift Leader job in Waterloo at Mark's",
      "filterable_value": "\"Shift Leader job in Waterloo at Mark's\""
    },
    "bounce_rate.bounce_rate": {
      "value": 0.665456,
      "rendered": "66.55%"
    },
    "career_site_events.average_session_duration": {
      "value": 0.00030453125,
      "rendered": "0:00:26"
    },
    "career_site_events.unique_user": {
      "value": 5
    },
    "career_site_events.total_users": {
      "value": 5
    }
  },
  {
    "career_site_events.event_month": {
      "value": "2024-05",
      "links": [
        {
          "label": "by Event Week",
          "label_prefix": "by",
          "label_value": "Event Week",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_week,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        },
        {
          "label": "by Event Date",
          "label_prefix": "by",
          "label_value": "Event Date",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_date,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        }
      ]
    },
    "career_site_events.page_title": {
      "value": "Sales Associate (Footwear) job in Orleans at SportChek | Mindfield Careers"
    },
    "bounce_rate.bounce_rate": {
      "value": 0.671006,
      "rendered": "67.10%"
    },
    "career_site_events.average_session_duration": {
      "value": 0.000301724537,
      "rendered": "0:00:26"
    },
    "career_site_events.unique_user": {
      "value": 1
    },
    "career_site_events.total_users": {
      "value": 1
    }
  },
  {
    "career_site_events.event_month": {
      "value": "2024-05",
      "links": [
        {
          "label": "by Event Week",
          "label_prefix": "by",
          "label_value": "Event Week",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_week,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        },
        {
          "label": "by Event Date",
          "label_prefix": "by",
          "label_value": "Event Date",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_date,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        }
      ]
    },
    "career_site_events.page_title": {
      "value": "Sales Associate (Soft Goods) job in Edmonton at SportChek"
    },
    "bounce_rate.bounce_rate": {
      "value": 0.665456,
      "rendered": "66.55%"
    },
    "career_site_events.average_session_duration": {
      "value": 0.00012264982,
      "rendered": "0:00:11"
    },
    "career_site_events.unique_user": {
      "value": 6
    },
    "career_site_events.total_users": {
      "value": 8
    }
  },
  {
    "career_site_events.event_month": {
      "value": "2024-05",
      "links": [
        {
          "label": "by Event Week",
          "label_prefix": "by",
          "label_value": "Event Week",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_week,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        },
        {
          "label": "by Event Date",
          "label_prefix": "by",
          "label_value": "Event Date",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_date,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        }
      ]
    },
    "career_site_events.page_title": {
      "value": "Retail Customer Advisor Lead (Soft Goods) job in Camrose at SportChek"
    },
    "bounce_rate.bounce_rate": {
      "value": 0.671006,
      "rendered": "67.10%"
    },
    "career_site_events.average_session_duration": {
      "value": 0.000057690972,
      "rendered": "0:00:05",
      "filterable_value": "0.000057690972"
    },
    "career_site_events.unique_user": {
      "value": 1
    },
    "career_site_events.total_users": {
      "value": 1
    }
  },
  {
    "career_site_events.event_month": {
      "value": "2024-05",
      "links": [
        {
          "label": "by Event Week",
          "label_prefix": "by",
          "label_value": "Event Week",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_week,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        },
        {
          "label": "by Event Date",
          "label_prefix": "by",
          "label_value": "Event Date",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_date,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        }
      ]
    },
    "career_site_events.page_title": {
      "value": "Cashier job in Courtenay at SportChek"
    },
    "bounce_rate.bounce_rate": {
      "value": 0.665456,
      "rendered": "66.55%"
    },
    "career_site_events.average_session_duration": {
      "value": 0.000022588252,
      "rendered": "0:00:02",
      "filterable_value": "0.000022588252"
    },
    "career_site_events.unique_user": {
      "value": 5
    },
    "career_site_events.total_users": {
      "value": 6
    }
  },
  {
    "career_site_events.event_month": {
      "value": "2024-05",
      "links": [
        {
          "label": "by Event Week",
          "label_prefix": "by",
          "label_value": "Event Week",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_week,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        },
        {
          "label": "by Event Date",
          "label_prefix": "by",
          "label_value": "Event Date",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_date,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        }
      ]
    },
    "career_site_events.page_title": {
      "value": "Sales Associate (Clothing) job in Sudbury at SportChek | Mindfield Careers"
    },
    "bounce_rate.bounce_rate": {
      "value": 0.659906,
      "rendered": "65.99%"
    },
    "career_site_events.average_session_duration": {
      "value": 0.000180172164,
      "rendered": "0:00:16"
    },
    "career_site_events.unique_user": {
      "value": 1
    },
    "career_site_events.total_users": {
      "value": 2
    }
  },
  {
    "career_site_events.event_month": {
      "value": "2024-05",
      "links": [
        {
          "label": "by Event Week",
          "label_prefix": "by",
          "label_value": "Event Week",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_week,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        },
        {
          "label": "by Event Date",
          "label_prefix": "by",
          "label_value": "Event Date",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_date,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        }
      ]
    },
    "career_site_events.page_title": {
      "value": "Sales Associate job in Richmond Hill at Mark's",
      "filterable_value": "\"Sales Associate job in Richmond Hill at Mark's\""
    },
    "bounce_rate.bounce_rate": {
      "value": 0.671006,
      "rendered": "67.10%"
    },
    "career_site_events.average_session_duration": {
      "value": 0.000479768519,
      "rendered": "0:00:41"
    },
    "career_site_events.unique_user": {
      "value": 2
    },
    "career_site_events.total_users": {
      "value": 2
    }
  },
  {
    "career_site_events.event_month": {
      "value": "2024-05",
      "links": [
        {
          "label": "by Event Week",
          "label_prefix": "by",
          "label_value": "Event Week",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_week,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        },
        {
          "label": "by Event Date",
          "label_prefix": "by",
          "label_value": "Event Date",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_date,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        }
      ]
    },
    "career_site_events.page_title": {
      "value": "Joveo Careers"
    },
    "bounce_rate.bounce_rate": {
      "value": 0.5858005,
      "rendered": "58.58%"
    },
    "career_site_events.average_session_duration": {
      "value": 0.000857258583,
      "rendered": "0:01:14"
    },
    "career_site_events.unique_user": {
      "value": 387
    },
    "career_site_events.total_users": {
      "value": 899
    }
  },
  {
    "career_site_events.event_month": {
      "value": "2024-05",
      "links": [
        {
          "label": "by Event Week",
          "label_prefix": "by",
          "label_value": "Event Week",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_week,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        },
        {
          "label": "by Event Date",
          "label_prefix": "by",
          "label_value": "Event Date",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_date,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        }
      ]
    },
    "career_site_events.page_title": {
      "value": "Sales Associate job in Midland at Mark's",
      "filterable_value": "\"Sales Associate job in Midland at Mark's\""
    },
    "bounce_rate.bounce_rate": {
      "value": 0.665456,
      "rendered": "66.55%"
    },
    "career_site_events.average_session_duration": {
      "value": 0.038370027006,
      "rendered": "0:55:15"
    },
    "career_site_events.unique_user": {
      "value": 3
    },
    "career_site_events.total_users": {
      "value": 3
    }
  },
  {
    "career_site_events.event_month": {
      "value": "2024-05",
      "links": [
        {
          "label": "by Event Week",
          "label_prefix": "by",
          "label_value": "Event Week",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_week,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        },
        {
          "label": "by Event Date",
          "label_prefix": "by",
          "label_value": "Event Date",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_date,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        }
      ]
    },
    "career_site_events.page_title": {
      "value": "Driver job in Saskatoon at PartSource | Mindfield Careers"
    },
    "bounce_rate.bounce_rate": {
      "value": 0.671006,
      "rendered": "67.10%"
    },
    "career_site_events.average_session_duration": {
      "value": 0.000096863426,
      "rendered": "0:00:08",
      "filterable_value": "0.000096863426"
    },
    "career_site_events.unique_user": {
      "value": 1
    },
    "career_site_events.total_users": {
      "value": 1
    }
  },
  {
    "career_site_events.event_month": {
      "value": "2024-05",
      "links": [
        {
          "label": "by Event Week",
          "label_prefix": "by",
          "label_value": "Event Week",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_week,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        },
        {
          "label": "by Event Date",
          "label_prefix": "by",
          "label_value": "Event Date",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_date,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        }
      ]
    },
    "career_site_events.page_title": {
      "value": "Cashier job in Edmonton at SportChek | Mindfield Careers"
    },
    "bounce_rate.bounce_rate": {
      "value": 0.671006,
      "rendered": "67.10%"
    },
    "career_site_events.average_session_duration": {
      "value": 0.000039354745,
      "rendered": "0:00:03",
      "filterable_value": "0.000039354745"
    },
    "career_site_events.unique_user": {
      "value": 1
    },
    "career_site_events.total_users": {
      "value": 1
    }
  },
  {
    "career_site_events.event_month": {
      "value": "2024-05",
      "links": [
        {
          "label": "by Event Week",
          "label_prefix": "by",
          "label_value": "Event Week",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_week,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        },
        {
          "label": "by Event Date",
          "label_prefix": "by",
          "label_value": "Event Date",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_date,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        }
      ]
    },
    "career_site_events.page_title": {
      "value": "Sales Associate (Footwear) job in Burnaby at SportChek"
    },
    "bounce_rate.bounce_rate": {
      "value": 0.6766545,
      "rendered": "67.67%"
    },
    "career_site_events.average_session_duration": {
      "value": 0.005718070988,
      "rendered": "0:08:14"
    },
    "career_site_events.unique_user": {
      "value": 7
    },
    "career_site_events.total_users": {
      "value": 9
    }
  },
  {
    "career_site_events.event_month": {
      "value": "2024-05",
      "links": [
        {
          "label": "by Event Week",
          "label_prefix": "by",
          "label_value": "Event Week",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_week,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        },
        {
          "label": "by Event Date",
          "label_prefix": "by",
          "label_value": "Event Date",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_date,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        }
      ]
    },
    "career_site_events.page_title": {
      "value": "Shift Leader job in Sault Ste. Marie at Mark's",
      "filterable_value": "\"Shift Leader job in Sault Ste. Marie at Mark's\""
    },
    "bounce_rate.bounce_rate": {
      "value": 0.682303,
      "rendered": "68.23%"
    },
    "career_site_events.average_session_duration": {
      "value": 3.00926e-7,
      "rendered": "0:00:00",
      "filterable_value": "0.000000300926"
    },
    "career_site_events.unique_user": {
      "value": 1
    },
    "career_site_events.total_users": {
      "value": 1
    }
  },
  {
    "career_site_events.event_month": {
      "value": "2024-05",
      "links": [
        {
          "label": "by Event Week",
          "label_prefix": "by",
          "label_value": "Event Week",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_week,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        },
        {
          "label": "by Event Date",
          "label_prefix": "by",
          "label_value": "Event Date",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_date,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        }
      ]
    },
    "career_site_events.page_title": {
      "value": "Cashier job in Edmonton at SportChek"
    },
    "bounce_rate.bounce_rate": {
      "value": 0.6710716666666667,
      "rendered": "67.11%"
    },
    "career_site_events.average_session_duration": {
      "value": 0.000207198753,
      "rendered": "0:00:18"
    },
    "career_site_events.unique_user": {
      "value": 17
    },
    "career_site_events.total_users": {
      "value": 19
    }
  },
  {
    "career_site_events.event_month": {
      "value": "2024-05",
      "links": [
        {
          "label": "by Event Week",
          "label_prefix": "by",
          "label_value": "Event Week",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_week,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        },
        {
          "label": "by Event Date",
          "label_prefix": "by",
          "label_value": "Event Date",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_date,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        }
      ]
    },
    "career_site_events.page_title": {
      "value": "Visual Merchandiser job in Stratford at SportChek"
    },
    "bounce_rate.bounce_rate": {
      "value": 0.671006,
      "rendered": "67.10%"
    },
    "career_site_events.average_session_duration": {
      "value": 9.838e-8,
      "rendered": "0:00:00",
      "filterable_value": "0.00000009838"
    },
    "career_site_events.unique_user": {
      "value": 2
    },
    "career_site_events.total_users": {
      "value": 2
    }
  },
  {
    "career_site_events.event_month": {
      "value": "2024-05",
      "links": [
        {
          "label": "by Event Week",
          "label_prefix": "by",
          "label_value": "Event Week",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_week,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        },
        {
          "label": "by Event Date",
          "label_prefix": "by",
          "label_value": "Event Date",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_date,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        }
      ]
    },
    "career_site_events.page_title": {
      "value": "Pro Shop Technician job in Sudbury at Pro Hockey Life | Mindfield Careers"
    },
    "bounce_rate.bounce_rate": {
      "value": 0.6710716666666667,
      "rendered": "67.11%"
    },
    "career_site_events.average_session_duration": {
      "value": 0.011987884259,
      "rendered": "0:17:16"
    },
    "career_site_events.unique_user": {
      "value": 1
    },
    "career_site_events.total_users": {
      "value": 3
    }
  },
  {
    "career_site_events.event_month": {
      "value": "2024-05",
      "links": [
        {
          "label": "by Event Week",
          "label_prefix": "by",
          "label_value": "Event Week",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_week,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        },
        {
          "label": "by Event Date",
          "label_prefix": "by",
          "label_value": "Event Date",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_date,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        }
      ]
    },
    "career_site_events.page_title": {
      "value": "Sales Associate (Clothing) job in Abbotsford at SportChek"
    },
    "bounce_rate.bounce_rate": {
      "value": 0.671006,
      "rendered": "67.10%"
    },
    "career_site_events.average_session_duration": {
      "value": 1.1574e-8,
      "rendered": "0:00:00",
      "filterable_value": "0.000000011574"
    },
    "career_site_events.unique_user": {
      "value": 1
    },
    "career_site_events.total_users": {
      "value": 1
    }
  },
  {
    "career_site_events.event_month": {
      "value": "2024-05",
      "links": [
        {
          "label": "by Event Week",
          "label_prefix": "by",
          "label_value": "Event Week",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_week,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        },
        {
          "label": "by Event Date",
          "label_prefix": "by",
          "label_value": "Event Date",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_date,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        }
      ]
    },
    "career_site_events.page_title": {
      "value": "Work as Sales Research Analyst at Joveo in India"
    },
    "bounce_rate.bounce_rate": {
      "value": 0.6710716666666667,
      "rendered": "67.11%"
    },
    "career_site_events.average_session_duration": {
      "value": 0.008115108956,
      "rendered": "0:11:41"
    },
    "career_site_events.unique_user": {
      "value": 60
    },
    "career_site_events.total_users": {
      "value": 98
    }
  },
  {
    "career_site_events.event_month": {
      "value": "2024-05",
      "links": [
        {
          "label": "by Event Week",
          "label_prefix": "by",
          "label_value": "Event Week",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_week,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        },
        {
          "label": "by Event Date",
          "label_prefix": "by",
          "label_value": "Event Date",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_date,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        }
      ]
    },
    "career_site_events.page_title": {
      "value": "Work as Sales Process Optimization Specialist at Joveo in India"
    },
    "bounce_rate.bounce_rate": {
      "value": 0.6710716666666667,
      "rendered": "67.11%"
    },
    "career_site_events.average_session_duration": {
      "value": 3.5774e-8,
      "rendered": "0:00:00",
      "filterable_value": "0.000000035774"
    },
    "career_site_events.unique_user": {
      "value": 16
    },
    "career_site_events.total_users": {
      "value": 16
    }
  },
  {
    "career_site_events.event_month": {
      "value": "2024-05",
      "links": [
        {
          "label": "by Event Week",
          "label_prefix": "by",
          "label_value": "Event Week",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_week,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        },
        {
          "label": "by Event Date",
          "label_prefix": "by",
          "label_value": "Event Date",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_date,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        }
      ]
    },
    "career_site_events.page_title": {
      "value": "Cashier Lead job in Tsawwassen at SportChek"
    },
    "bounce_rate.bounce_rate": {
      "value": 0.671006,
      "rendered": "67.10%"
    },
    "career_site_events.average_session_duration": {
      "value": 5.0154e-8,
      "rendered": "0:00:00",
      "filterable_value": "0.000000050154"
    },
    "career_site_events.unique_user": {
      "value": 1
    },
    "career_site_events.total_users": {
      "value": 3
    }
  },
  {
    "career_site_events.event_month": {
      "value": "2024-05",
      "links": [
        {
          "label": "by Event Week",
          "label_prefix": "by",
          "label_value": "Event Week",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_week,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        },
        {
          "label": "by Event Date",
          "label_prefix": "by",
          "label_value": "Event Date",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_date,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        }
      ]
    },
    "career_site_events.page_title": {
      "value": "Retail Back of House Associate job in Barrie at Mark's",
      "filterable_value": "\"Retail Back of House Associate job in Barrie at Mark's\""
    },
    "bounce_rate.bounce_rate": {
      "value": 0.671006,
      "rendered": "67.10%"
    },
    "career_site_events.average_session_duration": {
      "value": 2.3148e-8,
      "rendered": "0:00:00",
      "filterable_value": "0.000000023148"
    },
    "career_site_events.unique_user": {
      "value": 1
    },
    "career_site_events.total_users": {
      "value": 1
    }
  },
  {
    "career_site_events.event_month": {
      "value": "2024-05",
      "links": [
        {
          "label": "by Event Week",
          "label_prefix": "by",
          "label_value": "Event Week",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_week,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        },
        {
          "label": "by Event Date",
          "label_prefix": "by",
          "label_value": "Event Date",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_date,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        }
      ]
    },
    "career_site_events.page_title": {
      "value": "Your saved jobs at Canadian Tire Careers"
    },
    "bounce_rate.bounce_rate": {
      "value": 0.6710716666666667,
      "rendered": "67.11%"
    },
    "career_site_events.average_session_duration": {
      "value": 0.000429920428,
      "rendered": "0:00:37"
    },
    "career_site_events.unique_user": {
      "value": 10
    },
    "career_site_events.total_users": {
      "value": 11
    }
  },
  {
    "career_site_events.event_month": {
      "value": "2024-05",
      "links": [
        {
          "label": "by Event Week",
          "label_prefix": "by",
          "label_value": "Event Week",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_week,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        },
        {
          "label": "by Event Date",
          "label_prefix": "by",
          "label_value": "Event Date",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_date,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        }
      ]
    },
    "career_site_events.page_title": {
      "value": "Sales Associate (Footwear) job in Milton at SportChek"
    },
    "bounce_rate.bounce_rate": {
      "value": 0.6710716666666667,
      "rendered": "67.11%"
    },
    "career_site_events.average_session_duration": {
      "value": 0.001408728956,
      "rendered": "0:02:02"
    },
    "career_site_events.unique_user": {
      "value": 7
    },
    "career_site_events.total_users": {
      "value": 10
    }
  },
  {
    "career_site_events.event_month": {
      "value": "2024-05",
      "links": [
        {
          "label": "by Event Week",
          "label_prefix": "by",
          "label_value": "Event Week",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_week,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        },
        {
          "label": "by Event Date",
          "label_prefix": "by",
          "label_value": "Event Date",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_date,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        }
      ]
    },
    "career_site_events.page_title": {
      "value": "Карьера в канадских шинах"
    },
    "bounce_rate.bounce_rate": {
      "value": 0.671006,
      "rendered": "67.10%"
    },
    "career_site_events.average_session_duration": {
      "value": 0.000140902778,
      "rendered": "0:00:12"
    },
    "career_site_events.unique_user": {
      "value": 1
    },
    "career_site_events.total_users": {
      "value": 1
    }
  },
  {
    "career_site_events.event_month": {
      "value": "2024-05",
      "links": [
        {
          "label": "by Event Week",
          "label_prefix": "by",
          "label_value": "Event Week",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_week,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        },
        {
          "label": "by Event Date",
          "label_prefix": "by",
          "label_value": "Event Date",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_date,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        }
      ]
    },
    "career_site_events.page_title": {
      "value": "Sales Associate job in Dryden at Mark's",
      "filterable_value": "\"Sales Associate job in Dryden at Mark's\""
    },
    "bounce_rate.bounce_rate": {
      "value": 0.671006,
      "rendered": "67.10%"
    },
    "career_site_events.average_session_duration": {
      "value": 0.007792789352,
      "rendered": "0:11:13"
    },
    "career_site_events.unique_user": {
      "value": 1
    },
    "career_site_events.total_users": {
      "value": 1
    }
  },
  {
    "career_site_events.event_month": {
      "value": "2024-05",
      "links": [
        {
          "label": "by Event Week",
          "label_prefix": "by",
          "label_value": "Event Week",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_week,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        },
        {
          "label": "by Event Date",
          "label_prefix": "by",
          "label_value": "Event Date",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_date,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        }
      ]
    },
    "career_site_events.page_title": {
      "value": "Service Shop Technician (Basic - Bike) job in Whitby at SportChek",
      "filterable_value": "\"Service Shop Technician (Basic - Bike) job in Whitby at SportChek\""
    },
    "bounce_rate.bounce_rate": {
      "value": 0.659906,
      "rendered": "65.99%"
    },
    "career_site_events.average_session_duration": {
      "value": 0.000121574074,
      "rendered": "0:00:11"
    },
    "career_site_events.unique_user": {
      "value": 2
    },
    "career_site_events.total_users": {
      "value": 2
    }
  },
  {
    "career_site_events.event_month": {
      "value": "2024-05",
      "links": [
        {
          "label": "by Event Week",
          "label_prefix": "by",
          "label_value": "Event Week",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_week,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        },
        {
          "label": "by Event Date",
          "label_prefix": "by",
          "label_value": "Event Date",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_date,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        }
      ]
    },
    "career_site_events.page_title": {
      "value": "Sales Associate job in Red Deer at Mark's",
      "filterable_value": "\"Sales Associate job in Red Deer at Mark's\""
    },
    "bounce_rate.bounce_rate": {
      "value": 0.671006,
      "rendered": "67.10%"
    },
    "career_site_events.average_session_duration": {
      "value": 3.4722e-8,
      "rendered": "0:00:00",
      "filterable_value": "0.000000034722"
    },
    "career_site_events.unique_user": {
      "value": 1
    },
    "career_site_events.total_users": {
      "value": 1
    }
  },
  {
    "career_site_events.event_month": {
      "value": "2024-05",
      "links": [
        {
          "label": "by Event Week",
          "label_prefix": "by",
          "label_value": "Event Week",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_week,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        },
        {
          "label": "by Event Date",
          "label_prefix": "by",
          "label_value": "Event Date",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_date,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        }
      ]
    },
    "career_site_events.page_title": {
      "value": "Driver job in Edmonton at PartSource"
    },
    "bounce_rate.bounce_rate": {
      "value": 0.665456,
      "rendered": "66.55%"
    },
    "career_site_events.average_session_duration": {
      "value": 0.000568666088,
      "rendered": "0:00:49"
    },
    "career_site_events.unique_user": {
      "value": 3
    },
    "career_site_events.total_users": {
      "value": 3
    }
  },
  {
    "career_site_events.event_month": {
      "value": "2024-05",
      "links": [
        {
          "label": "by Event Week",
          "label_prefix": "by",
          "label_value": "Event Week",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_week,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        },
        {
          "label": "by Event Date",
          "label_prefix": "by",
          "label_value": "Event Date",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_date,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        }
      ]
    },
    "career_site_events.page_title": {
      "value": "Sales Associate job in Drumheller at Mark's",
      "filterable_value": "\"Sales Associate job in Drumheller at Mark's\""
    },
    "bounce_rate.bounce_rate": {
      "value": 0.659906,
      "rendered": "65.99%"
    },
    "career_site_events.average_session_duration": {
      "value": 0.000118099537,
      "rendered": "0:00:10"
    },
    "career_site_events.unique_user": {
      "value": 3
    },
    "career_site_events.total_users": {
      "value": 4
    }
  },
  {
    "career_site_events.event_month": {
      "value": "2024-05",
      "links": [
        {
          "label": "by Event Week",
          "label_prefix": "by",
          "label_value": "Event Week",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_week,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        },
        {
          "label": "by Event Date",
          "label_prefix": "by",
          "label_value": "Event Date",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_date,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        }
      ]
    },
    "career_site_events.page_title": {
      "value": "Sales Associate job in Oakville at SportChek"
    },
    "bounce_rate.bounce_rate": {
      "value": 0.6710716666666667,
      "rendered": "67.11%"
    },
    "career_site_events.average_session_duration": {
      "value": 0.010412083333,
      "rendered": "0:15:00"
    },
    "career_site_events.unique_user": {
      "value": 13
    },
    "career_site_events.total_users": {
      "value": 14
    }
  },
  {
    "career_site_events.event_month": {
      "value": "2024-05",
      "links": [
        {
          "label": "by Event Week",
          "label_prefix": "by",
          "label_value": "Event Week",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_week,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        },
        {
          "label": "by Event Date",
          "label_prefix": "by",
          "label_value": "Event Date",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_date,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        }
      ]
    },
    "career_site_events.page_title": {
      "value": "Cashier job in London at SportChek"
    },
    "bounce_rate.bounce_rate": {
      "value": 0.665456,
      "rendered": "66.55%"
    },
    "career_site_events.average_session_duration": {
      "value": 0.006528802083,
      "rendered": "0:09:24"
    },
    "career_site_events.unique_user": {
      "value": 11
    },
    "career_site_events.total_users": {
      "value": 13
    }
  },
  {
    "career_site_events.event_month": {
      "value": "2024-05",
      "links": [
        {
          "label": "by Event Week",
          "label_prefix": "by",
          "label_value": "Event Week",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_week,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        },
        {
          "label": "by Event Date",
          "label_prefix": "by",
          "label_value": "Event Date",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_date,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        }
      ]
    },
    "career_site_events.page_title": {
      "value": "Sales Associate (Footwear) job in Bridgewater at SportChek"
    },
    "bounce_rate.bounce_rate": {
      "value": 0.665456,
      "rendered": "66.55%"
    },
    "career_site_events.average_session_duration": {
      "value": 0.000080902778,
      "rendered": "0:00:07",
      "filterable_value": "0.000080902778"
    },
    "career_site_events.unique_user": {
      "value": 5
    },
    "career_site_events.total_users": {
      "value": 6
    }
  },
  {
    "career_site_events.event_month": {
      "value": "2024-05",
      "links": [
        {
          "label": "by Event Week",
          "label_prefix": "by",
          "label_value": "Event Week",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_week,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        },
        {
          "label": "by Event Date",
          "label_prefix": "by",
          "label_value": "Event Date",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_date,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        }
      ]
    },
    "career_site_events.page_title": {
      "value": "Commercial Auto Parts Sales Specialist job in Guelph at PartSource"
    },
    "bounce_rate.bounce_rate": {
      "value": 0.659906,
      "rendered": "65.99%"
    },
    "career_site_events.average_session_duration": {
      "value": 2.8935e-8,
      "rendered": "0:00:00",
      "filterable_value": "0.000000028935"
    },
    "career_site_events.unique_user": {
      "value": 1
    },
    "career_site_events.total_users": {
      "value": 1
    }
  },
  {
    "career_site_events.event_month": {
      "value": "2024-05",
      "links": [
        {
          "label": "by Event Week",
          "label_prefix": "by",
          "label_value": "Event Week",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_week,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        },
        {
          "label": "by Event Date",
          "label_prefix": "by",
          "label_value": "Event Date",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_date,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        }
      ]
    },
    "career_site_events.page_title": {
      "value": "Service Shop Technician (Basic - Bike) job in Ancaster at SportChek",
      "filterable_value": "\"Service Shop Technician (Basic - Bike) job in Ancaster at SportChek\""
    },
    "bounce_rate.bounce_rate": {
      "value": 0.665456,
      "rendered": "66.55%"
    },
    "career_site_events.average_session_duration": {
      "value": 0.000070749421,
      "rendered": "0:00:06",
      "filterable_value": "0.000070749421"
    },
    "career_site_events.unique_user": {
      "value": 4
    },
    "career_site_events.total_users": {
      "value": 4
    }
  },
  {
    "career_site_events.event_month": {
      "value": "2024-05",
      "links": [
        {
          "label": "by Event Week",
          "label_prefix": "by",
          "label_value": "Event Week",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_week,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        },
        {
          "label": "by Event Date",
          "label_prefix": "by",
          "label_value": "Event Date",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_date,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        }
      ]
    },
    "career_site_events.page_title": {
      "value": "Cashier job in Lloydminster at SportChek | Mindfield Careers"
    },
    "bounce_rate.bounce_rate": {
      "value": 0.659906,
      "rendered": "65.99%"
    },
    "career_site_events.average_session_duration": {
      "value": 2.8935e-8,
      "rendered": "0:00:00",
      "filterable_value": "0.000000028935"
    },
    "career_site_events.unique_user": {
      "value": 1
    },
    "career_site_events.total_users": {
      "value": 1
    }
  },
  {
    "career_site_events.event_month": {
      "value": "2024-05",
      "links": [
        {
          "label": "by Event Week",
          "label_prefix": "by",
          "label_value": "Event Week",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_week,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        },
        {
          "label": "by Event Date",
          "label_prefix": "by",
          "label_value": "Event Date",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_date,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        }
      ]
    },
    "career_site_events.page_title": {
      "value": "Canadian Tire Careers"
    },
    "bounce_rate.bounce_rate": {
      "value": 0.6710716666666667,
      "rendered": "67.11%"
    },
    "career_site_events.average_session_duration": {
      "value": 0.0002821274,
      "rendered": "0:00:24"
    },
    "career_site_events.unique_user": {
      "value": 716
    },
    "career_site_events.total_users": {
      "value": 860
    }
  },
  {
    "career_site_events.event_month": {
      "value": "2024-05",
      "links": [
        {
          "label": "by Event Week",
          "label_prefix": "by",
          "label_value": "Event Week",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_week,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        },
        {
          "label": "by Event Date",
          "label_prefix": "by",
          "label_value": "Event Date",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_date,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        }
      ]
    },
    "career_site_events.page_title": {
      "value": "Sales Associate (Footwear) job in Vernon at SportChek"
    },
    "bounce_rate.bounce_rate": {
      "value": 0.659906,
      "rendered": "65.99%"
    },
    "career_site_events.average_session_duration": {
      "value": 0.000997291667,
      "rendered": "0:01:26"
    },
    "career_site_events.unique_user": {
      "value": 1
    },
    "career_site_events.total_users": {
      "value": 1
    }
  },
  {
    "career_site_events.event_month": {
      "value": "2024-05",
      "links": [
        {
          "label": "by Event Week",
          "label_prefix": "by",
          "label_value": "Event Week",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_week,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        },
        {
          "label": "by Event Date",
          "label_prefix": "by",
          "label_value": "Event Date",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_date,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        }
      ]
    },
    "career_site_events.page_title": {
      "value": "Emploi Associé aux ventes en Mascouche chez L'Équipeur",
      "filterable_value": "\"Emploi Associé aux ventes en Mascouche chez L'Équipeur\""
    },
    "bounce_rate.bounce_rate": {
      "value": 0.659906,
      "rendered": "65.99%"
    },
    "career_site_events.average_session_duration": {
      "value": 6.9444e-8,
      "rendered": "0:00:00",
      "filterable_value": "0.000000069444"
    },
    "career_site_events.unique_user": {
      "value": 1
    },
    "career_site_events.total_users": {
      "value": 2
    }
  },
  {
    "career_site_events.event_month": {
      "value": "2024-05",
      "links": [
        {
          "label": "by Event Week",
          "label_prefix": "by",
          "label_value": "Event Week",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_week,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        },
        {
          "label": "by Event Date",
          "label_prefix": "by",
          "label_value": "Event Date",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_date,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        }
      ]
    },
    "career_site_events.page_title": {
      "value": "Automotive Parts Advisor job in Sudbury at PartSource"
    },
    "bounce_rate.bounce_rate": {
      "value": 0.671006,
      "rendered": "67.10%"
    },
    "career_site_events.average_session_duration": {
      "value": 4.6296e-8,
      "rendered": "0:00:00",
      "filterable_value": "0.000000046296"
    },
    "career_site_events.unique_user": {
      "value": 1
    },
    "career_site_events.total_users": {
      "value": 1
    }
  },
  {
    "career_site_events.event_month": {
      "value": "2024-05",
      "links": [
        {
          "label": "by Event Week",
          "label_prefix": "by",
          "label_value": "Event Week",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_week,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        },
        {
          "label": "by Event Date",
          "label_prefix": "by",
          "label_value": "Event Date",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_date,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        }
      ]
    },
    "career_site_events.page_title": {
      "value": "Sales Associate job in Kitchener at Pro Hockey Life"
    },
    "bounce_rate.bounce_rate": {
      "value": 0.659906,
      "rendered": "65.99%"
    },
    "career_site_events.average_session_duration": {
      "value": 0.000629293981,
      "rendered": "0:00:54"
    },
    "career_site_events.unique_user": {
      "value": 1
    },
    "career_site_events.total_users": {
      "value": 1
    }
  },
  {
    "career_site_events.event_month": {
      "value": "2024-05",
      "links": [
        {
          "label": "by Event Week",
          "label_prefix": "by",
          "label_value": "Event Week",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_week,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        },
        {
          "label": "by Event Date",
          "label_prefix": "by",
          "label_value": "Event Date",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_date,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        }
      ]
    },
    "career_site_events.page_title": {
      "value": "Sales Associate job in Surrey at SportChek"
    },
    "bounce_rate.bounce_rate": {
      "value": 0.659906,
      "rendered": "65.99%"
    },
    "career_site_events.average_session_duration": {
      "value": 0.000145519676,
      "rendered": "0:00:13"
    },
    "career_site_events.unique_user": {
      "value": 4
    },
    "career_site_events.total_users": {
      "value": 4
    }
  },
  {
    "career_site_events.event_month": {
      "value": "2024-05",
      "links": [
        {
          "label": "by Event Week",
          "label_prefix": "by",
          "label_value": "Event Week",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_week,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        },
        {
          "label": "by Event Date",
          "label_prefix": "by",
          "label_value": "Event Date",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_date,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        }
      ]
    },
    "career_site_events.page_title": {
      "value": "Sales Associate job in Weyburn at Mark's",
      "filterable_value": "\"Sales Associate job in Weyburn at Mark's\""
    },
    "bounce_rate.bounce_rate": {
      "value": 0.671006,
      "rendered": "67.10%"
    },
    "career_site_events.average_session_duration": {
      "value": 3.24074e-7,
      "rendered": "0:00:00",
      "filterable_value": "0.000000324074"
    },
    "career_site_events.unique_user": {
      "value": 1
    },
    "career_site_events.total_users": {
      "value": 1
    }
  },
  {
    "career_site_events.event_month": {
      "value": "2024-05",
      "links": [
        {
          "label": "by Event Week",
          "label_prefix": "by",
          "label_value": "Event Week",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_week,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        },
        {
          "label": "by Event Date",
          "label_prefix": "by",
          "label_value": "Event Date",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_date,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        }
      ]
    },
    "career_site_events.page_title": {
      "value": "Driver job in Thunder Bay at PartSource"
    },
    "bounce_rate.bounce_rate": {
      "value": 0.659906,
      "rendered": "65.99%"
    },
    "career_site_events.average_session_duration": {
      "value": 0.000149575617,
      "rendered": "0:00:13"
    },
    "career_site_events.unique_user": {
      "value": 1
    },
    "career_site_events.total_users": {
      "value": 1
    }
  },
  {
    "career_site_events.event_month": {
      "value": "2024-05",
      "links": [
        {
          "label": "by Event Week",
          "label_prefix": "by",
          "label_value": "Event Week",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_week,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        },
        {
          "label": "by Event Date",
          "label_prefix": "by",
          "label_value": "Event Date",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_date,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        }
      ]
    },
    "career_site_events.page_title": {
      "value": "Sales Associate (Clothing) job in Burlington at SportChek"
    },
    "bounce_rate.bounce_rate": {
      "value": 0.6710716666666667,
      "rendered": "67.11%"
    },
    "career_site_events.average_session_duration": {
      "value": 0.001173605884,
      "rendered": "0:01:41"
    },
    "career_site_events.unique_user": {
      "value": 17
    },
    "career_site_events.total_users": {
      "value": 18
    }
  },
  {
    "career_site_events.event_month": {
      "value": "2024-05",
      "links": [
        {
          "label": "by Event Week",
          "label_prefix": "by",
          "label_value": "Event Week",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_week,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        },
        {
          "label": "by Event Date",
          "label_prefix": "by",
          "label_value": "Event Date",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_date,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        }
      ]
    },
    "career_site_events.page_title": {
      "value": "Sales Associate job in Winnipeg at Mark's",
      "filterable_value": "\"Sales Associate job in Winnipeg at Mark's\""
    },
    "bounce_rate.bounce_rate": {
      "value": 0.665456,
      "rendered": "66.55%"
    },
    "career_site_events.average_session_duration": {
      "value": 0.000133108466,
      "rendered": "0:00:12"
    },
    "career_site_events.unique_user": {
      "value": 6
    },
    "career_site_events.total_users": {
      "value": 7
    }
  },
  {
    "career_site_events.event_month": {
      "value": "2024-05",
      "links": [
        {
          "label": "by Event Week",
          "label_prefix": "by",
          "label_value": "Event Week",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_week,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        },
        {
          "label": "by Event Date",
          "label_prefix": "by",
          "label_value": "Event Date",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_date,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        }
      ]
    },
    "career_site_events.page_title": {
      "value": "Order Picker job in Pickering at PartSource"
    },
    "bounce_rate.bounce_rate": {
      "value": 0.665456,
      "rendered": "66.55%"
    },
    "career_site_events.average_session_duration": {
      "value": 0.000029147377,
      "rendered": "0:00:03",
      "filterable_value": "0.000029147377"
    },
    "career_site_events.unique_user": {
      "value": 2
    },
    "career_site_events.total_users": {
      "value": 2
    }
  },
  {
    "career_site_events.event_month": {
      "value": "2024-05",
      "links": [
        {
          "label": "by Event Week",
          "label_prefix": "by",
          "label_value": "Event Week",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_week,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        },
        {
          "label": "by Event Date",
          "label_prefix": "by",
          "label_value": "Event Date",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_date,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        }
      ]
    },
    "career_site_events.page_title": {
      "value": "Cashier Lead job in Orangeville at SportChek | Mindfield Careers"
    },
    "bounce_rate.bounce_rate": {
      "value": 0.659906,
      "rendered": "65.99%"
    },
    "career_site_events.average_session_duration": {
      "value": 0.000170347222,
      "rendered": "0:00:15"
    },
    "career_site_events.unique_user": {
      "value": 1
    },
    "career_site_events.total_users": {
      "value": 1
    }
  },
  {
    "career_site_events.event_month": {
      "value": "2024-05",
      "links": [
        {
          "label": "by Event Week",
          "label_prefix": "by",
          "label_value": "Event Week",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_week,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        },
        {
          "label": "by Event Date",
          "label_prefix": "by",
          "label_value": "Event Date",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_date,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        }
      ]
    },
    "career_site_events.page_title": {
      "value": "Sales Associate job in Edmonton at Mark's",
      "filterable_value": "\"Sales Associate job in Edmonton at Mark's\""
    },
    "bounce_rate.bounce_rate": {
      "value": 0.665456,
      "rendered": "66.55%"
    },
    "career_site_events.average_session_duration": {
      "value": 0.000125271991,
      "rendered": "0:00:11"
    },
    "career_site_events.unique_user": {
      "value": 2
    },
    "career_site_events.total_users": {
      "value": 2
    }
  },
  {
    "career_site_events.event_month": {
      "value": "2024-05",
      "links": [
        {
          "label": "by Event Week",
          "label_prefix": "by",
          "label_value": "Event Week",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_week,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        },
        {
          "label": "by Event Date",
          "label_prefix": "by",
          "label_value": "Event Date",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_date,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        }
      ]
    },
    "career_site_events.page_title": {
      "value": "Driver job in Thunder Bay at PartSource | Mindfield Careers"
    },
    "bounce_rate.bounce_rate": {
      "value": 0.671006,
      "rendered": "67.10%"
    },
    "career_site_events.average_session_duration": {
      "value": 3.4722e-8,
      "rendered": "0:00:00",
      "filterable_value": "0.000000034722"
    },
    "career_site_events.unique_user": {
      "value": 1
    },
    "career_site_events.total_users": {
      "value": 1
    }
  },
  {
    "career_site_events.event_month": {
      "value": "2024-05",
      "links": [
        {
          "label": "by Event Week",
          "label_prefix": "by",
          "label_value": "Event Week",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_week,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        },
        {
          "label": "by Event Date",
          "label_prefix": "by",
          "label_value": "Event Date",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_date,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        }
      ]
    },
    "career_site_events.page_title": {
      "value": "Dispatcher job in Winnipeg at PartSource"
    },
    "bounce_rate.bounce_rate": {
      "value": 0.665456,
      "rendered": "66.55%"
    },
    "career_site_events.average_session_duration": {
      "value": 0.010743243634,
      "rendered": "0:15:28"
    },
    "career_site_events.unique_user": {
      "value": 3
    },
    "career_site_events.total_users": {
      "value": 3
    }
  },
  {
    "career_site_events.event_month": {
      "value": "2024-05",
      "links": [
        {
          "label": "by Event Week",
          "label_prefix": "by",
          "label_value": "Event Week",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_week,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        },
        {
          "label": "by Event Date",
          "label_prefix": "by",
          "label_value": "Event Date",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_date,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        }
      ]
    },
    "career_site_events.page_title": {
      "value": "Shift Leader job in Fort Mcmurray at Mark's",
      "filterable_value": "\"Shift Leader job in Fort Mcmurray at Mark's\""
    },
    "bounce_rate.bounce_rate": {
      "value": 0.6766545,
      "rendered": "67.67%"
    },
    "career_site_events.average_session_duration": {
      "value": 0.000001658951,
      "rendered": "0:00:00",
      "filterable_value": "0.000001658951"
    },
    "career_site_events.unique_user": {
      "value": 3
    },
    "career_site_events.total_users": {
      "value": 3
    }
  },
  {
    "career_site_events.event_month": {
      "value": "2024-05",
      "links": [
        {
          "label": "by Event Week",
          "label_prefix": "by",
          "label_value": "Event Week",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_week,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        },
        {
          "label": "by Event Date",
          "label_prefix": "by",
          "label_value": "Event Date",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_date,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        }
      ]
    },
    "career_site_events.page_title": {
      "value": "Sales Associate (General) job in Kingston at Pro Hockey Life"
    },
    "bounce_rate.bounce_rate": {
      "value": 0.665456,
      "rendered": "66.55%"
    },
    "career_site_events.average_session_duration": {
      "value": 0.000154743056,
      "rendered": "0:00:13"
    },
    "career_site_events.unique_user": {
      "value": 4
    },
    "career_site_events.total_users": {
      "value": 4
    }
  },
  {
    "career_site_events.event_month": {
      "value": "2024-05",
      "links": [
        {
          "label": "by Event Week",
          "label_prefix": "by",
          "label_value": "Event Week",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_week,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        },
        {
          "label": "by Event Date",
          "label_prefix": "by",
          "label_value": "Event Date",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_date,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        }
      ]
    },
    "career_site_events.page_title": {
      "value": "Driver job in Saskatoon at PartSource"
    },
    "bounce_rate.bounce_rate": {
      "value": 0.671006,
      "rendered": "67.10%"
    },
    "career_site_events.average_session_duration": {
      "value": 0.000467854938,
      "rendered": "0:00:40"
    },
    "career_site_events.unique_user": {
      "value": 1
    },
    "career_site_events.total_users": {
      "value": 1
    }
  },
  {
    "career_site_events.event_month": {
      "value": "2024-05",
      "links": [
        {
          "label": "by Event Week",
          "label_prefix": "by",
          "label_value": "Event Week",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_week,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        },
        {
          "label": "by Event Date",
          "label_prefix": "by",
          "label_value": "Event Date",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_date,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        }
      ]
    },
    "career_site_events.page_title": {
      "value": "Work as Publisher Operations Specialist at Joveo in India"
    },
    "bounce_rate.bounce_rate": {
      "value": 0.5555158333333333,
      "rendered": "55.55%"
    },
    "career_site_events.average_session_duration": {
      "value": 0.000023407997,
      "rendered": "0:00:02",
      "filterable_value": "0.000023407997"
    },
    "career_site_events.unique_user": {
      "value": 22
    },
    "career_site_events.total_users": {
      "value": 26
    }
  },
  {
    "career_site_events.event_month": {
      "value": "2024-05",
      "links": [
        {
          "label": "by Event Week",
          "label_prefix": "by",
          "label_value": "Event Week",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_week,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        },
        {
          "label": "by Event Date",
          "label_prefix": "by",
          "label_value": "Event Date",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_date,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        }
      ]
    },
    "career_site_events.page_title": {
      "value": "Sales Associate (Soft Goods) job in Edmonton at SportChek | Mindfield Careers"
    },
    "bounce_rate.bounce_rate": {
      "value": 0.659906,
      "rendered": "65.99%"
    },
    "career_site_events.average_session_duration": {
      "value": 0.000027179784,
      "rendered": "0:00:02",
      "filterable_value": "0.000027179784"
    },
    "career_site_events.unique_user": {
      "value": 1
    },
    "career_site_events.total_users": {
      "value": 1
    }
  },
  {
    "career_site_events.event_month": {
      "value": "2024-05",
      "links": [
        {
          "label": "by Event Week",
          "label_prefix": "by",
          "label_value": "Event Week",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_week,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        },
        {
          "label": "by Event Date",
          "label_prefix": "by",
          "label_value": "Event Date",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_date,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        }
      ]
    },
    "career_site_events.page_title": {
      "value": "Sales Associate job in Amherst at Mark's",
      "filterable_value": "\"Sales Associate job in Amherst at Mark's\""
    },
    "bounce_rate.bounce_rate": {
      "value": 0.6766545,
      "rendered": "67.67%"
    },
    "career_site_events.average_session_duration": {
      "value": 0.000618570602,
      "rendered": "0:00:53"
    },
    "career_site_events.unique_user": {
      "value": 2
    },
    "career_site_events.total_users": {
      "value": 2
    }
  },
  {
    "career_site_events.event_month": {
      "value": "2024-05",
      "links": [
        {
          "label": "by Event Week",
          "label_prefix": "by",
          "label_value": "Event Week",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_week,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        },
        {
          "label": "by Event Date",
          "label_prefix": "by",
          "label_value": "Event Date",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_date,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        }
      ]
    },
    "career_site_events.page_title": {
      "value": "Sales Associate (Hard Goods - General) job in Williams Lake at SportChek | Mindfield Careers",
      "filterable_value": "\"Sales Associate (Hard Goods - General) job in Williams Lake at SportChek | Mindfield Careers\""
    },
    "bounce_rate.bounce_rate": {
      "value": 0.659906,
      "rendered": "65.99%"
    },
    "career_site_events.average_session_duration": {
      "value": 1.75926e-7,
      "rendered": "0:00:00",
      "filterable_value": "0.000000175926"
    },
    "career_site_events.unique_user": {
      "value": 1
    },
    "career_site_events.total_users": {
      "value": 1
    }
  },
  {
    "career_site_events.event_month": {
      "value": "2024-05",
      "links": [
        {
          "label": "by Event Week",
          "label_prefix": "by",
          "label_value": "Event Week",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_week,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        },
        {
          "label": "by Event Date",
          "label_prefix": "by",
          "label_value": "Event Date",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_date,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        }
      ]
    },
    "career_site_events.page_title": {
      "value": "Retail Back of House Lead job in Smiths Falls at Mark's | Mindfield Careers",
      "filterable_value": "\"Retail Back of House Lead job in Smiths Falls at Mark's | Mindfield Careers\""
    },
    "bounce_rate.bounce_rate": {
      "value": 0.682303,
      "rendered": "68.23%"
    },
    "career_site_events.average_session_duration": {
      "value": 0.004641875,
      "rendered": "0:06:41"
    },
    "career_site_events.unique_user": {
      "value": 1
    },
    "career_site_events.total_users": {
      "value": 1
    }
  },
  {
    "career_site_events.event_month": {
      "value": "2024-05",
      "links": [
        {
          "label": "by Event Week",
          "label_prefix": "by",
          "label_value": "Event Week",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_week,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        },
        {
          "label": "by Event Date",
          "label_prefix": "by",
          "label_value": "Event Date",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_date,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        }
      ]
    },
    "career_site_events.page_title": {
      "value": "Cashier job in Whitby at SportChek"
    },
    "bounce_rate.bounce_rate": {
      "value": 0.671006,
      "rendered": "67.10%"
    },
    "career_site_events.average_session_duration": {
      "value": 3.4722e-8,
      "rendered": "0:00:00",
      "filterable_value": "0.000000034722"
    },
    "career_site_events.unique_user": {
      "value": 3
    },
    "career_site_events.total_users": {
      "value": 3
    }
  },
  {
    "career_site_events.event_month": {
      "value": "2024-05",
      "links": [
        {
          "label": "by Event Week",
          "label_prefix": "by",
          "label_value": "Event Week",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_week,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        },
        {
          "label": "by Event Date",
          "label_prefix": "by",
          "label_value": "Event Date",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_date,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        }
      ]
    },
    "career_site_events.page_title": {
      "value": "Driver job in Concord at PartSource"
    },
    "bounce_rate.bounce_rate": {
      "value": 0.665456,
      "rendered": "66.55%"
    },
    "career_site_events.average_session_duration": {
      "value": 0.007675398148,
      "rendered": "0:11:03"
    },
    "career_site_events.unique_user": {
      "value": 4
    },
    "career_site_events.total_users": {
      "value": 4
    }
  },
  {
    "career_site_events.event_month": {
      "value": "2024-05",
      "links": [
        {
          "label": "by Event Week",
          "label_prefix": "by",
          "label_value": "Event Week",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_week,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        },
        {
          "label": "by Event Date",
          "label_prefix": "by",
          "label_value": "Event Date",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_date,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        }
      ]
    },
    "career_site_events.page_title": {
      "value": "Sales Associate (Hard Goods - General) job in Milton at SportChek",
      "filterable_value": "\"Sales Associate (Hard Goods - General) job in Milton at SportChek\""
    },
    "bounce_rate.bounce_rate": {
      "value": 0.665456,
      "rendered": "66.55%"
    },
    "career_site_events.average_session_duration": {
      "value": 0.00037864294,
      "rendered": "0:00:33"
    },
    "career_site_events.unique_user": {
      "value": 2
    },
    "career_site_events.total_users": {
      "value": 2
    }
  },
  {
    "career_site_events.event_month": {
      "value": "2024-05",
      "links": [
        {
          "label": "by Event Week",
          "label_prefix": "by",
          "label_value": "Event Week",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_week,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        },
        {
          "label": "by Event Date",
          "label_prefix": "by",
          "label_value": "Event Date",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_date,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        }
      ]
    },
    "career_site_events.page_title": {
      "value": "Shift Leader job in Wasaga Beach at Mark's",
      "filterable_value": "\"Shift Leader job in Wasaga Beach at Mark's\""
    },
    "bounce_rate.bounce_rate": {
      "value": 0.671006,
      "rendered": "67.10%"
    },
    "career_site_events.average_session_duration": {
      "value": 1.27315e-7,
      "rendered": "0:00:00",
      "filterable_value": "0.000000127315"
    },
    "career_site_events.unique_user": {
      "value": 1
    },
    "career_site_events.total_users": {
      "value": 1
    }
  },
  {
    "career_site_events.event_month": {
      "value": "2024-05",
      "links": [
        {
          "label": "by Event Week",
          "label_prefix": "by",
          "label_value": "Event Week",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_week,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        },
        {
          "label": "by Event Date",
          "label_prefix": "by",
          "label_value": "Event Date",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_date,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        }
      ]
    },
    "career_site_events.page_title": {
      "value": "Sales Associate (Footwear) job in Kanata at SportChek"
    },
    "bounce_rate.bounce_rate": {
      "value": 0.671006,
      "rendered": "67.10%"
    },
    "career_site_events.average_session_duration": {
      "value": 5.787e-8,
      "rendered": "0:00:00",
      "filterable_value": "0.00000005787"
    },
    "career_site_events.unique_user": {
      "value": 1
    },
    "career_site_events.total_users": {
      "value": 1
    }
  },
  {
    "career_site_events.event_month": {
      "value": "2024-05",
      "links": [
        {
          "label": "by Event Week",
          "label_prefix": "by",
          "label_value": "Event Week",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_week,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        },
        {
          "label": "by Event Date",
          "label_prefix": "by",
          "label_value": "Event Date",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_date,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        }
      ]
    },
    "career_site_events.page_title": {
      "value": "Cashier job in Rocky View County at Pro Hockey Life"
    },
    "bounce_rate.bounce_rate": {
      "value": 0.671006,
      "rendered": "67.10%"
    },
    "career_site_events.average_session_duration": {
      "value": 0.000690219907,
      "rendered": "0:01:00"
    },
    "career_site_events.unique_user": {
      "value": 1
    },
    "career_site_events.total_users": {
      "value": 1
    }
  },
  {
    "career_site_events.event_month": {
      "value": "2024-05",
      "links": [
        {
          "label": "by Event Week",
          "label_prefix": "by",
          "label_value": "Event Week",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_week,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        },
        {
          "label": "by Event Date",
          "label_prefix": "by",
          "label_value": "Event Date",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_date,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        }
      ]
    },
    "career_site_events.page_title": {
      "value": "Test Title"
    },
    "bounce_rate.bounce_rate": {
      "value": 0.1862435,
      "rendered": "18.62%"
    },
    "career_site_events.average_session_duration": {
      "value": 0.000602786758,
      "rendered": "0:00:52"
    },
    "career_site_events.unique_user": {
      "value": 3
    },
    "career_site_events.total_users": {
      "value": 8
    }
  },
  {
    "career_site_events.event_month": {
      "value": "2024-05",
      "links": [
        {
          "label": "by Event Week",
          "label_prefix": "by",
          "label_value": "Event Week",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_week,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        },
        {
          "label": "by Event Date",
          "label_prefix": "by",
          "label_value": "Event Date",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_date,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        }
      ]
    },
    "career_site_events.page_title": {
      "value": "Shift Leader job in Kingston at Mark's",
      "filterable_value": "\"Shift Leader job in Kingston at Mark's\""
    },
    "bounce_rate.bounce_rate": {
      "value": 0.665456,
      "rendered": "66.55%"
    },
    "career_site_events.average_session_duration": {
      "value": 0.001911443866,
      "rendered": "0:02:45"
    },
    "career_site_events.unique_user": {
      "value": 3
    },
    "career_site_events.total_users": {
      "value": 3
    }
  },
  {
    "career_site_events.event_month": {
      "value": "2024-05",
      "links": [
        {
          "label": "by Event Week",
          "label_prefix": "by",
          "label_value": "Event Week",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_week,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        },
        {
          "label": "by Event Date",
          "label_prefix": "by",
          "label_value": "Event Date",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_date,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        }
      ]
    },
    "career_site_events.page_title": {
      "value": "Cashier job in Fort Mcmurray at SportChek"
    },
    "bounce_rate.bounce_rate": {
      "value": 0.6710716666666667,
      "rendered": "67.11%"
    },
    "career_site_events.average_session_duration": {
      "value": 0.001622357253,
      "rendered": "0:02:20"
    },
    "career_site_events.unique_user": {
      "value": 6
    },
    "career_site_events.total_users": {
      "value": 6
    }
  },
  {
    "career_site_events.event_month": {
      "value": "2024-05",
      "links": [
        {
          "label": "by Event Week",
          "label_prefix": "by",
          "label_value": "Event Week",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_week,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        },
        {
          "label": "by Event Date",
          "label_prefix": "by",
          "label_value": "Event Date",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_date,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        }
      ]
    },
    "career_site_events.page_title": {
      "value": "Driver job in Pickering at PartSource"
    },
    "bounce_rate.bounce_rate": {
      "value": 0.6766545,
      "rendered": "67.67%"
    },
    "career_site_events.average_session_duration": {
      "value": 1.08025e-7,
      "rendered": "0:00:00",
      "filterable_value": "0.000000108025"
    },
    "career_site_events.unique_user": {
      "value": 2
    },
    "career_site_events.total_users": {
      "value": 3
    }
  },
  {
    "career_site_events.event_month": {
      "value": "2024-05",
      "links": [
        {
          "label": "by Event Week",
          "label_prefix": "by",
          "label_value": "Event Week",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_week,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        },
        {
          "label": "by Event Date",
          "label_prefix": "by",
          "label_value": "Event Date",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_date,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        }
      ]
    },
    "career_site_events.page_title": {
      "value": "Sales Associate (Hard Goods - General) job in New Glasgow at SportChek",
      "filterable_value": "\"Sales Associate (Hard Goods - General) job in New Glasgow at SportChek\""
    },
    "bounce_rate.bounce_rate": {
      "value": 0.671006,
      "rendered": "67.10%"
    },
    "career_site_events.average_session_duration": {
      "value": 3.4722e-8,
      "rendered": "0:00:00",
      "filterable_value": "0.000000034722"
    },
    "career_site_events.unique_user": {
      "value": 1
    },
    "career_site_events.total_users": {
      "value": 1
    }
  },
  {
    "career_site_events.event_month": {
      "value": "2024-05",
      "links": [
        {
          "label": "by Event Week",
          "label_prefix": "by",
          "label_value": "Event Week",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_week,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        },
        {
          "label": "by Event Date",
          "label_prefix": "by",
          "label_value": "Event Date",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_date,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        }
      ]
    },
    "career_site_events.page_title": {
      "value": "Visual Merchandiser job in St. John's at SportChek",
      "filterable_value": "\"Visual Merchandiser job in St. John's at SportChek\""
    },
    "bounce_rate.bounce_rate": {
      "value": 0.682303,
      "rendered": "68.23%"
    },
    "career_site_events.average_session_duration": {
      "value": 1.04167e-7,
      "rendered": "0:00:00",
      "filterable_value": "0.000000104167"
    },
    "career_site_events.unique_user": {
      "value": 1
    },
    "career_site_events.total_users": {
      "value": 1
    }
  },
  {
    "career_site_events.event_month": {
      "value": "2024-05",
      "links": [
        {
          "label": "by Event Week",
          "label_prefix": "by",
          "label_value": "Event Week",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_week,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        },
        {
          "label": "by Event Date",
          "label_prefix": "by",
          "label_value": "Event Date",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_date,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        }
      ]
    },
    "career_site_events.page_title": {
      "value": "Cashier job in Mississauga at SportChek"
    },
    "bounce_rate.bounce_rate": {
      "value": 0.659906,
      "rendered": "65.99%"
    },
    "career_site_events.average_session_duration": {
      "value": 0.000208549383,
      "rendered": "0:00:18"
    },
    "career_site_events.unique_user": {
      "value": 1
    },
    "career_site_events.total_users": {
      "value": 1
    }
  },
  {
    "career_site_events.event_month": {
      "value": "2024-05",
      "links": [
        {
          "label": "by Event Week",
          "label_prefix": "by",
          "label_value": "Event Week",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_week,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        },
        {
          "label": "by Event Date",
          "label_prefix": "by",
          "label_value": "Event Date",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_date,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        }
      ]
    },
    "career_site_events.page_title": {
      "value": "Retail Customer Advisor Lead job in Victoria at SportChek"
    },
    "bounce_rate.bounce_rate": {
      "value": 0.659906,
      "rendered": "65.99%"
    },
    "career_site_events.average_session_duration": {
      "value": 0.007050219907,
      "rendered": "0:10:09"
    },
    "career_site_events.unique_user": {
      "value": 1
    },
    "career_site_events.total_users": {
      "value": 1
    }
  },
  {
    "career_site_events.event_month": {
      "value": "2024-05",
      "links": [
        {
          "label": "by Event Week",
          "label_prefix": "by",
          "label_value": "Event Week",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_week,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        },
        {
          "label": "by Event Date",
          "label_prefix": "by",
          "label_value": "Event Date",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_date,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        }
      ]
    },
    "career_site_events.page_title": {
      "value": "Cashier job in Windsor at SportChek"
    },
    "bounce_rate.bounce_rate": {
      "value": 0.6710716666666667,
      "rendered": "67.11%"
    },
    "career_site_events.average_session_duration": {
      "value": 0.00256137231,
      "rendered": "0:03:41"
    },
    "career_site_events.unique_user": {
      "value": 20
    },
    "career_site_events.total_users": {
      "value": 30
    }
  },
  {
    "career_site_events.event_month": {
      "value": "2024-05",
      "links": [
        {
          "label": "by Event Week",
          "label_prefix": "by",
          "label_value": "Event Week",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_week,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        },
        {
          "label": "by Event Date",
          "label_prefix": "by",
          "label_value": "Event Date",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_date,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        }
      ]
    },
    "career_site_events.page_title": {
      "value": "Pro Shop Technician job in Edmonton at Pro Hockey Life | Mindfield Careers"
    },
    "bounce_rate.bounce_rate": {
      "value": 0.659906,
      "rendered": "65.99%"
    },
    "career_site_events.average_session_duration": {
      "value": 2.5463e-8,
      "rendered": "0:00:00",
      "filterable_value": "0.000000025463"
    },
    "career_site_events.unique_user": {
      "value": 1
    },
    "career_site_events.total_users": {
      "value": 1
    }
  },
  {
    "career_site_events.event_month": {
      "value": "2024-05",
      "links": [
        {
          "label": "by Event Week",
          "label_prefix": "by",
          "label_value": "Event Week",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_week,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        },
        {
          "label": "by Event Date",
          "label_prefix": "by",
          "label_value": "Event Date",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_date,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        }
      ]
    },
    "career_site_events.page_title": {
      "value": "Sales Associate (Footwear) job in Saint John at SportChek"
    },
    "bounce_rate.bounce_rate": {
      "value": 0.671006,
      "rendered": "67.10%"
    },
    "career_site_events.average_session_duration": {
      "value": 2.3148e-8,
      "rendered": "0:00:00",
      "filterable_value": "0.000000023148"
    },
    "career_site_events.unique_user": {
      "value": 1
    },
    "career_site_events.total_users": {
      "value": 1
    }
  },
  {
    "career_site_events.event_month": {
      "value": "2024-05",
      "links": [
        {
          "label": "by Event Week",
          "label_prefix": "by",
          "label_value": "Event Week",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_week,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        },
        {
          "label": "by Event Date",
          "label_prefix": "by",
          "label_value": "Event Date",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_date,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        }
      ]
    },
    "career_site_events.page_title": {
      "value": "Driver job in Kingston at PartSource"
    },
    "bounce_rate.bounce_rate": {
      "value": 0.671006,
      "rendered": "67.10%"
    },
    "career_site_events.average_session_duration": {
      "value": 6.9444e-8,
      "rendered": "0:00:00",
      "filterable_value": "0.000000069444"
    },
    "career_site_events.unique_user": {
      "value": 1
    },
    "career_site_events.total_users": {
      "value": 1
    }
  },
  {
    "career_site_events.event_month": {
      "value": "2024-05",
      "links": [
        {
          "label": "by Event Week",
          "label_prefix": "by",
          "label_value": "Event Week",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_week,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        },
        {
          "label": "by Event Date",
          "label_prefix": "by",
          "label_value": "Event Date",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_date,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        }
      ]
    },
    "career_site_events.page_title": {
      "value": "Cashier job in Yorkton at SportChek"
    },
    "bounce_rate.bounce_rate": {
      "value": 0.659906,
      "rendered": "65.99%"
    },
    "career_site_events.average_session_duration": {
      "value": 4.6296e-8,
      "rendered": "0:00:00",
      "filterable_value": "0.000000046296"
    },
    "career_site_events.unique_user": {
      "value": 1
    },
    "career_site_events.total_users": {
      "value": 1
    }
  },
  {
    "career_site_events.event_month": {
      "value": "2024-05",
      "links": [
        {
          "label": "by Event Week",
          "label_prefix": "by",
          "label_value": "Event Week",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_week,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        },
        {
          "label": "by Event Date",
          "label_prefix": "by",
          "label_value": "Event Date",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_date,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        }
      ]
    },
    "career_site_events.page_title": {
      "value": "Sales Associate (General) job in Kanata at Pro Hockey Life"
    },
    "bounce_rate.bounce_rate": {
      "value": 0.682303,
      "rendered": "68.23%"
    },
    "career_site_events.average_session_duration": {
      "value": 0.000550180845,
      "rendered": "0:00:48"
    },
    "career_site_events.unique_user": {
      "value": 1
    },
    "career_site_events.total_users": {
      "value": 3
    }
  },
  {
    "career_site_events.event_month": {
      "value": "2024-05",
      "links": [
        {
          "label": "by Event Week",
          "label_prefix": "by",
          "label_value": "Event Week",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_week,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        },
        {
          "label": "by Event Date",
          "label_prefix": "by",
          "label_value": "Event Date",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_date,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        }
      ]
    },
    "career_site_events.page_title": {
      "value": "Sales Associate (Footwear) job in Kelowna at SportChek"
    },
    "bounce_rate.bounce_rate": {
      "value": 0.671006,
      "rendered": "67.10%"
    },
    "career_site_events.average_session_duration": {
      "value": 0.000043643519,
      "rendered": "0:00:04",
      "filterable_value": "0.000043643519"
    },
    "career_site_events.unique_user": {
      "value": 2
    },
    "career_site_events.total_users": {
      "value": 2
    }
  },
  {
    "career_site_events.event_month": {
      "value": "2024-05",
      "links": [
        {
          "label": "by Event Week",
          "label_prefix": "by",
          "label_value": "Event Week",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_week,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        },
        {
          "label": "by Event Date",
          "label_prefix": "by",
          "label_value": "Event Date",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_date,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        }
      ]
    },
    "career_site_events.page_title": {
      "value": "Sales Associate job in Salmon Arm at SportChek"
    },
    "bounce_rate.bounce_rate": {
      "value": 0.682303,
      "rendered": "68.23%"
    },
    "career_site_events.average_session_duration": {
      "value": 0.000671207562,
      "rendered": "0:00:58"
    },
    "career_site_events.unique_user": {
      "value": 2
    },
    "career_site_events.total_users": {
      "value": 2
    }
  },
  {
    "career_site_events.event_month": {
      "value": "2024-05",
      "links": [
        {
          "label": "by Event Week",
          "label_prefix": "by",
          "label_value": "Event Week",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_week,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        },
        {
          "label": "by Event Date",
          "label_prefix": "by",
          "label_value": "Event Date",
          "url": "/explore/career-site/career_site_events?fields=career_site_events.event_date,career_site_events.page_title,bounce_rate.bounce_rate,career_site_events.average_session_duration,career_site_events.unique_user,career_site_events.total_users&f[career_site_events.event_month]=2024-05&sorts=career_site_events.event_month desc&limit=500&column_limit=50&dynamic_fields=%5B%5D&dashboard_id=380",
          "type": "drill",
          "type_label": "Drill into 2024-05",
          "type_label_prefix": "Drill into",
          "type_label_value": "2024-05"
        }
      ]
    },
    "career_site_events.page_title": {
      "value": "Cashier job in Winnipeg at SportChek"
    },
    "bounce_rate.bounce_rate": {
      "value": 0.659906,
      "rendered": "65.99%"
    },
    "career_site_events.average_session_duration": {
      "value": 0.000202647569,
      "rendered": "0:00:18"
    },
    "career_site_events.unique_user": {
      "value": 4
    },
    "career_site_events.total_users": {
      "value": 4
    }
  }
]