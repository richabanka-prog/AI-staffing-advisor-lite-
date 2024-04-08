export const TABLE_DATA = [
  {
    "hiring_funnel.metric": {
      "value": "Customer Service Representative"
    },
    "hiring_funnel.value": {
      "value": 43411
    }
  },
  {
    "hiring_funnel.metric": {
      "value": "Billingual Customer service"
    },
    "hiring_funnel.value": {
      "value": 43411
    }
  },
  {
    "hiring_funnel.metric": {
      "value": "Call center Representative"
    },
    "hiring_funnel.value": {
      "value": 43411
    }
  },
  {
    "hiring_funnel.metric": {
      "value": "Administrator"
    },
    "hiring_funnel.value": {
      "value": 43411
    }
  }
]

export const TABLE_CONFIG = {
  showTitle: true,
  title: "Top titles",
  columns: [
    {
      title: "Title",
      dataTargetKey: "hiring_funnel.metric",
      dataValueKey: "value",
    },
    {
      title: "# of job postings",
      dataTargetKey: "hiring_funnel.value",
      dataValueKey: "value",
      type: "number"
    },
  ],
}

export const PIECHART_CONFIG = {
  showTitle: true,
  title: "Posting duration breakdown",
  labelTargetKey: "publisher_analysis.publisher",
  labelValueKey: "value",
  valueTargetKey: "publisher_analysis.value",
  valueValueKey: "value",
  colors: ["#4FAD53", "#C7E473", "#FFCC69", "#ED8C8C", "#E74B4B"]
}

export const PIE_CHART_DATA = [
  {
    "publisher_analysis.publisher": {
      "value": "180 and above"
    },
    "publisher_analysis.value": {
      "value": 43
    }
  },
  {
    "publisher_analysis.publisher": {
      "value": "120 to 180 days"
    },
    "publisher_analysis.value": {
      "value": 4
    }
  },
  {
    "publisher_analysis.publisher": {
      "value": "90 to 120 days"
    },
    "publisher_analysis.value": {
      "value": 62
    }
  },
  {
    "publisher_analysis.publisher": {
      "value": "30 to 90 days"
    },
    "publisher_analysis.value": {
      "value": 8
    }
  },
  {
    "publisher_analysis.publisher": {
      "value": "< 30 days"
    },
    "publisher_analysis.value": {
      "value": 87
    }
  }
]

export const HIRING_DIFFICULTY_BREAKDOWN_CONFIG = {
  showTitle: true,
  title: "Hiring difficulty breakdown",
  titleTargetKey: "publisher_analysis.publisher",
  titleValueKey: "value",
  ratingTargetKey: "publisher_analysis.value",
  ratingValueKey: "value",
  descriptionTargetKey: "publisher_analysis.desc",
  descriptionValueKey: "value",
}

export const HIRING_DIFFICULTY_BREAKDOWN_DATA = [
  {
    "publisher_analysis.publisher": {
      "value": "Relative supply"
    },
    "publisher_analysis.value": {
      "value": "Moderate"
    },
    "publisher_analysis.desc": {
      "value": "84 candidates per opening"
    }
  },
  {
    "publisher_analysis.publisher": {
      "value": "Typical posting duration"
    },
    "publisher_analysis.value": {
      "value": "Average"
    },
    "publisher_analysis.desc": {
      "value": "84 days"
    }
  },
  {
    "publisher_analysis.publisher": {
      "value": "Your competition"
    },
    "publisher_analysis.value": {
      "value": "Decreasing"
    },
    "publisher_analysis.desc": {
      "value": "26% lower"
    }
  },
  {
    "publisher_analysis.publisher": {
      "value": "Competitive concentration"
    },
    "publisher_analysis.value": {
      "value": "Slightly dispersed"
    },
    "publisher_analysis.desc": {
      "value": "Mix of minor and major employers"
    }
  }
]

export const POSTING_DURATION_CONFIG = {
  title: "Posting duration",
  statIcon: "report",
  statTargetKey: "publisher_analysis.publisher",
  statValueKey: "value",
  plotTargetKey: "publisher_analysis.value",
  plotValueKey: "value"
}

export const POSTING_DURATION_DATA = [
  {
    "publisher_analysis.publisher": {
      "value": "59 days"
    },
    "publisher_analysis.value": {
      "value": 34
    },
  },
  {
    "publisher_analysis.publisher": {
      "value": "59 days"
    },
    "publisher_analysis.value": {
      "value": 12
    },
  },
  {
    "publisher_analysis.publisher": {
      "value": "59 days"
    },
    "publisher_analysis.value": {
      "value": 87
    },
  },
  {
    "publisher_analysis.publisher": {
      "value": "59 days"
    },
    "publisher_analysis.value": {
      "value": 2
    },
  },
  {
    "publisher_analysis.publisher": {
      "value": "59 days"
    },
    "publisher_analysis.value": {
      "value": 65
    },
  },
]

export const SUPPY_DEMAND_CONFIG = {
  showTitle: false,
  plotRatio: true,
  dateTargetKey: "job_count_and_stats.date",
  dateValueKey: "value",
  supplyTargetKey: "job_count_and_stats.clicks",
  supplyValueKey: "value",
  demandTargetKey: "job_count_and_stats.spend",
  demandValueKey: "value"
}

export const SUPPLY_DEMAND_DATA = [
  {
    "job_count_and_stats.date": {
      "value": "2024-04-01"
    },
    "job_count_and_stats.clicks": {
      "value": 10404,
      "rendered": "10,404"
    },
    "job_count_and_stats.applies": {
      "value": 132
    },
    "job_count_and_stats.hires": {
      "value": 0
    },
    "job_count_and_stats.sponsored_jobs_count": {
      "value": 484866,
      "rendered": "484,866"
    },
    "job_count_and_stats.CTA": {
      "value": 1.27,
      "rendered": "1.27%"
    },
    "job_count_and_stats.spend": {
      "value": 8849.32,
      "rendered": "8,849.32"
    },
    "job_count_and_stats.currency": {
      "value": "$"
    },
    "job_count_and_stats.total_jobs_count": {
      "value": 989613,
      "rendered": "989,613"
    }
  },
  {
    "job_count_and_stats.date": {
      "value": "2024-04-02"
    },
    "job_count_and_stats.clicks": {
      "value": 13081,
      "rendered": "13,081"
    },
    "job_count_and_stats.applies": {
      "value": 177
    },
    "job_count_and_stats.hires": {
      "value": 0
    },
    "job_count_and_stats.sponsored_jobs_count": {
      "value": 484885,
      "rendered": "484,885"
    },
    "job_count_and_stats.CTA": {
      "value": 1.35,
      "rendered": "1.35%"
    },
    "job_count_and_stats.spend": {
      "value": 10201.84,
      "rendered": "10,201.84"
    },
    "job_count_and_stats.currency": {
      "value": "$"
    },
    "job_count_and_stats.total_jobs_count": {
      "value": 989775,
      "rendered": "989,775"
    }
  },
  {
    "job_count_and_stats.date": {
      "value": "2024-04-03"
    },
    "job_count_and_stats.clicks": {
      "value": 18370,
      "rendered": "18,370"
    },
    "job_count_and_stats.applies": {
      "value": 260
    },
    "job_count_and_stats.hires": {
      "value": 0
    },
    "job_count_and_stats.sponsored_jobs_count": {
      "value": 485190,
      "rendered": "485,190"
    },
    "job_count_and_stats.CTA": {
      "value": 1.42,
      "rendered": "1.42%"
    },
    "job_count_and_stats.spend": {
      "value": 10537.54,
      "rendered": "10,537.54"
    },
    "job_count_and_stats.currency": {
      "value": "$"
    },
    "job_count_and_stats.total_jobs_count": {
      "value": 993116,
      "rendered": "993,116"
    }
  },
  {
    "job_count_and_stats.date": {
      "value": "2024-04-04"
    },
    "job_count_and_stats.clicks": {
      "value": 17171,
      "rendered": "17,171"
    },
    "job_count_and_stats.applies": {
      "value": 241
    },
    "job_count_and_stats.hires": {
      "value": 0
    },
    "job_count_and_stats.sponsored_jobs_count": {
      "value": 485133,
      "rendered": "485,133"
    },
    "job_count_and_stats.CTA": {
      "value": 1.4,
      "rendered": "1.40%"
    },
    "job_count_and_stats.spend": {
      "value": 11207.94,
      "rendered": "11,207.94"
    },
    "job_count_and_stats.currency": {
      "value": "$"
    },
    "job_count_and_stats.total_jobs_count": {
      "value": 993116,
      "rendered": "993,116"
    }
  },
  {
    "job_count_and_stats.date": {
      "value": "2024-04-05"
    },
    "job_count_and_stats.clicks": {
      "value": 9289,
      "rendered": "9,289"
    },
    "job_count_and_stats.applies": {
      "value": 188
    },
    "job_count_and_stats.hires": {
      "value": 0
    },
    "job_count_and_stats.sponsored_jobs_count": {
      "value": 485133,
      "rendered": "485,133"
    },
    "job_count_and_stats.CTA": {
      "value": 2.02,
      "rendered": "2.02%"
    },
    "job_count_and_stats.spend": {
      "value": 9504.86,
      "rendered": "9,504.86"
    },
    "job_count_and_stats.currency": {
      "value": "$"
    },
    "job_count_and_stats.total_jobs_count": {
      "value": 993116,
      "rendered": "993,116"
    }
  },
  {
    "job_count_and_stats.date": {
      "value": "2024-04-06"
    },
    "job_count_and_stats.clicks": {
      "value": 1938,
      "rendered": "1,938"
    },
    "job_count_and_stats.applies": {
      "value": 43
    },
    "job_count_and_stats.hires": {
      "value": 0
    },
    "job_count_and_stats.sponsored_jobs_count": {
      "value": 485134,
      "rendered": "485,134"
    },
    "job_count_and_stats.CTA": {
      "value": 2.22,
      "rendered": "2.22%"
    },
    "job_count_and_stats.spend": {
      "value": 1762.84,
      "rendered": "1,762.84"
    },
    "job_count_and_stats.currency": {
      "value": "$"
    },
    "job_count_and_stats.total_jobs_count": {
      "value": 993116,
      "rendered": "993,116"
    }
  }
]

export const BREAKUP_WIDGET_CONFIG = {
  showTitle: true,
  title: "Gender diversity"
}

export const HIRING_DIFFICULTY_WIDGET_CONFIG = {
  showTitle: true,
  title: "Hiring difficulty"
}

export const ESTIMATED_SALARY_WIDGET_CONFIG = {
  showTitle: true,
  title: "Estimated salary details"
}
