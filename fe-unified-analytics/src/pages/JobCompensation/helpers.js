import { LOOKER_KEYS_CONV } from "../../components/ViewMore/helpers"
import { DASHBOARD_MAP, DATE_OPTIONS, PROGRAMMATIC_IDENTIFIERS } from "../../constants/AppConstants"
import { getModel } from "../../utils/helpers"

export const BETA_TEXT = "We are improving the way to calculate jobs compensation. If you have any feedback to share, "

const getLookFilters = (filters, conversionMap = LOOKER_KEYS_CONV) => {
  const finalFilters = {}
  for (let [key, value] of Object.entries(filters)) {
    if (!!conversionMap[key]) {
      finalFilters[`filter_data.${conversionMap[key]}`] = value
    }
  }
  if (!filters['Date']) {
    const thisMonth = DATE_OPTIONS.find(item => item.key === 'this month');
    finalFilters[`filter_data.event_publisher_date`] = thisMonth.getDateFilterString();
  }
  return finalFilters
}

export const buildFilterPayload = ({ filters, models }) => {
  const payload = {
    model: getModel(models, PROGRAMMATIC_IDENTIFIERS.modelKey),
    view: "filter_data",
    fields: [
      "filter_data.attributes",
      "filter_data.attribute_group",
      "filter_data.attribute_label",
      "filter_data.sortBy"
    ],
    pivots: null,
    fill_fields: null,
    filters: {
      ...getLookFilters(filters),
      "filter_data.view_more_filter": DASHBOARD_MAP.jobCompensation.filterConfigKey
    },
    sorts: [
      "filter_data.sortBy",
      "filter_data.attributes"
    ],
    limit: "100",
    column_limit: "100",
    total: false,
    row_total: null,
    subtotals: null,
  }

  return payload
}








export const JOB_COMPENSATION_COMPARE_CONFIG = {
  "showTitle": true,
  "title": "Compensation by $$1",
  "optionSelection": false,
  "legends": true,
  "dimensionKey": "inbound_norm_jobs.selected_dimension",
  "dataColumns": [
    {
      "name": "Paying more than market",
      "color": "#64B4F6",
      "key": "inbound_norm_jobs.paying_more_than_market"
    },
    {
      "name": "Normal range",
      "color": "#87C88C",
      "key": "inbound_norm_jobs.paying_in_range_of_market"
    },
    {
      "name": "Paying less than market",
      "color": "#F8B788",
      "key": "inbound_norm_jobs.paying_less_than_market"
    },
    {
      "name": "No salary data",
      "color": "#DBDBDB",
      "key": "inbound_norm_jobs.jobs_without_salary_data"
    }
  ],
  "viewMore": false,
  "xAxisKey": "inbound_norm_jobs.selected_dimension",
  "xAxisKeyType": "string",
  "yAxisTitle": "% of jobs",
  "lookerFilters": [
    {
      "key": "entity",
      "filterTargetKey": "inbound_norm_jobs.select_dimension",
      "filterValueKey": "value"
    }
  ]
}

export const PUBLISHER_ANALYSIS_CONFIG = {
  "showTitle": true,
  "title": "Compensation vs Performance",
  "viewMore": false,
  "multipleDropdowns": true,
  "publisherTargetKey": "publisher_analysis.publisher",
  "publisherValueKey": "value",
  "optionSelection": true,
  "addTotalRowInData": true,
  "isJobPerformancePieChart": true,
  "jobCountKey": "inbound_norm_jobs_and_stats.count",
  "valueKey2": "value2",
  "dimensionKey": "inbound_norm_jobs_and_stats.selected_dimension",
  "filterTargetKey": "inbound_norm_jobs_and_stats.select_dimension",
  "filterValueKey": "value",
  "legends": [
    {
      "name": "Paying more than market",
      "color": "#64B4F6",
      "key": "inbound_norm_jobs_and_stats.paying_more_than_market"
    },
    {
      "name": "Normal range",
      "color": "#87C88C",
      "key": "inbound_norm_jobs_and_stats.paying_in_range_of_market"
    },
    {
      "name": "Paying less than market",
      "color": "#F8B788",
      "key": "inbound_norm_jobs_and_stats.paying_less_than_market"
    },
    {
      "name": "No salary data",
      "color": "#DBDBDB",
      "key": "inbound_norm_jobs_and_stats.jobs_without_salary_data"
    }
  ],
  "isInitialDropdown": true,
  "selectAllOptionNames": {
    "Category": "All Categories",
    "City": "All Cities",
    "Country": "All Countries",
    "State": "All States",
    "Campaign": "All Campaigns",
    "Job group": "All Job Groups"
  },
  "options": [
    {
      "key": "inbound_norm_jobs_and_stats.CPA",
      "label": "CPA",
      "display": "CPA"
    },
    {
      "key": "inbound_norm_jobs_and_stats.CPC",
      "label": "CPC",
      "display": "CPC"
    },
    {
      "key": "inbound_norm_jobs_and_stats.CTA",
      "label": "CTA%",
      "display": "CTA%"
    }
  ]
}

export const TABLE_CONFIG = {
  "pagination": false,
  "fillEmptyRows": true,
  "maxRows": 8,
  "dynamicColumns": true,
  "dynamicRows": false,
  "currencyTargetKey": "inbound_norm_jobs.currency",
  "currencyValueKey": "value",
  "columns": [
    {
      "title": "Job title",
      "dataTargetKey": "inbound_norm_jobs.job_title",
      "dataValueKey": "value"
    },
    {
      "title": "$$1",
      "dataTargetKey": "inbound_norm_jobs.selected_dimension",
      "dataValueKey": "value"
    },
    {
      "title": "Compensation",
      "dataTargetKey": "inbound_norm_jobs.avg_compensation",
      "dataValueKey": "value",
      "type": "annualCompensation"
    },
    {
      "title": "Median Market rate",
      "dataTargetKey": "inbound_norm_jobs.avg_median_market_rate",
      "dataValueKey": "value",
      "type": "annualCompensation"
    },
    {
      "title": "Difference from median",
      "dataTargetKey": "inbound_norm_jobs.difference_from_median",
      "dataValueKey": "rendered",
      "type": "compensationDifference"
    },
    {
      "title": "Distribution",
      "type": "link",
      "dataTargetKey": "inbound_norm_jobs.avg_compensation",
      "dataValueKey": "value"
    }
  ],
  "lookerFilters": [
    {
      "name": "inbound_norm_jobs.select_dimension"
    }
  ],
  "search": true,
  "searchPlaceholder": "Search by ",
  "searchFields": [
    {
      "dataTargetKey": "inbound_norm_jobs.job_title",
      "dataValueKey": "value",
      "title": "Job Title"
    }
  ]
}

export const JOB_COMPENSATION_COMPARE_DATA = [
  {
    "inbound_norm_jobs.selected_dimension": {
      "value": "Retail"
    },
    "inbound_norm_jobs.jobs_without_salary_data": {
      "value": 1
    },
    "inbound_norm_jobs.paying_in_range_of_market": {
      "value": 151
    },
    "inbound_norm_jobs.paying_less_than_market": {
      "value": 0
    },
    "inbound_norm_jobs.paying_more_than_market": {
      "value": 2
    }
  },
  {
    "inbound_norm_jobs.selected_dimension": {
      "value": "Sales and Service"
    },
    "inbound_norm_jobs.jobs_without_salary_data": {
      "value": 4
    },
    "inbound_norm_jobs.paying_in_range_of_market": {
      "value": 5
    },
    "inbound_norm_jobs.paying_less_than_market": {
      "value": 0
    },
    "inbound_norm_jobs.paying_more_than_market": {
      "value": 0
    }
  }
]

export const PUBLISHER_ANALYSIS_DATA = [
  {
    "inbound_norm_jobs_and_stats.selected_dimension": {
      "value": "Sales and Service"
    },
    "inbound_norm_jobs_and_stats.currency": {
      "No salary data": {
        "value": "₹"
      },
      "Normal range": {
        "value": "₹"
      },
      "Paying more than market": {
        "value": null,
        "filterable_value": "NULL"
      }
    },
    "inbound_norm_jobs_and_stats.count": {
      "No salary data": {
        "value": 4
      },
      "Normal range": {
        "value": 5
      },
      "Paying more than market": {
        "value": null,
        "filterable_value": "NULL"
      }
    },
    "inbound_norm_jobs_and_stats.CPA": {
      "No salary data": {
        "value": 0,
        "filterable_value": "0.0"
      },
      "Normal range": {
        "value": 0,
        "filterable_value": "0.0"
      },
      "Paying more than market": {
        "value": null,
        "filterable_value": "NULL"
      }
    },
    "inbound_norm_jobs_and_stats.CPC": {
      "No salary data": {
        "value": 256.28
      },
      "Normal range": {
        "value": 272.41
      },
      "Paying more than market": {
        "value": null,
        "filterable_value": "NULL"
      }
    },
    "inbound_norm_jobs_and_stats.CTA": {
      "No salary data": {
        "value": 0,
        "rendered": "0.00%",
        "filterable_value": "0.0"
      },
      "Normal range": {
        "value": 0,
        "rendered": "0.00%",
        "filterable_value": "0.0"
      },
      "Paying more than market": {
        "value": null,
        "filterable_value": "NULL"
      }
    }
  },
  {
    "inbound_norm_jobs_and_stats.selected_dimension": {
      "value": "Retail"
    },
    "inbound_norm_jobs_and_stats.currency": {
      "No salary data": {
        "value": "₹"
      },
      "Normal range": {
        "value": "₹"
      },
      "Paying more than market": {
        "value": "₹"
      }
    },
    "inbound_norm_jobs_and_stats.count": {
      "No salary data": {
        "value": 1
      },
      "Normal range": {
        "value": 151
      },
      "Paying more than market": {
        "value": 6
      }
    },
    "inbound_norm_jobs_and_stats.CPA": {
      "No salary data": {
        "value": 0,
        "filterable_value": "0.0"
      },
      "Normal range": {
        "value": 0,
        "filterable_value": "0.0"
      },
      "Paying more than market": {
        "value": 0,
        "filterable_value": "0.0"
      }
    },
    "inbound_norm_jobs_and_stats.CPC": {
      "No salary data": {
        "value": 0,
        "filterable_value": "0.0"
      },
      "Normal range": {
        "value": 528.66
      },
      "Paying more than market": {
        "value": 495.66
      }
    },
    "inbound_norm_jobs_and_stats.CTA": {
      "No salary data": {
        "value": 0,
        "rendered": "0.00%",
        "filterable_value": "0.0"
      },
      "Normal range": {
        "value": 0,
        "rendered": "0.00%",
        "filterable_value": "0.0"
      },
      "Paying more than market": {
        "value": 0,
        "rendered": "0.00%",
        "filterable_value": "0.0"
      }
    }
  }
]

export const TABLE_DATA = [
  {
    "inbound_norm_jobs.job_id": {
      "value": "f351b7708ffe6ab8dd7fe39dedd054f5"
    },
    "inbound_norm_jobs.job_title": {
      "value": "Customer Sales and Service Representative"
    },
    "inbound_norm_jobs.selected_dimension": {
      "value": "Sales and Service"
    },
    "inbound_norm_jobs.avg_compensation": {
      "value": 7647344.202784001,
      "rendered": "7,647,344"
    },
    "inbound_norm_jobs.avg_median_market_rate": {
      "value": 5218300.602240001,
      "rendered": "5,218,301"
    },
    "inbound_norm_jobs.avg_min_market_rate": {
      "value": 3580733.5005200002,
      "rendered": "3,580,734"
    },
    "inbound_norm_jobs.difference_from_median": {
      "value": 0.46548556430446186,
      "rendered": "47%"
    },
    "inbound_norm_jobs.avg_max_market_rate": {
      "value": 7241076.90196,
      "rendered": "7,241,077"
    },
    "inbound_norm_jobs.avg_compensation_sort": {
      "value": 7647344.202784001,
      "rendered": "7,647,344.202784001"
    },
    "inbound_norm_jobs.currency": {
      "value": "₹"
    }
  },
  {
    "inbound_norm_jobs.job_id": {
      "value": "72a5d7ca78dc1de9f2aff2f471323a70"
    },
    "inbound_norm_jobs.job_title": {
      "value": "Customer Sales and Service Representative"
    },
    "inbound_norm_jobs.selected_dimension": {
      "value": "Sales and Service"
    },
    "inbound_norm_jobs.avg_compensation": {
      "value": 7647344.202784001,
      "rendered": "7,647,344"
    },
    "inbound_norm_jobs.avg_median_market_rate": {
      "value": 5220868.66356,
      "rendered": "5,220,869"
    },
    "inbound_norm_jobs.avg_min_market_rate": {
      "value": 3367584.4109600005,
      "rendered": "3,367,584"
    },
    "inbound_norm_jobs.difference_from_median": {
      "value": 0.4647647155271357,
      "rendered": "46%"
    },
    "inbound_norm_jobs.avg_max_market_rate": {
      "value": 7148626.694440001,
      "rendered": "7,148,627"
    },
    "inbound_norm_jobs.avg_compensation_sort": {
      "value": 7647344.202784001,
      "rendered": "7,647,344.202784001"
    },
    "inbound_norm_jobs.currency": {
      "value": "₹"
    }
  },
  {
    "inbound_norm_jobs.job_id": {
      "value": "a140a51306701ef2d08dc14e3b43fcfa"
    },
    "inbound_norm_jobs.job_title": {
      "value": "Customer Sales and Service Representative"
    },
    "inbound_norm_jobs.selected_dimension": {
      "value": "Sales and Service"
    },
    "inbound_norm_jobs.avg_compensation": {
      "value": 7647344.202784001,
      "rendered": "7,647,344"
    },
    "inbound_norm_jobs.avg_median_market_rate": {
      "value": 5220868.66356,
      "rendered": "5,220,869"
    },
    "inbound_norm_jobs.avg_min_market_rate": {
      "value": 3367584.4109600005,
      "rendered": "3,367,584"
    },
    "inbound_norm_jobs.difference_from_median": {
      "value": 0.4647647155271357,
      "rendered": "46%"
    },
    "inbound_norm_jobs.avg_max_market_rate": {
      "value": 7148626.694440001,
      "rendered": "7,148,627"
    },
    "inbound_norm_jobs.avg_compensation_sort": {
      "value": 7647344.202784001,
      "rendered": "7,647,344.202784001"
    },
    "inbound_norm_jobs.currency": {
      "value": "₹"
    }
  },
  {
    "inbound_norm_jobs.job_id": {
      "value": "13d4ef3d0414400a0eef8bbd7d034e78"
    },
    "inbound_norm_jobs.job_title": {
      "value": "Customer Sales and Service Representative"
    },
    "inbound_norm_jobs.selected_dimension": {
      "value": "Sales and Service"
    },
    "inbound_norm_jobs.avg_compensation": {
      "value": 7647344.202784001,
      "rendered": "7,647,344"
    },
    "inbound_norm_jobs.avg_median_market_rate": {
      "value": 6391904.625480001,
      "rendered": "6,391,905"
    },
    "inbound_norm_jobs.avg_min_market_rate": {
      "value": 4312630.976720001,
      "rendered": "4,312,631"
    },
    "inbound_norm_jobs.difference_from_median": {
      "value": 0.19641087451453057,
      "rendered": "20%"
    },
    "inbound_norm_jobs.avg_max_market_rate": {
      "value": 9025023.498920001,
      "rendered": "9,025,023"
    },
    "inbound_norm_jobs.avg_compensation_sort": {
      "value": 7647344.202784001,
      "rendered": "7,647,344.202784001"
    },
    "inbound_norm_jobs.currency": {
      "value": "₹"
    }
  },
  {
    "inbound_norm_jobs.job_id": {
      "value": "79562013a8593836cf41aca9e7b9c894"
    },
    "inbound_norm_jobs.job_title": {
      "value": "Customer Sales and Service Representative"
    },
    "inbound_norm_jobs.selected_dimension": {
      "value": "Sales and Service"
    },
    "inbound_norm_jobs.avg_compensation": {
      "value": 6968519.993864,
      "rendered": "6,968,520"
    },
    "inbound_norm_jobs.avg_median_market_rate": {
      "value": 5264525.706,
      "rendered": "5,264,526"
    },
    "inbound_norm_jobs.avg_min_market_rate": {
      "value": 3745945.4454400004,
      "rendered": "3,745,945"
    },
    "inbound_norm_jobs.difference_from_median": {
      "value": 0.3236747967479674,
      "rendered": "32%"
    },
    "inbound_norm_jobs.avg_max_market_rate": {
      "value": 9056696.2552,
      "rendered": "9,056,696"
    },
    "inbound_norm_jobs.avg_compensation_sort": {
      "value": 6968519.993864,
      "rendered": "6,968,519.993864"
    },
    "inbound_norm_jobs.currency": {
      "value": "₹"
    }
  },
  {
    "inbound_norm_jobs.job_id": {
      "value": "bef7209159dad1d3cfb9823f14426f8d"
    },
    "inbound_norm_jobs.job_title": {
      "value": "Retail Sales Associate"
    },
    "inbound_norm_jobs.selected_dimension": {
      "value": "Retail"
    },
    "inbound_norm_jobs.avg_compensation": {
      "value": 5130680.71,
      "rendered": "5,130,681"
    },
    "inbound_norm_jobs.avg_median_market_rate": {
      "value": 3023623.1913,
      "rendered": "3,023,623"
    },
    "inbound_norm_jobs.avg_min_market_rate": {
      "value": 2724478.4177,
      "rendered": "2,724,478"
    },
    "inbound_norm_jobs.difference_from_median": {
      "value": 0.6968651136036813,
      "rendered": "70%"
    },
    "inbound_norm_jobs.avg_max_market_rate": {
      "value": 3589737.2832,
      "rendered": "3,589,737"
    },
    "inbound_norm_jobs.avg_compensation_sort": {
      "value": 5130680.71,
      "rendered": "5,130,680.71"
    },
    "inbound_norm_jobs.currency": {
      "value": "₹"
    }
  },
  {
    "inbound_norm_jobs.job_id": {
      "value": "fd269ce1383a74030c10fe982f42ae63"
    },
    "inbound_norm_jobs.job_title": {
      "value": "Retail Sales Associate"
    },
    "inbound_norm_jobs.selected_dimension": {
      "value": "Retail"
    },
    "inbound_norm_jobs.avg_compensation": {
      "value": 5050520.596000001,
      "rendered": "5,050,521"
    },
    "inbound_norm_jobs.avg_median_market_rate": {
      "value": 2976383.0698800003,
      "rendered": "2,976,383"
    },
    "inbound_norm_jobs.avg_min_market_rate": {
      "value": 2681912.0385200004,
      "rendered": "2,681,912"
    },
    "inbound_norm_jobs.difference_from_median": {
      "value": 0.6968651136036814,
      "rendered": "70%"
    },
    "inbound_norm_jobs.avg_max_market_rate": {
      "value": 3533652.3763200003,
      "rendered": "3,533,652"
    },
    "inbound_norm_jobs.avg_compensation_sort": {
      "value": 5050520.596000001,
      "rendered": "5,050,520.596000001"
    },
    "inbound_norm_jobs.currency": {
      "value": "₹"
    }
  },
  {
    "inbound_norm_jobs.job_id": {
      "value": "fbd79ac7f394744cc684396dd81b068e"
    },
    "inbound_norm_jobs.job_title": {
      "value": "Retail Sales Associate"
    },
    "inbound_norm_jobs.selected_dimension": {
      "value": "Retail"
    },
    "inbound_norm_jobs.avg_compensation": {
      "value": 5050520.596000001,
      "rendered": "5,050,521"
    },
    "inbound_norm_jobs.avg_median_market_rate": {
      "value": 2519268.15492,
      "rendered": "2,519,268"
    },
    "inbound_norm_jobs.avg_min_market_rate": {
      "value": 2176859.97892,
      "rendered": "2,176,860"
    },
    "inbound_norm_jobs.difference_from_median": {
      "value": 1.0047570506286105,
      "rendered": "100%"
    },
    "inbound_norm_jobs.avg_max_market_rate": {
      "value": 3050856.84816,
      "rendered": "3,050,857"
    },
    "inbound_norm_jobs.avg_compensation_sort": {
      "value": 5050520.596000001,
      "rendered": "5,050,520.596000001"
    },
    "inbound_norm_jobs.currency": {
      "value": "₹"
    }
  },
  {
    "inbound_norm_jobs.job_id": {
      "value": "7bdffbc06a9ddb3e7c5963e2200273a5"
    },
    "inbound_norm_jobs.job_title": {
      "value": "Retail Sales Associate"
    },
    "inbound_norm_jobs.selected_dimension": {
      "value": "Retail"
    },
    "inbound_norm_jobs.avg_compensation": {
      "value": 5050520.596000001,
      "rendered": "5,050,521"
    },
    "inbound_norm_jobs.avg_median_market_rate": {
      "value": 2519268.15492,
      "rendered": "2,519,268"
    },
    "inbound_norm_jobs.avg_min_market_rate": {
      "value": 2176859.97892,
      "rendered": "2,176,860"
    },
    "inbound_norm_jobs.difference_from_median": {
      "value": 1.0047570506286105,
      "rendered": "100%"
    },
    "inbound_norm_jobs.avg_max_market_rate": {
      "value": 3050856.84816,
      "rendered": "3,050,857"
    },
    "inbound_norm_jobs.avg_compensation_sort": {
      "value": 5050520.596000001,
      "rendered": "5,050,520.596000001"
    },
    "inbound_norm_jobs.currency": {
      "value": "₹"
    }
  },
  {
    "inbound_norm_jobs.job_id": {
      "value": "1c5eb2b8231091d07654605e4b8c82d3"
    },
    "inbound_norm_jobs.job_title": {
      "value": "Retail Sales Associate Spanish Bilingual"
    },
    "inbound_norm_jobs.selected_dimension": {
      "value": "Retail"
    },
    "inbound_norm_jobs.avg_compensation": {
      "value": 5050520.596000001,
      "rendered": "5,050,521"
    },
    "inbound_norm_jobs.avg_median_market_rate": {
      "value": 2522692.23668,
      "rendered": "2,522,692"
    },
    "inbound_norm_jobs.avg_min_market_rate": {
      "value": 2170867.8358400003,
      "rendered": "2,170,868"
    },
    "inbound_norm_jobs.difference_from_median": {
      "value": 1.0020359687818123,
      "rendered": "100%"
    },
    "inbound_norm_jobs.avg_max_market_rate": {
      "value": 3039728.58244,
      "rendered": "3,039,729"
    },
    "inbound_norm_jobs.avg_compensation_sort": {
      "value": 5050520.596000001,
      "rendered": "5,050,520.596000001"
    },
    "inbound_norm_jobs.currency": {
      "value": "₹"
    }
  },
  {
    "inbound_norm_jobs.job_id": {
      "value": "70898c0c75a3f9af1f7f2362633c3fd8"
    },
    "inbound_norm_jobs.job_title": {
      "value": "Retail Sales Associate Spanish Bilingual"
    },
    "inbound_norm_jobs.selected_dimension": {
      "value": "Retail"
    },
    "inbound_norm_jobs.avg_compensation": {
      "value": 5050520.596000001,
      "rendered": "5,050,521"
    },
    "inbound_norm_jobs.avg_median_market_rate": {
      "value": 2508139.8892,
      "rendered": "2,508,140"
    },
    "inbound_norm_jobs.avg_min_market_rate": {
      "value": 2194836.40816,
      "rendered": "2,194,836"
    },
    "inbound_norm_jobs.difference_from_median": {
      "value": 1.013651877133106,
      "rendered": "101%"
    },
    "inbound_norm_jobs.avg_max_market_rate": {
      "value": 3091089.80884,
      "rendered": "3,091,090"
    },
    "inbound_norm_jobs.avg_compensation_sort": {
      "value": 5050520.596000001,
      "rendered": "5,050,520.596000001"
    },
    "inbound_norm_jobs.currency": {
      "value": "₹"
    }
  },
  {
    "inbound_norm_jobs.job_id": {
      "value": "7c2ab30d0bb0ccaad30f8977f93b44b5"
    },
    "inbound_norm_jobs.job_title": {
      "value": "Retail Sales Associate Spanish Bilingual"
    },
    "inbound_norm_jobs.selected_dimension": {
      "value": "Retail"
    },
    "inbound_norm_jobs.avg_compensation": {
      "value": 5050520.596000001,
      "rendered": "5,050,521"
    },
    "inbound_norm_jobs.avg_median_market_rate": {
      "value": 2522692.23668,
      "rendered": "2,522,692"
    },
    "inbound_norm_jobs.avg_min_market_rate": {
      "value": 2170867.8358400003,
      "rendered": "2,170,868"
    },
    "inbound_norm_jobs.difference_from_median": {
      "value": 1.0020359687818123,
      "rendered": "100%"
    },
    "inbound_norm_jobs.avg_max_market_rate": {
      "value": 3039728.58244,
      "rendered": "3,039,729"
    },
    "inbound_norm_jobs.avg_compensation_sort": {
      "value": 5050520.596000001,
      "rendered": "5,050,520.596000001"
    },
    "inbound_norm_jobs.currency": {
      "value": "₹"
    }
  },
  {
    "inbound_norm_jobs.job_id": {
      "value": "cf494491a78c5706eab237b8d39a97aa"
    },
    "inbound_norm_jobs.job_title": {
      "value": "Retail Sales Associate Bilingual"
    },
    "inbound_norm_jobs.selected_dimension": {
      "value": "Retail"
    },
    "inbound_norm_jobs.avg_compensation": {
      "value": 5050520.596000001,
      "rendered": "5,050,521"
    },
    "inbound_norm_jobs.avg_median_market_rate": {
      "value": 2519268.15492,
      "rendered": "2,519,268"
    },
    "inbound_norm_jobs.avg_min_market_rate": {
      "value": 2259037.9411600004,
      "rendered": "2,259,038"
    },
    "inbound_norm_jobs.difference_from_median": {
      "value": 1.0047570506286105,
      "rendered": "100%"
    },
    "inbound_norm_jobs.avg_max_market_rate": {
      "value": 2868524.49444,
      "rendered": "2,868,524"
    },
    "inbound_norm_jobs.avg_compensation_sort": {
      "value": 5050520.596000001,
      "rendered": "5,050,520.596000001"
    },
    "inbound_norm_jobs.currency": {
      "value": "₹"
    }
  },
  {
    "inbound_norm_jobs.job_id": {
      "value": "2389c5dcd90304ec4f6d83585ae63b08"
    },
    "inbound_norm_jobs.job_title": {
      "value": "Retail Sales Associate"
    },
    "inbound_norm_jobs.selected_dimension": {
      "value": "Retail"
    },
    "inbound_norm_jobs.avg_compensation": {
      "value": 5050520.596000001,
      "rendered": "5,050,521"
    },
    "inbound_norm_jobs.avg_median_market_rate": {
      "value": 2507283.86876,
      "rendered": "2,507,284"
    },
    "inbound_norm_jobs.avg_min_market_rate": {
      "value": 2074993.5465600002,
      "rendered": "2,074,994"
    },
    "inbound_norm_jobs.difference_from_median": {
      "value": 1.0143393649709802,
      "rendered": "101%"
    },
    "inbound_norm_jobs.avg_max_market_rate": {
      "value": 2989223.37648,
      "rendered": "2,989,223"
    },
    "inbound_norm_jobs.avg_compensation_sort": {
      "value": 5050520.596000001,
      "rendered": "5,050,520.596000001"
    },
    "inbound_norm_jobs.currency": {
      "value": "₹"
    }
  },
  {
    "inbound_norm_jobs.job_id": {
      "value": "88966865a9e3aec528f772bc5b97b395"
    },
    "inbound_norm_jobs.job_title": {
      "value": "Retail Sales Associate"
    },
    "inbound_norm_jobs.selected_dimension": {
      "value": "Retail"
    },
    "inbound_norm_jobs.avg_compensation": {
      "value": 5050520.596000001,
      "rendered": "5,050,521"
    },
    "inbound_norm_jobs.avg_median_market_rate": {
      "value": 2519268.15492,
      "rendered": "2,519,268"
    },
    "inbound_norm_jobs.avg_min_market_rate": {
      "value": 2176859.97892,
      "rendered": "2,176,860"
    },
    "inbound_norm_jobs.difference_from_median": {
      "value": 1.0047570506286105,
      "rendered": "100%"
    },
    "inbound_norm_jobs.avg_max_market_rate": {
      "value": 3050856.84816,
      "rendered": "3,050,857"
    },
    "inbound_norm_jobs.avg_compensation_sort": {
      "value": 5050520.596000001,
      "rendered": "5,050,520.596000001"
    },
    "inbound_norm_jobs.currency": {
      "value": "₹"
    }
  },
  {
    "inbound_norm_jobs.job_id": {
      "value": "872497f05ba68ece934dc0f01fabcc9b"
    },
    "inbound_norm_jobs.job_title": {
      "value": "Retail Sales Associate Spanish Bilingual"
    },
    "inbound_norm_jobs.selected_dimension": {
      "value": "Retail"
    },
    "inbound_norm_jobs.avg_compensation": {
      "value": 5050520.596000001,
      "rendered": "5,050,521"
    },
    "inbound_norm_jobs.avg_median_market_rate": {
      "value": 2654519.38444,
      "rendered": "2,654,519"
    },
    "inbound_norm_jobs.avg_min_market_rate": {
      "value": 2096394.05756,
      "rendered": "2,096,394"
    },
    "inbound_norm_jobs.difference_from_median": {
      "value": 0.9026120606256048,
      "rendered": "90%"
    },
    "inbound_norm_jobs.avg_max_market_rate": {
      "value": 3372720.5336,
      "rendered": "3,372,721"
    },
    "inbound_norm_jobs.avg_compensation_sort": {
      "value": 5050520.596000001,
      "rendered": "5,050,520.596000001"
    },
    "inbound_norm_jobs.currency": {
      "value": "₹"
    }
  },
  {
    "inbound_norm_jobs.job_id": {
      "value": "12daba6020c8c649f999a0f9e29ba0cb"
    },
    "inbound_norm_jobs.job_title": {
      "value": "Retail Sales Associate"
    },
    "inbound_norm_jobs.selected_dimension": {
      "value": "Retail"
    },
    "inbound_norm_jobs.avg_compensation": {
      "value": 5050520.596000001,
      "rendered": "5,050,521"
    },
    "inbound_norm_jobs.avg_median_market_rate": {
      "value": 2519268.15492,
      "rendered": "2,519,268"
    },
    "inbound_norm_jobs.avg_min_market_rate": {
      "value": 2176859.97892,
      "rendered": "2,176,860"
    },
    "inbound_norm_jobs.difference_from_median": {
      "value": 1.0047570506286105,
      "rendered": "100%"
    },
    "inbound_norm_jobs.avg_max_market_rate": {
      "value": 3050856.84816,
      "rendered": "3,050,857"
    },
    "inbound_norm_jobs.avg_compensation_sort": {
      "value": 5050520.596000001,
      "rendered": "5,050,520.596000001"
    },
    "inbound_norm_jobs.currency": {
      "value": "₹"
    }
  },
  {
    "inbound_norm_jobs.job_id": {
      "value": "3794df65ecbc95054123434c85bd7c0f"
    },
    "inbound_norm_jobs.job_title": {
      "value": "Retail Sales Associate"
    },
    "inbound_norm_jobs.selected_dimension": {
      "value": "Retail"
    },
    "inbound_norm_jobs.avg_compensation": {
      "value": 5050520.596000001,
      "rendered": "5,050,521"
    },
    "inbound_norm_jobs.avg_median_market_rate": {
      "value": 2976383.0698800003,
      "rendered": "2,976,383"
    },
    "inbound_norm_jobs.avg_min_market_rate": {
      "value": 2681912.0385200004,
      "rendered": "2,681,912"
    },
    "inbound_norm_jobs.difference_from_median": {
      "value": 0.6968651136036814,
      "rendered": "70%"
    },
    "inbound_norm_jobs.avg_max_market_rate": {
      "value": 3533652.3763200003,
      "rendered": "3,533,652"
    },
    "inbound_norm_jobs.avg_compensation_sort": {
      "value": 5050520.596000001,
      "rendered": "5,050,520.596000001"
    },
    "inbound_norm_jobs.currency": {
      "value": "₹"
    }
  },
  {
    "inbound_norm_jobs.job_id": {
      "value": "cbaad07a08c8c24731b431b2d765db7a"
    },
    "inbound_norm_jobs.job_title": {
      "value": "Retail Sales Associate - $5000 Relocation Assistance Available",
      "filterable_value": "\"Retail Sales Associate - $5000 Relocation Assistance Available\""
    },
    "inbound_norm_jobs.selected_dimension": {
      "value": "Retail"
    },
    "inbound_norm_jobs.avg_compensation": {
      "value": 5050520.596000001,
      "rendered": "5,050,521"
    },
    "inbound_norm_jobs.avg_median_market_rate": {
      "value": 2848836.0243200003,
      "rendered": "2,848,836"
    },
    "inbound_norm_jobs.avg_min_market_rate": {
      "value": 2549228.87032,
      "rendered": "2,549,229"
    },
    "inbound_norm_jobs.difference_from_median": {
      "value": 0.7728365384615385,
      "rendered": "77%"
    },
    "inbound_norm_jobs.avg_max_market_rate": {
      "value": 3207508.58868,
      "rendered": "3,207,509"
    },
    "inbound_norm_jobs.avg_compensation_sort": {
      "value": 5050520.596000001,
      "rendered": "5,050,520.596000001"
    },
    "inbound_norm_jobs.currency": {
      "value": "₹"
    }
  },
  {
    "inbound_norm_jobs.job_id": {
      "value": "9b77411c51e7c89faf068c68aa13ba66"
    },
    "inbound_norm_jobs.job_title": {
      "value": "Retail Sales Associate"
    },
    "inbound_norm_jobs.selected_dimension": {
      "value": "Retail"
    },
    "inbound_norm_jobs.avg_compensation": {
      "value": 5050520.596000001,
      "rendered": "5,050,521"
    },
    "inbound_norm_jobs.avg_median_market_rate": {
      "value": 2519268.15492,
      "rendered": "2,519,268"
    },
    "inbound_norm_jobs.avg_min_market_rate": {
      "value": 2176859.97892,
      "rendered": "2,176,860"
    },
    "inbound_norm_jobs.difference_from_median": {
      "value": 1.0047570506286105,
      "rendered": "100%"
    },
    "inbound_norm_jobs.avg_max_market_rate": {
      "value": 3050856.84816,
      "rendered": "3,050,857"
    },
    "inbound_norm_jobs.avg_compensation_sort": {
      "value": 5050520.596000001,
      "rendered": "5,050,520.596000001"
    },
    "inbound_norm_jobs.currency": {
      "value": "₹"
    }
  },
  {
    "inbound_norm_jobs.job_id": {
      "value": "5524dd8d20dba9739e65803733ec330c"
    },
    "inbound_norm_jobs.job_title": {
      "value": "Retail Sales Associate"
    },
    "inbound_norm_jobs.selected_dimension": {
      "value": "Retail"
    },
    "inbound_norm_jobs.avg_compensation": {
      "value": 5050520.596000001,
      "rendered": "5,050,521"
    },
    "inbound_norm_jobs.avg_median_market_rate": {
      "value": 2670783.7728000004,
      "rendered": "2,670,784"
    },
    "inbound_norm_jobs.avg_min_market_rate": {
      "value": 2474755.09204,
      "rendered": "2,474,755"
    },
    "inbound_norm_jobs.difference_from_median": {
      "value": 0.8910256410256411,
      "rendered": "89%"
    },
    "inbound_norm_jobs.avg_max_market_rate": {
      "value": 3103074.095,
      "rendered": "3,103,074"
    },
    "inbound_norm_jobs.avg_compensation_sort": {
      "value": 5050520.596000001,
      "rendered": "5,050,520.596000001"
    },
    "inbound_norm_jobs.currency": {
      "value": "₹"
    }
  },
  {
    "inbound_norm_jobs.job_id": {
      "value": "a22830258105eeaf15674ddfc3dc6d57"
    },
    "inbound_norm_jobs.job_title": {
      "value": "Retail Sales Associate"
    },
    "inbound_norm_jobs.selected_dimension": {
      "value": "Retail"
    },
    "inbound_norm_jobs.avg_compensation": {
      "value": 5050520.596000001,
      "rendered": "5,050,521"
    },
    "inbound_norm_jobs.avg_median_market_rate": {
      "value": 2519268.15492,
      "rendered": "2,519,268"
    },
    "inbound_norm_jobs.avg_min_market_rate": {
      "value": 2176859.97892,
      "rendered": "2,176,860"
    },
    "inbound_norm_jobs.difference_from_median": {
      "value": 1.0047570506286105,
      "rendered": "100%"
    },
    "inbound_norm_jobs.avg_max_market_rate": {
      "value": 3050856.84816,
      "rendered": "3,050,857"
    },
    "inbound_norm_jobs.avg_compensation_sort": {
      "value": 5050520.596000001,
      "rendered": "5,050,520.596000001"
    },
    "inbound_norm_jobs.currency": {
      "value": "₹"
    }
  },
  {
    "inbound_norm_jobs.job_id": {
      "value": "9fd846ebe00bf9358c3b47484be37178"
    },
    "inbound_norm_jobs.job_title": {
      "value": "Retail Sales Associate Bilingual Spanish"
    },
    "inbound_norm_jobs.selected_dimension": {
      "value": "Retail"
    },
    "inbound_norm_jobs.avg_compensation": {
      "value": 5050520.596000001,
      "rendered": "5,050,521"
    },
    "inbound_norm_jobs.avg_median_market_rate": {
      "value": 2230789.26664,
      "rendered": "2,230,789"
    },
    "inbound_norm_jobs.avg_min_market_rate": {
      "value": 1814763.3328000002,
      "rendered": "1,814,763"
    },
    "inbound_norm_jobs.difference_from_median": {
      "value": 1.2640061396776672,
      "rendered": "126%"
    },
    "inbound_norm_jobs.avg_max_market_rate": {
      "value": 2621990.60772,
      "rendered": "2,621,991"
    },
    "inbound_norm_jobs.avg_compensation_sort": {
      "value": 5050520.596000001,
      "rendered": "5,050,520.596000001"
    },
    "inbound_norm_jobs.currency": {
      "value": "₹"
    }
  },
  {
    "inbound_norm_jobs.job_id": {
      "value": "19dc8bbe3ded39342dea38dc7217d28c"
    },
    "inbound_norm_jobs.job_title": {
      "value": "Retail Sales Associate"
    },
    "inbound_norm_jobs.selected_dimension": {
      "value": "Retail"
    },
    "inbound_norm_jobs.avg_compensation": {
      "value": 5050520.596000001,
      "rendered": "5,050,521"
    },
    "inbound_norm_jobs.avg_median_market_rate": {
      "value": 2519268.15492,
      "rendered": "2,519,268"
    },
    "inbound_norm_jobs.avg_min_market_rate": {
      "value": 2176859.97892,
      "rendered": "2,176,860"
    },
    "inbound_norm_jobs.difference_from_median": {
      "value": 1.0047570506286105,
      "rendered": "100%"
    },
    "inbound_norm_jobs.avg_max_market_rate": {
      "value": 3050856.84816,
      "rendered": "3,050,857"
    },
    "inbound_norm_jobs.avg_compensation_sort": {
      "value": 5050520.596000001,
      "rendered": "5,050,520.596000001"
    },
    "inbound_norm_jobs.currency": {
      "value": "₹"
    }
  },
  {
    "inbound_norm_jobs.job_id": {
      "value": "ed942fcd7ea3a8e9630f71b8b5193965"
    },
    "inbound_norm_jobs.job_title": {
      "value": "Retail Sales Associate"
    },
    "inbound_norm_jobs.selected_dimension": {
      "value": "Retail"
    },
    "inbound_norm_jobs.avg_compensation": {
      "value": 5050520.596000001,
      "rendered": "5,050,521"
    },
    "inbound_norm_jobs.avg_median_market_rate": {
      "value": 2439658.254,
      "rendered": "2,439,658"
    },
    "inbound_norm_jobs.avg_min_market_rate": {
      "value": 2039896.70852,
      "rendered": "2,039,897"
    },
    "inbound_norm_jobs.difference_from_median": {
      "value": 1.0701754385964914,
      "rendered": "107%"
    },
    "inbound_norm_jobs.avg_max_market_rate": {
      "value": 2967822.86548,
      "rendered": "2,967,823"
    },
    "inbound_norm_jobs.avg_compensation_sort": {
      "value": 5050520.596000001,
      "rendered": "5,050,520.596000001"
    },
    "inbound_norm_jobs.currency": {
      "value": "₹"
    }
  },
  {
    "inbound_norm_jobs.job_id": {
      "value": "6cbdad9ed799a02fbeca4576559be5de"
    },
    "inbound_norm_jobs.job_title": {
      "value": "Retail Sales Associate"
    },
    "inbound_norm_jobs.selected_dimension": {
      "value": "Retail"
    },
    "inbound_norm_jobs.avg_compensation": {
      "value": 5050520.596000001,
      "rendered": "5,050,521"
    },
    "inbound_norm_jobs.avg_median_market_rate": {
      "value": 2306975.0858,
      "rendered": "2,306,975"
    },
    "inbound_norm_jobs.avg_min_market_rate": {
      "value": 1860988.43656,
      "rendered": "1,860,988"
    },
    "inbound_norm_jobs.difference_from_median": {
      "value": 1.1892393320964754,
      "rendered": "119%"
    },
    "inbound_norm_jobs.avg_max_market_rate": {
      "value": 2714440.8152400004,
      "rendered": "2,714,441"
    },
    "inbound_norm_jobs.avg_compensation_sort": {
      "value": 5050520.596000001,
      "rendered": "5,050,520.596000001"
    },
    "inbound_norm_jobs.currency": {
      "value": "₹"
    }
  },
  {
    "inbound_norm_jobs.job_id": {
      "value": "5447829a7d6fa5e7f008c149c97b87cb"
    },
    "inbound_norm_jobs.job_title": {
      "value": "Retail Sales Associate"
    },
    "inbound_norm_jobs.selected_dimension": {
      "value": "Retail"
    },
    "inbound_norm_jobs.avg_compensation": {
      "value": 5050520.596000001,
      "rendered": "5,050,521"
    },
    "inbound_norm_jobs.avg_median_market_rate": {
      "value": 2939574.1909600003,
      "rendered": "2,939,574"
    },
    "inbound_norm_jobs.avg_min_market_rate": {
      "value": 2674207.8545600004,
      "rendered": "2,674,208"
    },
    "inbound_norm_jobs.difference_from_median": {
      "value": 0.7181129877693653,
      "rendered": "72%"
    },
    "inbound_norm_jobs.avg_max_market_rate": {
      "value": 3200660.42516,
      "rendered": "3,200,660"
    },
    "inbound_norm_jobs.avg_compensation_sort": {
      "value": 5050520.596000001,
      "rendered": "5,050,520.596000001"
    },
    "inbound_norm_jobs.currency": {
      "value": "₹"
    }
  },
  {
    "inbound_norm_jobs.job_id": {
      "value": "24043f7726661c4a22f5ce07fdd73047"
    },
    "inbound_norm_jobs.job_title": {
      "value": "Retail Sales Associate"
    },
    "inbound_norm_jobs.selected_dimension": {
      "value": "Retail"
    },
    "inbound_norm_jobs.avg_compensation": {
      "value": 5050520.596000001,
      "rendered": "5,050,521"
    },
    "inbound_norm_jobs.avg_median_market_rate": {
      "value": 2439658.254,
      "rendered": "2,439,658"
    },
    "inbound_norm_jobs.avg_min_market_rate": {
      "value": 2039896.70852,
      "rendered": "2,039,897"
    },
    "inbound_norm_jobs.difference_from_median": {
      "value": 1.0701754385964914,
      "rendered": "107%"
    },
    "inbound_norm_jobs.avg_max_market_rate": {
      "value": 2967822.86548,
      "rendered": "2,967,823"
    },
    "inbound_norm_jobs.avg_compensation_sort": {
      "value": 5050520.596000001,
      "rendered": "5,050,520.596000001"
    },
    "inbound_norm_jobs.currency": {
      "value": "₹"
    }
  },
  {
    "inbound_norm_jobs.job_id": {
      "value": "2c66739c5fb83fc4080adc941c5aea8d"
    },
    "inbound_norm_jobs.job_title": {
      "value": "Retail Sales Associate"
    },
    "inbound_norm_jobs.selected_dimension": {
      "value": "Retail"
    },
    "inbound_norm_jobs.avg_compensation": {
      "value": 5050520.596000001,
      "rendered": "5,050,521"
    },
    "inbound_norm_jobs.avg_median_market_rate": {
      "value": 2439658.254,
      "rendered": "2,439,658"
    },
    "inbound_norm_jobs.avg_min_market_rate": {
      "value": 2039896.70852,
      "rendered": "2,039,897"
    },
    "inbound_norm_jobs.difference_from_median": {
      "value": 1.0701754385964914,
      "rendered": "107%"
    },
    "inbound_norm_jobs.avg_max_market_rate": {
      "value": 2967822.86548,
      "rendered": "2,967,823"
    },
    "inbound_norm_jobs.avg_compensation_sort": {
      "value": 5050520.596000001,
      "rendered": "5,050,520.596000001"
    },
    "inbound_norm_jobs.currency": {
      "value": "₹"
    }
  },
  {
    "inbound_norm_jobs.job_id": {
      "value": "f3487e4a228896e420c481efc8d1be6a"
    },
    "inbound_norm_jobs.job_title": {
      "value": "Retail Sales Associate"
    },
    "inbound_norm_jobs.selected_dimension": {
      "value": "Retail"
    },
    "inbound_norm_jobs.avg_compensation": {
      "value": 5050520.596000001,
      "rendered": "5,050,521"
    },
    "inbound_norm_jobs.avg_median_market_rate": {
      "value": 2519268.15492,
      "rendered": "2,519,268"
    },
    "inbound_norm_jobs.avg_min_market_rate": {
      "value": 2176859.97892,
      "rendered": "2,176,860"
    },
    "inbound_norm_jobs.difference_from_median": {
      "value": 1.0047570506286105,
      "rendered": "100%"
    },
    "inbound_norm_jobs.avg_max_market_rate": {
      "value": 3050856.84816,
      "rendered": "3,050,857"
    },
    "inbound_norm_jobs.avg_compensation_sort": {
      "value": 5050520.596000001,
      "rendered": "5,050,520.596000001"
    },
    "inbound_norm_jobs.currency": {
      "value": "₹"
    }
  },
  {
    "inbound_norm_jobs.job_id": {
      "value": "68c9ebb4c698d3910889bc372b4802bc"
    },
    "inbound_norm_jobs.job_title": {
      "value": "Retail Sales Associate"
    },
    "inbound_norm_jobs.selected_dimension": {
      "value": "Retail"
    },
    "inbound_norm_jobs.avg_compensation": {
      "value": 5050520.596000001,
      "rendered": "5,050,521"
    },
    "inbound_norm_jobs.avg_median_market_rate": {
      "value": 2607438.26024,
      "rendered": "2,607,438"
    },
    "inbound_norm_jobs.avg_min_market_rate": {
      "value": 2275302.32952,
      "rendered": "2,275,302"
    },
    "inbound_norm_jobs.difference_from_median": {
      "value": 0.9369665134602759,
      "rendered": "94%"
    },
    "inbound_norm_jobs.avg_max_market_rate": {
      "value": 3085953.6862000003,
      "rendered": "3,085,954"
    },
    "inbound_norm_jobs.avg_compensation_sort": {
      "value": 5050520.596000001,
      "rendered": "5,050,520.596000001"
    },
    "inbound_norm_jobs.currency": {
      "value": "₹"
    }
  },
  {
    "inbound_norm_jobs.job_id": {
      "value": "a6b118c87e5ecab5c615814c5ca9b60e"
    },
    "inbound_norm_jobs.job_title": {
      "value": "Retail Sales Associate"
    },
    "inbound_norm_jobs.selected_dimension": {
      "value": "Retail"
    },
    "inbound_norm_jobs.avg_compensation": {
      "value": 5050520.596000001,
      "rendered": "5,050,521"
    },
    "inbound_norm_jobs.avg_median_market_rate": {
      "value": 2309543.1471200003,
      "rendered": "2,309,543"
    },
    "inbound_norm_jobs.avg_min_market_rate": {
      "value": 2038184.66764,
      "rendered": "2,038,185"
    },
    "inbound_norm_jobs.difference_from_median": {
      "value": 1.1868050407709414,
      "rendered": "119%"
    },
    "inbound_norm_jobs.avg_max_market_rate": {
      "value": 2670783.7728000004,
      "rendered": "2,670,784"
    },
    "inbound_norm_jobs.avg_compensation_sort": {
      "value": 5050520.596000001,
      "rendered": "5,050,520.596000001"
    },
    "inbound_norm_jobs.currency": {
      "value": "₹"
    }
  },
  {
    "inbound_norm_jobs.job_id": {
      "value": "154ff6f47709d8c6c3027acbdac0bcd0"
    },
    "inbound_norm_jobs.job_title": {
      "value": "Retail Sales Associate"
    },
    "inbound_norm_jobs.selected_dimension": {
      "value": "Retail"
    },
    "inbound_norm_jobs.avg_compensation": {
      "value": 5050520.596000001,
      "rendered": "5,050,521"
    },
    "inbound_norm_jobs.avg_median_market_rate": {
      "value": 2976383.0698800003,
      "rendered": "2,976,383"
    },
    "inbound_norm_jobs.avg_min_market_rate": {
      "value": 2681912.0385200004,
      "rendered": "2,681,912"
    },
    "inbound_norm_jobs.difference_from_median": {
      "value": 0.6968651136036814,
      "rendered": "70%"
    },
    "inbound_norm_jobs.avg_max_market_rate": {
      "value": 3533652.3763200003,
      "rendered": "3,533,652"
    },
    "inbound_norm_jobs.avg_compensation_sort": {
      "value": 5050520.596000001,
      "rendered": "5,050,520.596000001"
    },
    "inbound_norm_jobs.currency": {
      "value": "₹"
    }
  },
  {
    "inbound_norm_jobs.job_id": {
      "value": "c193e23d86d65dc2a99fbb06be074992"
    },
    "inbound_norm_jobs.job_title": {
      "value": "Retail Sales Associate"
    },
    "inbound_norm_jobs.selected_dimension": {
      "value": "Retail"
    },
    "inbound_norm_jobs.avg_compensation": {
      "value": 5050520.596000001,
      "rendered": "5,050,521"
    },
    "inbound_norm_jobs.avg_median_market_rate": {
      "value": 2309543.1471200003,
      "rendered": "2,309,543"
    },
    "inbound_norm_jobs.avg_min_market_rate": {
      "value": 2038184.66764,
      "rendered": "2,038,185"
    },
    "inbound_norm_jobs.difference_from_median": {
      "value": 1.1868050407709414,
      "rendered": "119%"
    },
    "inbound_norm_jobs.avg_max_market_rate": {
      "value": 2670783.7728000004,
      "rendered": "2,670,784"
    },
    "inbound_norm_jobs.avg_compensation_sort": {
      "value": 5050520.596000001,
      "rendered": "5,050,520.596000001"
    },
    "inbound_norm_jobs.currency": {
      "value": "₹"
    }
  },
  {
    "inbound_norm_jobs.job_id": {
      "value": "8f2e7bf480cbaebac21beb6519a69430"
    },
    "inbound_norm_jobs.job_title": {
      "value": "Retail Sales Associate"
    },
    "inbound_norm_jobs.selected_dimension": {
      "value": "Retail"
    },
    "inbound_norm_jobs.avg_compensation": {
      "value": 5050520.596000001,
      "rendered": "5,050,521"
    },
    "inbound_norm_jobs.avg_median_market_rate": {
      "value": 2976383.0698800003,
      "rendered": "2,976,383"
    },
    "inbound_norm_jobs.avg_min_market_rate": {
      "value": 2681912.0385200004,
      "rendered": "2,681,912"
    },
    "inbound_norm_jobs.difference_from_median": {
      "value": 0.6968651136036814,
      "rendered": "70%"
    },
    "inbound_norm_jobs.avg_max_market_rate": {
      "value": 3533652.3763200003,
      "rendered": "3,533,652"
    },
    "inbound_norm_jobs.avg_compensation_sort": {
      "value": 5050520.596000001,
      "rendered": "5,050,520.596000001"
    },
    "inbound_norm_jobs.currency": {
      "value": "₹"
    }
  },
  {
    "inbound_norm_jobs.job_id": {
      "value": "2fcaa35c24802c5feee57279c1ce3396"
    },
    "inbound_norm_jobs.job_title": {
      "value": "Retail Sales Associate"
    },
    "inbound_norm_jobs.selected_dimension": {
      "value": "Retail"
    },
    "inbound_norm_jobs.avg_compensation": {
      "value": 5050520.596000001,
      "rendered": "5,050,521"
    },
    "inbound_norm_jobs.avg_median_market_rate": {
      "value": 2439658.254,
      "rendered": "2,439,658"
    },
    "inbound_norm_jobs.avg_min_market_rate": {
      "value": 2039896.70852,
      "rendered": "2,039,897"
    },
    "inbound_norm_jobs.difference_from_median": {
      "value": 1.0701754385964914,
      "rendered": "107%"
    },
    "inbound_norm_jobs.avg_max_market_rate": {
      "value": 2967822.86548,
      "rendered": "2,967,823"
    },
    "inbound_norm_jobs.avg_compensation_sort": {
      "value": 5050520.596000001,
      "rendered": "5,050,520.596000001"
    },
    "inbound_norm_jobs.currency": {
      "value": "₹"
    }
  },
  {
    "inbound_norm_jobs.job_id": {
      "value": "6b1b97d3b1c99d7da08911158ed7feca"
    },
    "inbound_norm_jobs.job_title": {
      "value": "Retail Sales Associate"
    },
    "inbound_norm_jobs.selected_dimension": {
      "value": "Retail"
    },
    "inbound_norm_jobs.avg_compensation": {
      "value": 5050520.596000001,
      "rendered": "5,050,521"
    },
    "inbound_norm_jobs.avg_median_market_rate": {
      "value": 2309543.1471200003,
      "rendered": "2,309,543"
    },
    "inbound_norm_jobs.avg_min_market_rate": {
      "value": 2038184.66764,
      "rendered": "2,038,185"
    },
    "inbound_norm_jobs.difference_from_median": {
      "value": 1.1868050407709414,
      "rendered": "119%"
    },
    "inbound_norm_jobs.avg_max_market_rate": {
      "value": 2670783.7728000004,
      "rendered": "2,670,784"
    },
    "inbound_norm_jobs.avg_compensation_sort": {
      "value": 5050520.596000001,
      "rendered": "5,050,520.596000001"
    },
    "inbound_norm_jobs.currency": {
      "value": "₹"
    }
  },
  {
    "inbound_norm_jobs.job_id": {
      "value": "85393264caecfb0100d861dc60cd595c"
    },
    "inbound_norm_jobs.job_title": {
      "value": "Retail Sales Associate"
    },
    "inbound_norm_jobs.selected_dimension": {
      "value": "Retail"
    },
    "inbound_norm_jobs.avg_compensation": {
      "value": 5050520.596000001,
      "rendered": "5,050,521"
    },
    "inbound_norm_jobs.avg_median_market_rate": {
      "value": 2519268.15492,
      "rendered": "2,519,268"
    },
    "inbound_norm_jobs.avg_min_market_rate": {
      "value": 2176859.97892,
      "rendered": "2,176,860"
    },
    "inbound_norm_jobs.difference_from_median": {
      "value": 1.0047570506286105,
      "rendered": "100%"
    },
    "inbound_norm_jobs.avg_max_market_rate": {
      "value": 3050856.84816,
      "rendered": "3,050,857"
    },
    "inbound_norm_jobs.avg_compensation_sort": {
      "value": 5050520.596000001,
      "rendered": "5,050,520.596000001"
    },
    "inbound_norm_jobs.currency": {
      "value": "₹"
    }
  },
  {
    "inbound_norm_jobs.job_id": {
      "value": "ec370598fadd23afb941abcf0d79548a"
    },
    "inbound_norm_jobs.job_title": {
      "value": "Retail Sales Associate"
    },
    "inbound_norm_jobs.selected_dimension": {
      "value": "Retail"
    },
    "inbound_norm_jobs.avg_compensation": {
      "value": 5050520.596000001,
      "rendered": "5,050,521"
    },
    "inbound_norm_jobs.avg_median_market_rate": {
      "value": 2489307.43952,
      "rendered": "2,489,307"
    },
    "inbound_norm_jobs.avg_min_market_rate": {
      "value": 2164019.6723200004,
      "rendered": "2,164,020"
    },
    "inbound_norm_jobs.difference_from_median": {
      "value": 1.0288858321870704,
      "rendered": "103%"
    },
    "inbound_norm_jobs.avg_max_market_rate": {
      "value": 2950702.4566800003,
      "rendered": "2,950,702"
    },
    "inbound_norm_jobs.avg_compensation_sort": {
      "value": 5050520.596000001,
      "rendered": "5,050,520.596000001"
    },
    "inbound_norm_jobs.currency": {
      "value": "₹"
    }
  },
  {
    "inbound_norm_jobs.job_id": {
      "value": "20fede40ce2082a9b6055071ebf1a5b8"
    },
    "inbound_norm_jobs.job_title": {
      "value": "Retail Sales Associate"
    },
    "inbound_norm_jobs.selected_dimension": {
      "value": "Retail"
    },
    "inbound_norm_jobs.avg_compensation": {
      "value": 5050520.596000001,
      "rendered": "5,050,521"
    },
    "inbound_norm_jobs.avg_median_market_rate": {
      "value": 2519268.15492,
      "rendered": "2,519,268"
    },
    "inbound_norm_jobs.avg_min_market_rate": {
      "value": 2176859.97892,
      "rendered": "2,176,860"
    },
    "inbound_norm_jobs.difference_from_median": {
      "value": 1.0047570506286105,
      "rendered": "100%"
    },
    "inbound_norm_jobs.avg_max_market_rate": {
      "value": 3050856.84816,
      "rendered": "3,050,857"
    },
    "inbound_norm_jobs.avg_compensation_sort": {
      "value": 5050520.596000001,
      "rendered": "5,050,520.596000001"
    },
    "inbound_norm_jobs.currency": {
      "value": "₹"
    }
  },
  {
    "inbound_norm_jobs.job_id": {
      "value": "8a2d395402f450469fee6f70b27ba456"
    },
    "inbound_norm_jobs.job_title": {
      "value": "Retail Sales Associate"
    },
    "inbound_norm_jobs.selected_dimension": {
      "value": "Retail"
    },
    "inbound_norm_jobs.avg_compensation": {
      "value": 5050520.596000001,
      "rendered": "5,050,521"
    },
    "inbound_norm_jobs.avg_median_market_rate": {
      "value": 2271878.24776,
      "rendered": "2,271,878"
    },
    "inbound_norm_jobs.avg_min_market_rate": {
      "value": 1890949.1519600002,
      "rendered": "1,890,949"
    },
    "inbound_norm_jobs.difference_from_median": {
      "value": 1.2230595327807086,
      "rendered": "122%"
    },
    "inbound_norm_jobs.avg_max_market_rate": {
      "value": 2647671.22092,
      "rendered": "2,647,671"
    },
    "inbound_norm_jobs.avg_compensation_sort": {
      "value": 5050520.596000001,
      "rendered": "5,050,520.596000001"
    },
    "inbound_norm_jobs.currency": {
      "value": "₹"
    }
  },
  {
    "inbound_norm_jobs.job_id": {
      "value": "c43f3fdafcd910bc3667bd609aad5443"
    },
    "inbound_norm_jobs.job_title": {
      "value": "Retail Sales Associate"
    },
    "inbound_norm_jobs.selected_dimension": {
      "value": "Retail"
    },
    "inbound_norm_jobs.avg_compensation": {
      "value": 5050520.596000001,
      "rendered": "5,050,521"
    },
    "inbound_norm_jobs.avg_median_market_rate": {
      "value": 2976383.0698800003,
      "rendered": "2,976,383"
    },
    "inbound_norm_jobs.avg_min_market_rate": {
      "value": 2681912.0385200004,
      "rendered": "2,681,912"
    },
    "inbound_norm_jobs.difference_from_median": {
      "value": 0.6968651136036814,
      "rendered": "70%"
    },
    "inbound_norm_jobs.avg_max_market_rate": {
      "value": 3533652.3763200003,
      "rendered": "3,533,652"
    },
    "inbound_norm_jobs.avg_compensation_sort": {
      "value": 5050520.596000001,
      "rendered": "5,050,520.596000001"
    },
    "inbound_norm_jobs.currency": {
      "value": "₹"
    }
  },
  {
    "inbound_norm_jobs.job_id": {
      "value": "e78f2985d71e0189a1898db4ec76343c"
    },
    "inbound_norm_jobs.job_title": {
      "value": "Retail Sales Associate"
    },
    "inbound_norm_jobs.selected_dimension": {
      "value": "Retail"
    },
    "inbound_norm_jobs.avg_compensation": {
      "value": 5050520.596000001,
      "rendered": "5,050,521"
    },
    "inbound_norm_jobs.avg_median_market_rate": {
      "value": 2519268.15492,
      "rendered": "2,519,268"
    },
    "inbound_norm_jobs.avg_min_market_rate": {
      "value": 2176859.97892,
      "rendered": "2,176,860"
    },
    "inbound_norm_jobs.difference_from_median": {
      "value": 1.0047570506286105,
      "rendered": "100%"
    },
    "inbound_norm_jobs.avg_max_market_rate": {
      "value": 3050856.84816,
      "rendered": "3,050,857"
    },
    "inbound_norm_jobs.avg_compensation_sort": {
      "value": 5050520.596000001,
      "rendered": "5,050,520.596000001"
    },
    "inbound_norm_jobs.currency": {
      "value": "₹"
    }
  },
  {
    "inbound_norm_jobs.job_id": {
      "value": "3093ed3ac0acf258c618b77c2d2861f9"
    },
    "inbound_norm_jobs.job_title": {
      "value": "Retail Sales Associate"
    },
    "inbound_norm_jobs.selected_dimension": {
      "value": "Retail"
    },
    "inbound_norm_jobs.avg_compensation": {
      "value": 5050520.596000001,
      "rendered": "5,050,521"
    },
    "inbound_norm_jobs.avg_median_market_rate": {
      "value": 2519268.15492,
      "rendered": "2,519,268"
    },
    "inbound_norm_jobs.avg_min_market_rate": {
      "value": 2176859.97892,
      "rendered": "2,176,860"
    },
    "inbound_norm_jobs.difference_from_median": {
      "value": 1.0047570506286105,
      "rendered": "100%"
    },
    "inbound_norm_jobs.avg_max_market_rate": {
      "value": 3050856.84816,
      "rendered": "3,050,857"
    },
    "inbound_norm_jobs.avg_compensation_sort": {
      "value": 5050520.596000001,
      "rendered": "5,050,520.596000001"
    },
    "inbound_norm_jobs.currency": {
      "value": "₹"
    }
  },
  {
    "inbound_norm_jobs.job_id": {
      "value": "38f162c0bdf8b882729d37b8b5f133f8"
    },
    "inbound_norm_jobs.job_title": {
      "value": "Retail Sales Associate"
    },
    "inbound_norm_jobs.selected_dimension": {
      "value": "Retail"
    },
    "inbound_norm_jobs.avg_compensation": {
      "value": 5050520.596000001,
      "rendered": "5,050,521"
    },
    "inbound_norm_jobs.avg_median_market_rate": {
      "value": 2607438.26024,
      "rendered": "2,607,438"
    },
    "inbound_norm_jobs.avg_min_market_rate": {
      "value": 2275302.32952,
      "rendered": "2,275,302"
    },
    "inbound_norm_jobs.difference_from_median": {
      "value": 0.9369665134602759,
      "rendered": "94%"
    },
    "inbound_norm_jobs.avg_max_market_rate": {
      "value": 3085953.6862000003,
      "rendered": "3,085,954"
    },
    "inbound_norm_jobs.avg_compensation_sort": {
      "value": 5050520.596000001,
      "rendered": "5,050,520.596000001"
    },
    "inbound_norm_jobs.currency": {
      "value": "₹"
    }
  },
  {
    "inbound_norm_jobs.job_id": {
      "value": "6f34ba1c6140ca8fa2f0df0bf3beac8e"
    },
    "inbound_norm_jobs.job_title": {
      "value": "Retail Sales Associate"
    },
    "inbound_norm_jobs.selected_dimension": {
      "value": "Retail"
    },
    "inbound_norm_jobs.avg_compensation": {
      "value": 5050520.596000001,
      "rendered": "5,050,521"
    },
    "inbound_norm_jobs.avg_median_market_rate": {
      "value": 2519268.15492,
      "rendered": "2,519,268"
    },
    "inbound_norm_jobs.avg_min_market_rate": {
      "value": 2176859.97892,
      "rendered": "2,176,860"
    },
    "inbound_norm_jobs.difference_from_median": {
      "value": 1.0047570506286105,
      "rendered": "100%"
    },
    "inbound_norm_jobs.avg_max_market_rate": {
      "value": 3050856.84816,
      "rendered": "3,050,857"
    },
    "inbound_norm_jobs.avg_compensation_sort": {
      "value": 5050520.596000001,
      "rendered": "5,050,520.596000001"
    },
    "inbound_norm_jobs.currency": {
      "value": "₹"
    }
  },
  {
    "inbound_norm_jobs.job_id": {
      "value": "00a65d115368921519f442f5adba9d86"
    },
    "inbound_norm_jobs.job_title": {
      "value": "Retail Sales Associate"
    },
    "inbound_norm_jobs.selected_dimension": {
      "value": "Retail"
    },
    "inbound_norm_jobs.avg_compensation": {
      "value": 5050520.596000001,
      "rendered": "5,050,521"
    },
    "inbound_norm_jobs.avg_median_market_rate": {
      "value": 2519268.15492,
      "rendered": "2,519,268"
    },
    "inbound_norm_jobs.avg_min_market_rate": {
      "value": 2176859.97892,
      "rendered": "2,176,860"
    },
    "inbound_norm_jobs.difference_from_median": {
      "value": 1.0047570506286105,
      "rendered": "100%"
    },
    "inbound_norm_jobs.avg_max_market_rate": {
      "value": 3050856.84816,
      "rendered": "3,050,857"
    },
    "inbound_norm_jobs.avg_compensation_sort": {
      "value": 5050520.596000001,
      "rendered": "5,050,520.596000001"
    },
    "inbound_norm_jobs.currency": {
      "value": "₹"
    }
  },
  {
    "inbound_norm_jobs.job_id": {
      "value": "97813e6d758ac06303fe2a72a8ae8abf"
    },
    "inbound_norm_jobs.job_title": {
      "value": "Retail Sales Associate"
    },
    "inbound_norm_jobs.selected_dimension": {
      "value": "Retail"
    },
    "inbound_norm_jobs.avg_compensation": {
      "value": 5050520.596000001,
      "rendered": "5,050,521"
    },
    "inbound_norm_jobs.avg_median_market_rate": {
      "value": 2519268.15492,
      "rendered": "2,519,268"
    },
    "inbound_norm_jobs.avg_min_market_rate": {
      "value": 2176859.97892,
      "rendered": "2,176,860"
    },
    "inbound_norm_jobs.difference_from_median": {
      "value": 1.0047570506286105,
      "rendered": "100%"
    },
    "inbound_norm_jobs.avg_max_market_rate": {
      "value": 3050856.84816,
      "rendered": "3,050,857"
    },
    "inbound_norm_jobs.avg_compensation_sort": {
      "value": 5050520.596000001,
      "rendered": "5,050,520.596000001"
    },
    "inbound_norm_jobs.currency": {
      "value": "₹"
    }
  },
  {
    "inbound_norm_jobs.job_id": {
      "value": "8f7b126526120f3ef87f9df5cb050eb9"
    },
    "inbound_norm_jobs.job_title": {
      "value": "Retail Sales Associate"
    },
    "inbound_norm_jobs.selected_dimension": {
      "value": "Retail"
    },
    "inbound_norm_jobs.avg_compensation": {
      "value": 5050520.596000001,
      "rendered": "5,050,521"
    },
    "inbound_norm_jobs.avg_median_market_rate": {
      "value": 2607438.26024,
      "rendered": "2,607,438"
    },
    "inbound_norm_jobs.avg_min_market_rate": {
      "value": 2275302.32952,
      "rendered": "2,275,302"
    },
    "inbound_norm_jobs.difference_from_median": {
      "value": 0.9369665134602759,
      "rendered": "94%"
    },
    "inbound_norm_jobs.avg_max_market_rate": {
      "value": 3085953.6862000003,
      "rendered": "3,085,954"
    },
    "inbound_norm_jobs.avg_compensation_sort": {
      "value": 5050520.596000001,
      "rendered": "5,050,520.596000001"
    },
    "inbound_norm_jobs.currency": {
      "value": "₹"
    }
  },
  {
    "inbound_norm_jobs.job_id": {
      "value": "698db6150b8e1f584c480828271fbc99"
    },
    "inbound_norm_jobs.job_title": {
      "value": "Retail Sales Associate"
    },
    "inbound_norm_jobs.selected_dimension": {
      "value": "Retail"
    },
    "inbound_norm_jobs.avg_compensation": {
      "value": 5050520.596000001,
      "rendered": "5,050,521"
    },
    "inbound_norm_jobs.avg_median_market_rate": {
      "value": 2519268.15492,
      "rendered": "2,519,268"
    },
    "inbound_norm_jobs.avg_min_market_rate": {
      "value": 2176859.97892,
      "rendered": "2,176,860"
    },
    "inbound_norm_jobs.difference_from_median": {
      "value": 1.0047570506286105,
      "rendered": "100%"
    },
    "inbound_norm_jobs.avg_max_market_rate": {
      "value": 3050856.84816,
      "rendered": "3,050,857"
    },
    "inbound_norm_jobs.avg_compensation_sort": {
      "value": 5050520.596000001,
      "rendered": "5,050,520.596000001"
    },
    "inbound_norm_jobs.currency": {
      "value": "₹"
    }
  },
  {
    "inbound_norm_jobs.job_id": {
      "value": "df4cab0ae4d5f7092a07148a010c8d17"
    },
    "inbound_norm_jobs.job_title": {
      "value": "Retail Sales Associate"
    },
    "inbound_norm_jobs.selected_dimension": {
      "value": "Retail"
    },
    "inbound_norm_jobs.avg_compensation": {
      "value": 5050520.596000001,
      "rendered": "5,050,521"
    },
    "inbound_norm_jobs.avg_median_market_rate": {
      "value": 2510707.9505200004,
      "rendered": "2,510,708"
    },
    "inbound_norm_jobs.avg_min_market_rate": {
      "value": 2116938.54812,
      "rendered": "2,116,939"
    },
    "inbound_norm_jobs.difference_from_median": {
      "value": 1.0115922263893624,
      "rendered": "101%"
    },
    "inbound_norm_jobs.avg_max_market_rate": {
      "value": 2998639.6013200004,
      "rendered": "2,998,640"
    },
    "inbound_norm_jobs.avg_compensation_sort": {
      "value": 5050520.596000001,
      "rendered": "5,050,520.596000001"
    },
    "inbound_norm_jobs.currency": {
      "value": "₹"
    }
  },
  {
    "inbound_norm_jobs.job_id": {
      "value": "3fb2d28015af0e09ccda9ccba63131e7"
    },
    "inbound_norm_jobs.job_title": {
      "value": "Retail Sales Associate"
    },
    "inbound_norm_jobs.selected_dimension": {
      "value": "Retail"
    },
    "inbound_norm_jobs.avg_compensation": {
      "value": 5050520.596000001,
      "rendered": "5,050,521"
    },
    "inbound_norm_jobs.avg_median_market_rate": {
      "value": 2976383.0698800003,
      "rendered": "2,976,383"
    },
    "inbound_norm_jobs.avg_min_market_rate": {
      "value": 2681912.0385200004,
      "rendered": "2,681,912"
    },
    "inbound_norm_jobs.difference_from_median": {
      "value": 0.6968651136036814,
      "rendered": "70%"
    },
    "inbound_norm_jobs.avg_max_market_rate": {
      "value": 3533652.3763200003,
      "rendered": "3,533,652"
    },
    "inbound_norm_jobs.avg_compensation_sort": {
      "value": 5050520.596000001,
      "rendered": "5,050,520.596000001"
    },
    "inbound_norm_jobs.currency": {
      "value": "₹"
    }
  },
  {
    "inbound_norm_jobs.job_id": {
      "value": "109c7afaefeed4c0a360434f5fa0c3da"
    },
    "inbound_norm_jobs.job_title": {
      "value": "Retail Sales Associate"
    },
    "inbound_norm_jobs.selected_dimension": {
      "value": "Retail"
    },
    "inbound_norm_jobs.avg_compensation": {
      "value": 5050520.596000001,
      "rendered": "5,050,521"
    },
    "inbound_norm_jobs.avg_median_market_rate": {
      "value": 2461914.7854400002,
      "rendered": "2,461,915"
    },
    "inbound_norm_jobs.avg_min_market_rate": {
      "value": 2069001.40348,
      "rendered": "2,069,001"
    },
    "inbound_norm_jobs.difference_from_median": {
      "value": 1.051460361613352,
      "rendered": "105%"
    },
    "inbound_norm_jobs.avg_max_market_rate": {
      "value": 2956694.59976,
      "rendered": "2,956,695"
    },
    "inbound_norm_jobs.avg_compensation_sort": {
      "value": 5050520.596000001,
      "rendered": "5,050,520.596000001"
    },
    "inbound_norm_jobs.currency": {
      "value": "₹"
    }
  },
  {
    "inbound_norm_jobs.job_id": {
      "value": "d70d3123841a786e06b12dc2cf3360b9"
    },
    "inbound_norm_jobs.job_title": {
      "value": "Retail Sales Associate"
    },
    "inbound_norm_jobs.selected_dimension": {
      "value": "Retail"
    },
    "inbound_norm_jobs.avg_compensation": {
      "value": 5050520.596000001,
      "rendered": "5,050,521"
    },
    "inbound_norm_jobs.avg_median_market_rate": {
      "value": 2976383.0698800003,
      "rendered": "2,976,383"
    },
    "inbound_norm_jobs.avg_min_market_rate": {
      "value": 2681912.0385200004,
      "rendered": "2,681,912"
    },
    "inbound_norm_jobs.difference_from_median": {
      "value": 0.6968651136036814,
      "rendered": "70%"
    },
    "inbound_norm_jobs.avg_max_market_rate": {
      "value": 3533652.3763200003,
      "rendered": "3,533,652"
    },
    "inbound_norm_jobs.avg_compensation_sort": {
      "value": 5050520.596000001,
      "rendered": "5,050,520.596000001"
    },
    "inbound_norm_jobs.currency": {
      "value": "₹"
    }
  },
  {
    "inbound_norm_jobs.job_id": {
      "value": "31e0e07521999b80e16d097ec9ccdc9e"
    },
    "inbound_norm_jobs.job_title": {
      "value": "Retail Sales Associate"
    },
    "inbound_norm_jobs.selected_dimension": {
      "value": "Retail"
    },
    "inbound_norm_jobs.avg_compensation": {
      "value": 5050520.596000001,
      "rendered": "5,050,521"
    },
    "inbound_norm_jobs.avg_median_market_rate": {
      "value": 2508139.8892,
      "rendered": "2,508,140"
    },
    "inbound_norm_jobs.avg_min_market_rate": {
      "value": 2052737.01512,
      "rendered": "2,052,737"
    },
    "inbound_norm_jobs.difference_from_median": {
      "value": 1.013651877133106,
      "rendered": "101%"
    },
    "inbound_norm_jobs.avg_max_market_rate": {
      "value": 3038016.5415600003,
      "rendered": "3,038,017"
    },
    "inbound_norm_jobs.avg_compensation_sort": {
      "value": 5050520.596000001,
      "rendered": "5,050,520.596000001"
    },
    "inbound_norm_jobs.currency": {
      "value": "₹"
    }
  },
  {
    "inbound_norm_jobs.job_id": {
      "value": "7f2ea7d8d376ad08d1207f886849141d"
    },
    "inbound_norm_jobs.job_title": {
      "value": "Retail Sales Associate"
    },
    "inbound_norm_jobs.selected_dimension": {
      "value": "Retail"
    },
    "inbound_norm_jobs.avg_compensation": {
      "value": 5050520.596000001,
      "rendered": "5,050,521"
    },
    "inbound_norm_jobs.avg_median_market_rate": {
      "value": 2519268.15492,
      "rendered": "2,519,268"
    },
    "inbound_norm_jobs.avg_min_market_rate": {
      "value": 2176859.97892,
      "rendered": "2,176,860"
    },
    "inbound_norm_jobs.difference_from_median": {
      "value": 1.0047570506286105,
      "rendered": "100%"
    },
    "inbound_norm_jobs.avg_max_market_rate": {
      "value": 3050856.84816,
      "rendered": "3,050,857"
    },
    "inbound_norm_jobs.avg_compensation_sort": {
      "value": 5050520.596000001,
      "rendered": "5,050,520.596000001"
    },
    "inbound_norm_jobs.currency": {
      "value": "₹"
    }
  },
  {
    "inbound_norm_jobs.job_id": {
      "value": "926128121ce2f9a59eef78c1e8a8b8e7"
    },
    "inbound_norm_jobs.job_title": {
      "value": "Retail Sales Associate"
    },
    "inbound_norm_jobs.selected_dimension": {
      "value": "Retail"
    },
    "inbound_norm_jobs.avg_compensation": {
      "value": 5050520.596000001,
      "rendered": "5,050,521"
    },
    "inbound_norm_jobs.avg_median_market_rate": {
      "value": 2976383.0698800003,
      "rendered": "2,976,383"
    },
    "inbound_norm_jobs.avg_min_market_rate": {
      "value": 2681912.0385200004,
      "rendered": "2,681,912"
    },
    "inbound_norm_jobs.difference_from_median": {
      "value": 0.6968651136036814,
      "rendered": "70%"
    },
    "inbound_norm_jobs.avg_max_market_rate": {
      "value": 3533652.3763200003,
      "rendered": "3,533,652"
    },
    "inbound_norm_jobs.avg_compensation_sort": {
      "value": 5050520.596000001,
      "rendered": "5,050,520.596000001"
    },
    "inbound_norm_jobs.currency": {
      "value": "₹"
    }
  },
  {
    "inbound_norm_jobs.job_id": {
      "value": "7a6da35892ea0fc0e37a71b87d225062"
    },
    "inbound_norm_jobs.job_title": {
      "value": "Retail Sales Associate Spanish Bilingual"
    },
    "inbound_norm_jobs.selected_dimension": {
      "value": "Retail"
    },
    "inbound_norm_jobs.avg_compensation": {
      "value": 5050520.596000001,
      "rendered": "5,050,521"
    },
    "inbound_norm_jobs.avg_median_market_rate": {
      "value": 2522692.23668,
      "rendered": "2,522,692"
    },
    "inbound_norm_jobs.avg_min_market_rate": {
      "value": 2170867.8358400003,
      "rendered": "2,170,868"
    },
    "inbound_norm_jobs.difference_from_median": {
      "value": 1.0020359687818123,
      "rendered": "100%"
    },
    "inbound_norm_jobs.avg_max_market_rate": {
      "value": 3039728.58244,
      "rendered": "3,039,729"
    },
    "inbound_norm_jobs.avg_compensation_sort": {
      "value": 5050520.596000001,
      "rendered": "5,050,520.596000001"
    },
    "inbound_norm_jobs.currency": {
      "value": "₹"
    }
  },
  {
    "inbound_norm_jobs.job_id": {
      "value": "7b5f0dcce6e2c6abc35805ebd0b1fbe3"
    },
    "inbound_norm_jobs.job_title": {
      "value": "Retail Sales Associate"
    },
    "inbound_norm_jobs.selected_dimension": {
      "value": "Retail"
    },
    "inbound_norm_jobs.avg_compensation": {
      "value": 5050520.596000001,
      "rendered": "5,050,521"
    },
    "inbound_norm_jobs.avg_median_market_rate": {
      "value": 2607438.26024,
      "rendered": "2,607,438"
    },
    "inbound_norm_jobs.avg_min_market_rate": {
      "value": 2275302.32952,
      "rendered": "2,275,302"
    },
    "inbound_norm_jobs.difference_from_median": {
      "value": 0.9369665134602759,
      "rendered": "94%"
    },
    "inbound_norm_jobs.avg_max_market_rate": {
      "value": 3085953.6862000003,
      "rendered": "3,085,954"
    },
    "inbound_norm_jobs.avg_compensation_sort": {
      "value": 5050520.596000001,
      "rendered": "5,050,520.596000001"
    },
    "inbound_norm_jobs.currency": {
      "value": "₹"
    }
  },
  {
    "inbound_norm_jobs.job_id": {
      "value": "02e4c447086ce0905ec7b75755d9dfc5"
    },
    "inbound_norm_jobs.job_title": {
      "value": "Retail Sales Associate"
    },
    "inbound_norm_jobs.selected_dimension": {
      "value": "Retail"
    },
    "inbound_norm_jobs.avg_compensation": {
      "value": 5050520.596000001,
      "rendered": "5,050,521"
    },
    "inbound_norm_jobs.avg_median_market_rate": {
      "value": 2976383.0698800003,
      "rendered": "2,976,383"
    },
    "inbound_norm_jobs.avg_min_market_rate": {
      "value": 2681912.0385200004,
      "rendered": "2,681,912"
    },
    "inbound_norm_jobs.difference_from_median": {
      "value": 0.6968651136036814,
      "rendered": "70%"
    },
    "inbound_norm_jobs.avg_max_market_rate": {
      "value": 3533652.3763200003,
      "rendered": "3,533,652"
    },
    "inbound_norm_jobs.avg_compensation_sort": {
      "value": 5050520.596000001,
      "rendered": "5,050,520.596000001"
    },
    "inbound_norm_jobs.currency": {
      "value": "₹"
    }
  },
  {
    "inbound_norm_jobs.job_id": {
      "value": "0a64f3c37e392202fb79f41844e94981"
    },
    "inbound_norm_jobs.job_title": {
      "value": "Retail Sales Associate"
    },
    "inbound_norm_jobs.selected_dimension": {
      "value": "Retail"
    },
    "inbound_norm_jobs.avg_compensation": {
      "value": 5050520.596000001,
      "rendered": "5,050,521"
    },
    "inbound_norm_jobs.avg_median_market_rate": {
      "value": 2306975.0858,
      "rendered": "2,306,975"
    },
    "inbound_norm_jobs.avg_min_market_rate": {
      "value": 1860988.43656,
      "rendered": "1,860,988"
    },
    "inbound_norm_jobs.difference_from_median": {
      "value": 1.1892393320964754,
      "rendered": "119%"
    },
    "inbound_norm_jobs.avg_max_market_rate": {
      "value": 2714440.8152400004,
      "rendered": "2,714,441"
    },
    "inbound_norm_jobs.avg_compensation_sort": {
      "value": 5050520.596000001,
      "rendered": "5,050,520.596000001"
    },
    "inbound_norm_jobs.currency": {
      "value": "₹"
    }
  },
  {
    "inbound_norm_jobs.job_id": {
      "value": "0621620b71957de3e29389a45694aa2f"
    },
    "inbound_norm_jobs.job_title": {
      "value": "Retail Sales Associate Spanish Bilingual"
    },
    "inbound_norm_jobs.selected_dimension": {
      "value": "Retail"
    },
    "inbound_norm_jobs.avg_compensation": {
      "value": 5050520.596000001,
      "rendered": "5,050,521"
    },
    "inbound_norm_jobs.avg_median_market_rate": {
      "value": 2506427.8483200003,
      "rendered": "2,506,428"
    },
    "inbound_norm_jobs.avg_min_market_rate": {
      "value": 2030480.48368,
      "rendered": "2,030,480"
    },
    "inbound_norm_jobs.difference_from_median": {
      "value": 1.0150273224043715,
      "rendered": "102%"
    },
    "inbound_norm_jobs.avg_max_market_rate": {
      "value": 2951558.4771200004,
      "rendered": "2,951,558"
    },
    "inbound_norm_jobs.avg_compensation_sort": {
      "value": 5050520.596000001,
      "rendered": "5,050,520.596000001"
    },
    "inbound_norm_jobs.currency": {
      "value": "₹"
    }
  },
  {
    "inbound_norm_jobs.job_id": {
      "value": "9c3660540c20da0628a438dc863ce647"
    },
    "inbound_norm_jobs.job_title": {
      "value": "Retail Sales Associate"
    },
    "inbound_norm_jobs.selected_dimension": {
      "value": "Retail"
    },
    "inbound_norm_jobs.avg_compensation": {
      "value": 5050520.596000001,
      "rendered": "5,050,521"
    },
    "inbound_norm_jobs.avg_median_market_rate": {
      "value": 2309543.1471200003,
      "rendered": "2,309,543"
    },
    "inbound_norm_jobs.avg_min_market_rate": {
      "value": 2038184.66764,
      "rendered": "2,038,185"
    },
    "inbound_norm_jobs.difference_from_median": {
      "value": 1.1868050407709414,
      "rendered": "119%"
    },
    "inbound_norm_jobs.avg_max_market_rate": {
      "value": 2670783.7728000004,
      "rendered": "2,670,784"
    },
    "inbound_norm_jobs.avg_compensation_sort": {
      "value": 5050520.596000001,
      "rendered": "5,050,520.596000001"
    },
    "inbound_norm_jobs.currency": {
      "value": "₹"
    }
  },
  {
    "inbound_norm_jobs.job_id": {
      "value": "51fe050635f79020c0131623f3fda02a"
    },
    "inbound_norm_jobs.job_title": {
      "value": "Retail Sales Associate Spanish Bilingual"
    },
    "inbound_norm_jobs.selected_dimension": {
      "value": "Retail"
    },
    "inbound_norm_jobs.avg_compensation": {
      "value": 5050520.596000001,
      "rendered": "5,050,521"
    },
    "inbound_norm_jobs.avg_median_market_rate": {
      "value": 2286430.59524,
      "rendered": "2,286,431"
    },
    "inbound_norm_jobs.avg_min_market_rate": {
      "value": 1884957.00888,
      "rendered": "1,884,957"
    },
    "inbound_norm_jobs.difference_from_median": {
      "value": 1.208910520404343,
      "rendered": "121%"
    },
    "inbound_norm_jobs.avg_max_market_rate": {
      "value": 2586893.7696800004,
      "rendered": "2,586,894"
    },
    "inbound_norm_jobs.avg_compensation_sort": {
      "value": 5050520.596000001,
      "rendered": "5,050,520.596000001"
    },
    "inbound_norm_jobs.currency": {
      "value": "₹"
    }
  },
  {
    "inbound_norm_jobs.job_id": {
      "value": "e234d68943b0e82761726e781830ca27"
    },
    "inbound_norm_jobs.job_title": {
      "value": "Retail Sales Associate"
    },
    "inbound_norm_jobs.selected_dimension": {
      "value": "Retail"
    },
    "inbound_norm_jobs.avg_compensation": {
      "value": 5050520.596000001,
      "rendered": "5,050,521"
    },
    "inbound_norm_jobs.avg_median_market_rate": {
      "value": 2519268.15492,
      "rendered": "2,519,268"
    },
    "inbound_norm_jobs.avg_min_market_rate": {
      "value": 2176859.97892,
      "rendered": "2,176,860"
    },
    "inbound_norm_jobs.difference_from_median": {
      "value": 1.0047570506286105,
      "rendered": "100%"
    },
    "inbound_norm_jobs.avg_max_market_rate": {
      "value": 3050856.84816,
      "rendered": "3,050,857"
    },
    "inbound_norm_jobs.avg_compensation_sort": {
      "value": 5050520.596000001,
      "rendered": "5,050,520.596000001"
    },
    "inbound_norm_jobs.currency": {
      "value": "₹"
    }
  },
  {
    "inbound_norm_jobs.job_id": {
      "value": "47afe0f715cbd8c17f236f83b3a4af89"
    },
    "inbound_norm_jobs.job_title": {
      "value": "Retail Sales Associate"
    },
    "inbound_norm_jobs.selected_dimension": {
      "value": "Retail"
    },
    "inbound_norm_jobs.avg_compensation": {
      "value": 5050520.596000001,
      "rendered": "5,050,521"
    },
    "inbound_norm_jobs.avg_median_market_rate": {
      "value": 2344639.98516,
      "rendered": "2,344,640"
    },
    "inbound_norm_jobs.avg_min_market_rate": {
      "value": 1938886.2966000002,
      "rendered": "1,938,886"
    },
    "inbound_norm_jobs.difference_from_median": {
      "value": 1.1540708287696242,
      "rendered": "115%"
    },
    "inbound_norm_jobs.avg_max_market_rate": {
      "value": 2796618.77748,
      "rendered": "2,796,619"
    },
    "inbound_norm_jobs.avg_compensation_sort": {
      "value": 5050520.596000001,
      "rendered": "5,050,520.596000001"
    },
    "inbound_norm_jobs.currency": {
      "value": "₹"
    }
  },
  {
    "inbound_norm_jobs.job_id": {
      "value": "d0e0d00fb40098f61c0a9119d28281c0"
    },
    "inbound_norm_jobs.job_title": {
      "value": "Retail Sales Associate"
    },
    "inbound_norm_jobs.selected_dimension": {
      "value": "Retail"
    },
    "inbound_norm_jobs.avg_compensation": {
      "value": 5050520.596000001,
      "rendered": "5,050,521"
    },
    "inbound_norm_jobs.avg_median_market_rate": {
      "value": 2669927.7523600003,
      "rendered": "2,669,928"
    },
    "inbound_norm_jobs.avg_min_market_rate": {
      "value": 2372032.6392400004,
      "rendered": "2,372,033"
    },
    "inbound_norm_jobs.difference_from_median": {
      "value": 0.8916319333119591,
      "rendered": "89%"
    },
    "inbound_norm_jobs.avg_max_market_rate": {
      "value": 3194668.2820800003,
      "rendered": "3,194,668"
    },
    "inbound_norm_jobs.avg_compensation_sort": {
      "value": 5050520.596000001,
      "rendered": "5,050,520.596000001"
    },
    "inbound_norm_jobs.currency": {
      "value": "₹"
    }
  },
  {
    "inbound_norm_jobs.job_id": {
      "value": "fe104b1231cec748acc62cd351c49c4a"
    },
    "inbound_norm_jobs.job_title": {
      "value": "Retail Sales Associate"
    },
    "inbound_norm_jobs.selected_dimension": {
      "value": "Retail"
    },
    "inbound_norm_jobs.avg_compensation": {
      "value": 5050520.596000001,
      "rendered": "5,050,521"
    },
    "inbound_norm_jobs.avg_median_market_rate": {
      "value": 2507283.86876,
      "rendered": "2,507,284"
    },
    "inbound_norm_jobs.avg_min_market_rate": {
      "value": 2074993.5465600002,
      "rendered": "2,074,994"
    },
    "inbound_norm_jobs.difference_from_median": {
      "value": 1.0143393649709802,
      "rendered": "101%"
    },
    "inbound_norm_jobs.avg_max_market_rate": {
      "value": 2989223.37648,
      "rendered": "2,989,223"
    },
    "inbound_norm_jobs.avg_compensation_sort": {
      "value": 5050520.596000001,
      "rendered": "5,050,520.596000001"
    },
    "inbound_norm_jobs.currency": {
      "value": "₹"
    }
  },
  {
    "inbound_norm_jobs.job_id": {
      "value": "c30870770b839f937e547c89e79606f5"
    },
    "inbound_norm_jobs.job_title": {
      "value": "Retail Sales Associate"
    },
    "inbound_norm_jobs.selected_dimension": {
      "value": "Retail"
    },
    "inbound_norm_jobs.avg_compensation": {
      "value": 5050520.596000001,
      "rendered": "5,050,521"
    },
    "inbound_norm_jobs.avg_median_market_rate": {
      "value": 2351488.14868,
      "rendered": "2,351,488"
    },
    "inbound_norm_jobs.avg_min_market_rate": {
      "value": 1931182.1126400002,
      "rendered": "1,931,182"
    },
    "inbound_norm_jobs.difference_from_median": {
      "value": 1.1477975973789591,
      "rendered": "115%"
    },
    "inbound_norm_jobs.avg_max_market_rate": {
      "value": 2766658.06208,
      "rendered": "2,766,658"
    },
    "inbound_norm_jobs.avg_compensation_sort": {
      "value": 5050520.596000001,
      "rendered": "5,050,520.596000001"
    },
    "inbound_norm_jobs.currency": {
      "value": "₹"
    }
  },
  {
    "inbound_norm_jobs.job_id": {
      "value": "452e594f5c4882614944145d095dfc91"
    },
    "inbound_norm_jobs.job_title": {
      "value": "Retail Sales Associate"
    },
    "inbound_norm_jobs.selected_dimension": {
      "value": "Retail"
    },
    "inbound_norm_jobs.avg_compensation": {
      "value": 5050520.596000001,
      "rendered": "5,050,521"
    },
    "inbound_norm_jobs.avg_median_market_rate": {
      "value": 2689616.22248,
      "rendered": "2,689,616"
    },
    "inbound_norm_jobs.avg_min_market_rate": {
      "value": 2497867.64392,
      "rendered": "2,497,868"
    },
    "inbound_norm_jobs.difference_from_median": {
      "value": 0.8777848504137495,
      "rendered": "88%"
    },
    "inbound_norm_jobs.avg_max_market_rate": {
      "value": 3124474.606,
      "rendered": "3,124,475"
    },
    "inbound_norm_jobs.avg_compensation_sort": {
      "value": 5050520.596000001,
      "rendered": "5,050,520.596000001"
    },
    "inbound_norm_jobs.currency": {
      "value": "₹"
    }
  },
  {
    "inbound_norm_jobs.job_id": {
      "value": "c38580ab9d46e67459e11cb4b122b072"
    },
    "inbound_norm_jobs.job_title": {
      "value": "Retail Sales Associate"
    },
    "inbound_norm_jobs.selected_dimension": {
      "value": "Retail"
    },
    "inbound_norm_jobs.avg_compensation": {
      "value": 5050520.596000001,
      "rendered": "5,050,521"
    },
    "inbound_norm_jobs.avg_median_market_rate": {
      "value": 2669927.7523600003,
      "rendered": "2,669,928"
    },
    "inbound_norm_jobs.avg_min_market_rate": {
      "value": 2372032.6392400004,
      "rendered": "2,372,033"
    },
    "inbound_norm_jobs.difference_from_median": {
      "value": 0.8916319333119591,
      "rendered": "89%"
    },
    "inbound_norm_jobs.avg_max_market_rate": {
      "value": 3194668.2820800003,
      "rendered": "3,194,668"
    },
    "inbound_norm_jobs.avg_compensation_sort": {
      "value": 5050520.596000001,
      "rendered": "5,050,520.596000001"
    },
    "inbound_norm_jobs.currency": {
      "value": "₹"
    }
  },
  {
    "inbound_norm_jobs.job_id": {
      "value": "9d14c5ae11f473e537be244cea139c06"
    },
    "inbound_norm_jobs.job_title": {
      "value": "Retail Sales Associate"
    },
    "inbound_norm_jobs.selected_dimension": {
      "value": "Retail"
    },
    "inbound_norm_jobs.avg_compensation": {
      "value": 5050520.596000001,
      "rendered": "5,050,521"
    },
    "inbound_norm_jobs.avg_median_market_rate": {
      "value": 2439658.254,
      "rendered": "2,439,658"
    },
    "inbound_norm_jobs.avg_min_market_rate": {
      "value": 2039896.70852,
      "rendered": "2,039,897"
    },
    "inbound_norm_jobs.difference_from_median": {
      "value": 1.0701754385964914,
      "rendered": "107%"
    },
    "inbound_norm_jobs.avg_max_market_rate": {
      "value": 2967822.86548,
      "rendered": "2,967,823"
    },
    "inbound_norm_jobs.avg_compensation_sort": {
      "value": 5050520.596000001,
      "rendered": "5,050,520.596000001"
    },
    "inbound_norm_jobs.currency": {
      "value": "₹"
    }
  },
  {
    "inbound_norm_jobs.job_id": {
      "value": "0b33dff29953ead9f96b827ec78b6b10"
    },
    "inbound_norm_jobs.job_title": {
      "value": "Retail Sales Associate - $2500 Sign on Bonus",
      "filterable_value": "\"Retail Sales Associate - $2500 Sign on Bonus\""
    },
    "inbound_norm_jobs.selected_dimension": {
      "value": "Retail"
    },
    "inbound_norm_jobs.avg_compensation": {
      "value": 5050520.596000001,
      "rendered": "5,050,521"
    },
    "inbound_norm_jobs.avg_median_market_rate": {
      "value": 2848836.0243200003,
      "rendered": "2,848,836"
    },
    "inbound_norm_jobs.avg_min_market_rate": {
      "value": 2549228.87032,
      "rendered": "2,549,229"
    },
    "inbound_norm_jobs.difference_from_median": {
      "value": 0.7728365384615385,
      "rendered": "77%"
    },
    "inbound_norm_jobs.avg_max_market_rate": {
      "value": 3207508.58868,
      "rendered": "3,207,509"
    },
    "inbound_norm_jobs.avg_compensation_sort": {
      "value": 5050520.596000001,
      "rendered": "5,050,520.596000001"
    },
    "inbound_norm_jobs.currency": {
      "value": "₹"
    }
  },
  {
    "inbound_norm_jobs.job_id": {
      "value": "c9674099d40caf607b974df591c9f528"
    },
    "inbound_norm_jobs.job_title": {
      "value": "Retail Sales Associate"
    },
    "inbound_norm_jobs.selected_dimension": {
      "value": "Retail"
    },
    "inbound_norm_jobs.avg_compensation": {
      "value": 5050520.596000001,
      "rendered": "5,050,521"
    },
    "inbound_norm_jobs.avg_median_market_rate": {
      "value": 2519268.15492,
      "rendered": "2,519,268"
    },
    "inbound_norm_jobs.avg_min_market_rate": {
      "value": 2176859.97892,
      "rendered": "2,176,860"
    },
    "inbound_norm_jobs.difference_from_median": {
      "value": 1.0047570506286105,
      "rendered": "100%"
    },
    "inbound_norm_jobs.avg_max_market_rate": {
      "value": 3050856.84816,
      "rendered": "3,050,857"
    },
    "inbound_norm_jobs.avg_compensation_sort": {
      "value": 5050520.596000001,
      "rendered": "5,050,520.596000001"
    },
    "inbound_norm_jobs.currency": {
      "value": "₹"
    }
  },
  {
    "inbound_norm_jobs.job_id": {
      "value": "f8bcbebb10d508f0631d189a9d52dc35"
    },
    "inbound_norm_jobs.job_title": {
      "value": "Retail Sales Associate"
    },
    "inbound_norm_jobs.selected_dimension": {
      "value": "Retail"
    },
    "inbound_norm_jobs.avg_compensation": {
      "value": 5050520.596000001,
      "rendered": "5,050,521"
    },
    "inbound_norm_jobs.avg_median_market_rate": {
      "value": 2932726.0274400003,
      "rendered": "2,932,726"
    },
    "inbound_norm_jobs.avg_min_market_rate": {
      "value": 2675919.89544,
      "rendered": "2,675,920"
    },
    "inbound_norm_jobs.difference_from_median": {
      "value": 0.7221249270286049,
      "rendered": "72%"
    },
    "inbound_norm_jobs.avg_max_market_rate": {
      "value": 3180971.9550400004,
      "rendered": "3,180,972"
    },
    "inbound_norm_jobs.avg_compensation_sort": {
      "value": 5050520.596000001,
      "rendered": "5,050,520.596000001"
    },
    "inbound_norm_jobs.currency": {
      "value": "₹"
    }
  },
  {
    "inbound_norm_jobs.job_id": {
      "value": "d95c0e76387c9d723267de320c66b704"
    },
    "inbound_norm_jobs.job_title": {
      "value": "Retail Sales Associate"
    },
    "inbound_norm_jobs.selected_dimension": {
      "value": "Retail"
    },
    "inbound_norm_jobs.avg_compensation": {
      "value": 5050520.596000001,
      "rendered": "5,050,521"
    },
    "inbound_norm_jobs.avg_median_market_rate": {
      "value": 2351488.14868,
      "rendered": "2,351,488"
    },
    "inbound_norm_jobs.avg_min_market_rate": {
      "value": 1931182.1126400002,
      "rendered": "1,931,182"
    },
    "inbound_norm_jobs.difference_from_median": {
      "value": 1.1477975973789591,
      "rendered": "115%"
    },
    "inbound_norm_jobs.avg_max_market_rate": {
      "value": 2766658.06208,
      "rendered": "2,766,658"
    },
    "inbound_norm_jobs.avg_compensation_sort": {
      "value": 5050520.596000001,
      "rendered": "5,050,520.596000001"
    },
    "inbound_norm_jobs.currency": {
      "value": "₹"
    }
  },
  {
    "inbound_norm_jobs.job_id": {
      "value": "5120fb2348b2dd5fe517de570fac6e2c"
    },
    "inbound_norm_jobs.job_title": {
      "value": "Retail Sales Associate"
    },
    "inbound_norm_jobs.selected_dimension": {
      "value": "Retail"
    },
    "inbound_norm_jobs.avg_compensation": {
      "value": 5050520.596000001,
      "rendered": "5,050,521"
    },
    "inbound_norm_jobs.avg_median_market_rate": {
      "value": 2976383.0698800003,
      "rendered": "2,976,383"
    },
    "inbound_norm_jobs.avg_min_market_rate": {
      "value": 2681912.0385200004,
      "rendered": "2,681,912"
    },
    "inbound_norm_jobs.difference_from_median": {
      "value": 0.6968651136036814,
      "rendered": "70%"
    },
    "inbound_norm_jobs.avg_max_market_rate": {
      "value": 3533652.3763200003,
      "rendered": "3,533,652"
    },
    "inbound_norm_jobs.avg_compensation_sort": {
      "value": 5050520.596000001,
      "rendered": "5,050,520.596000001"
    },
    "inbound_norm_jobs.currency": {
      "value": "₹"
    }
  },
  {
    "inbound_norm_jobs.job_id": {
      "value": "26773001c7e0bdce800df42715f45aa6"
    },
    "inbound_norm_jobs.job_title": {
      "value": "Retail Sales Associate"
    },
    "inbound_norm_jobs.selected_dimension": {
      "value": "Retail"
    },
    "inbound_norm_jobs.avg_compensation": {
      "value": 5050520.596000001,
      "rendered": "5,050,521"
    },
    "inbound_norm_jobs.avg_median_market_rate": {
      "value": 2449930.49928,
      "rendered": "2,449,930"
    },
    "inbound_norm_jobs.avg_min_market_rate": {
      "value": 2007367.9318000001,
      "rendered": "2,007,368"
    },
    "inbound_norm_jobs.difference_from_median": {
      "value": 1.0614954577218731,
      "rendered": "106%"
    },
    "inbound_norm_jobs.avg_max_market_rate": {
      "value": 2873660.61708,
      "rendered": "2,873,661"
    },
    "inbound_norm_jobs.avg_compensation_sort": {
      "value": 5050520.596000001,
      "rendered": "5,050,520.596000001"
    },
    "inbound_norm_jobs.currency": {
      "value": "₹"
    }
  },
  {
    "inbound_norm_jobs.job_id": {
      "value": "403f545ba561c3513434609e4fa65ffa"
    },
    "inbound_norm_jobs.job_title": {
      "value": "Retail Sales Associate"
    },
    "inbound_norm_jobs.selected_dimension": {
      "value": "Retail"
    },
    "inbound_norm_jobs.avg_compensation": {
      "value": 5050520.596000001,
      "rendered": "5,050,521"
    },
    "inbound_norm_jobs.avg_median_market_rate": {
      "value": 2309543.1471200003,
      "rendered": "2,309,543"
    },
    "inbound_norm_jobs.avg_min_market_rate": {
      "value": 2038184.66764,
      "rendered": "2,038,185"
    },
    "inbound_norm_jobs.difference_from_median": {
      "value": 1.1868050407709414,
      "rendered": "119%"
    },
    "inbound_norm_jobs.avg_max_market_rate": {
      "value": 2670783.7728000004,
      "rendered": "2,670,784"
    },
    "inbound_norm_jobs.avg_compensation_sort": {
      "value": 5050520.596000001,
      "rendered": "5,050,520.596000001"
    },
    "inbound_norm_jobs.currency": {
      "value": "₹"
    }
  },
  {
    "inbound_norm_jobs.job_id": {
      "value": "3df80b472bca474ed59fc36132c509d2"
    },
    "inbound_norm_jobs.job_title": {
      "value": "Retail Sales Associate"
    },
    "inbound_norm_jobs.selected_dimension": {
      "value": "Retail"
    },
    "inbound_norm_jobs.avg_compensation": {
      "value": 5050520.596000001,
      "rendered": "5,050,521"
    },
    "inbound_norm_jobs.avg_median_market_rate": {
      "value": 2439658.254,
      "rendered": "2,439,658"
    },
    "inbound_norm_jobs.avg_min_market_rate": {
      "value": 2039896.70852,
      "rendered": "2,039,897"
    },
    "inbound_norm_jobs.difference_from_median": {
      "value": 1.0701754385964914,
      "rendered": "107%"
    },
    "inbound_norm_jobs.avg_max_market_rate": {
      "value": 2967822.86548,
      "rendered": "2,967,823"
    },
    "inbound_norm_jobs.avg_compensation_sort": {
      "value": 5050520.596000001,
      "rendered": "5,050,520.596000001"
    },
    "inbound_norm_jobs.currency": {
      "value": "₹"
    }
  },
  {
    "inbound_norm_jobs.job_id": {
      "value": "45857fbee8a01dc27e2883a9ce20e4e0"
    },
    "inbound_norm_jobs.job_title": {
      "value": "Retail Sales Associate"
    },
    "inbound_norm_jobs.selected_dimension": {
      "value": "Retail"
    },
    "inbound_norm_jobs.avg_compensation": {
      "value": 5050520.596000001,
      "rendered": "5,050,521"
    },
    "inbound_norm_jobs.avg_median_market_rate": {
      "value": 2976383.0698800003,
      "rendered": "2,976,383"
    },
    "inbound_norm_jobs.avg_min_market_rate": {
      "value": 2681912.0385200004,
      "rendered": "2,681,912"
    },
    "inbound_norm_jobs.difference_from_median": {
      "value": 0.6968651136036814,
      "rendered": "70%"
    },
    "inbound_norm_jobs.avg_max_market_rate": {
      "value": 3533652.3763200003,
      "rendered": "3,533,652"
    },
    "inbound_norm_jobs.avg_compensation_sort": {
      "value": 5050520.596000001,
      "rendered": "5,050,520.596000001"
    },
    "inbound_norm_jobs.currency": {
      "value": "₹"
    }
  },
  {
    "inbound_norm_jobs.job_id": {
      "value": "0c33c000c1bb8941cc379398f43d47ab"
    },
    "inbound_norm_jobs.job_title": {
      "value": "Retail Sales Associate"
    },
    "inbound_norm_jobs.selected_dimension": {
      "value": "Retail"
    },
    "inbound_norm_jobs.avg_compensation": {
      "value": 5050520.596000001,
      "rendered": "5,050,521"
    },
    "inbound_norm_jobs.avg_median_market_rate": {
      "value": 2939574.1909600003,
      "rendered": "2,939,574"
    },
    "inbound_norm_jobs.avg_min_market_rate": {
      "value": 2674207.8545600004,
      "rendered": "2,674,208"
    },
    "inbound_norm_jobs.difference_from_median": {
      "value": 0.7181129877693653,
      "rendered": "72%"
    },
    "inbound_norm_jobs.avg_max_market_rate": {
      "value": 3200660.42516,
      "rendered": "3,200,660"
    },
    "inbound_norm_jobs.avg_compensation_sort": {
      "value": 5050520.596000001,
      "rendered": "5,050,520.596000001"
    },
    "inbound_norm_jobs.currency": {
      "value": "₹"
    }
  },
  {
    "inbound_norm_jobs.job_id": {
      "value": "a5d68aa9713b0c79be37cbfe899b5253"
    },
    "inbound_norm_jobs.job_title": {
      "value": "Retail Sales Associate"
    },
    "inbound_norm_jobs.selected_dimension": {
      "value": "Retail"
    },
    "inbound_norm_jobs.avg_compensation": {
      "value": 5050520.596000001,
      "rendered": "5,050,521"
    },
    "inbound_norm_jobs.avg_median_market_rate": {
      "value": 2669927.7523600003,
      "rendered": "2,669,928"
    },
    "inbound_norm_jobs.avg_min_market_rate": {
      "value": 2372032.6392400004,
      "rendered": "2,372,033"
    },
    "inbound_norm_jobs.difference_from_median": {
      "value": 0.8916319333119591,
      "rendered": "89%"
    },
    "inbound_norm_jobs.avg_max_market_rate": {
      "value": 3194668.2820800003,
      "rendered": "3,194,668"
    },
    "inbound_norm_jobs.avg_compensation_sort": {
      "value": 5050520.596000001,
      "rendered": "5,050,520.596000001"
    },
    "inbound_norm_jobs.currency": {
      "value": "₹"
    }
  },
  {
    "inbound_norm_jobs.job_id": {
      "value": "9d22b1ffbf6b40a87a5ee375451d7ec2"
    },
    "inbound_norm_jobs.job_title": {
      "value": "Retail Sales Associate"
    },
    "inbound_norm_jobs.selected_dimension": {
      "value": "Retail"
    },
    "inbound_norm_jobs.avg_compensation": {
      "value": 5050520.596000001,
      "rendered": "5,050,521"
    },
    "inbound_norm_jobs.avg_median_market_rate": {
      "value": 2519268.15492,
      "rendered": "2,519,268"
    },
    "inbound_norm_jobs.avg_min_market_rate": {
      "value": 2176859.97892,
      "rendered": "2,176,860"
    },
    "inbound_norm_jobs.difference_from_median": {
      "value": 1.0047570506286105,
      "rendered": "100%"
    },
    "inbound_norm_jobs.avg_max_market_rate": {
      "value": 3050856.84816,
      "rendered": "3,050,857"
    },
    "inbound_norm_jobs.avg_compensation_sort": {
      "value": 5050520.596000001,
      "rendered": "5,050,520.596000001"
    },
    "inbound_norm_jobs.currency": {
      "value": "₹"
    }
  },
  {
    "inbound_norm_jobs.job_id": {
      "value": "5c16964f3007d02d3c89c93af70eabef"
    },
    "inbound_norm_jobs.job_title": {
      "value": "Spanish Bilingual Retail Sales Associate"
    },
    "inbound_norm_jobs.selected_dimension": {
      "value": "Retail"
    },
    "inbound_norm_jobs.avg_compensation": {
      "value": 5050520.596000001,
      "rendered": "5,050,521"
    },
    "inbound_norm_jobs.avg_median_market_rate": {
      "value": 2306975.0858,
      "rendered": "2,306,975"
    },
    "inbound_norm_jobs.avg_min_market_rate": {
      "value": 1860988.43656,
      "rendered": "1,860,988"
    },
    "inbound_norm_jobs.difference_from_median": {
      "value": 1.1892393320964754,
      "rendered": "119%"
    },
    "inbound_norm_jobs.avg_max_market_rate": {
      "value": 2714440.8152400004,
      "rendered": "2,714,441"
    },
    "inbound_norm_jobs.avg_compensation_sort": {
      "value": 5050520.596000001,
      "rendered": "5,050,520.596000001"
    },
    "inbound_norm_jobs.currency": {
      "value": "₹"
    }
  },
  {
    "inbound_norm_jobs.job_id": {
      "value": "c91f73c27be877545cf75828ffc7e46c"
    },
    "inbound_norm_jobs.job_title": {
      "value": "Retail Sales Associate"
    },
    "inbound_norm_jobs.selected_dimension": {
      "value": "Retail"
    },
    "inbound_norm_jobs.avg_compensation": {
      "value": 5050520.596000001,
      "rendered": "5,050,521"
    },
    "inbound_norm_jobs.avg_median_market_rate": {
      "value": 2480747.2351200003,
      "rendered": "2,480,747"
    },
    "inbound_norm_jobs.avg_min_market_rate": {
      "value": 2067289.3626,
      "rendered": "2,067,289"
    },
    "inbound_norm_jobs.difference_from_median": {
      "value": 1.0358868184955141,
      "rendered": "104%"
    },
    "inbound_norm_jobs.avg_max_market_rate": {
      "value": 2910469.4960000003,
      "rendered": "2,910,469"
    },
    "inbound_norm_jobs.avg_compensation_sort": {
      "value": 5050520.596000001,
      "rendered": "5,050,520.596000001"
    },
    "inbound_norm_jobs.currency": {
      "value": "₹"
    }
  },
  {
    "inbound_norm_jobs.job_id": {
      "value": "513cc120e440a4e2b70ca9b2d872d6d3"
    },
    "inbound_norm_jobs.job_title": {
      "value": "Retail Sales Associate"
    },
    "inbound_norm_jobs.selected_dimension": {
      "value": "Retail"
    },
    "inbound_norm_jobs.avg_compensation": {
      "value": 5050520.596000001,
      "rendered": "5,050,521"
    },
    "inbound_norm_jobs.avg_median_market_rate": {
      "value": 2519268.15492,
      "rendered": "2,519,268"
    },
    "inbound_norm_jobs.avg_min_market_rate": {
      "value": 2176859.97892,
      "rendered": "2,176,860"
    },
    "inbound_norm_jobs.difference_from_median": {
      "value": 1.0047570506286105,
      "rendered": "100%"
    },
    "inbound_norm_jobs.avg_max_market_rate": {
      "value": 3050856.84816,
      "rendered": "3,050,857"
    },
    "inbound_norm_jobs.avg_compensation_sort": {
      "value": 5050520.596000001,
      "rendered": "5,050,520.596000001"
    },
    "inbound_norm_jobs.currency": {
      "value": "₹"
    }
  },
  {
    "inbound_norm_jobs.job_id": {
      "value": "b9fbc87ff31d2ce6f2ec79d0040f738c"
    },
    "inbound_norm_jobs.job_title": {
      "value": "Retail Sales Associate - Kiosk",
      "filterable_value": "\"Retail Sales Associate - Kiosk\""
    },
    "inbound_norm_jobs.selected_dimension": {
      "value": "Retail"
    },
    "inbound_norm_jobs.avg_compensation": {
      "value": 4879316.508,
      "rendered": "4,879,317"
    },
    "inbound_norm_jobs.avg_median_market_rate": {
      "value": 2519268.15492,
      "rendered": "2,519,268"
    },
    "inbound_norm_jobs.avg_min_market_rate": {
      "value": 2176859.97892,
      "rendered": "2,176,860"
    },
    "inbound_norm_jobs.difference_from_median": {
      "value": 0.9367991845056066,
      "rendered": "94%"
    },
    "inbound_norm_jobs.avg_max_market_rate": {
      "value": 3050856.84816,
      "rendered": "3,050,857"
    },
    "inbound_norm_jobs.avg_compensation_sort": {
      "value": 4879316.508,
      "rendered": "4,879,316.508"
    },
    "inbound_norm_jobs.currency": {
      "value": "₹"
    }
  },
  {
    "inbound_norm_jobs.job_id": {
      "value": "e3cc31b9f3636083ff1672c267d41679"
    },
    "inbound_norm_jobs.job_title": {
      "value": "Retail Sales Associate"
    },
    "inbound_norm_jobs.selected_dimension": {
      "value": "Retail"
    },
    "inbound_norm_jobs.avg_compensation": {
      "value": 3739097.2819200004,
      "rendered": "3,739,097"
    },
    "inbound_norm_jobs.avg_median_market_rate": {
      "value": 2607438.26024,
      "rendered": "2,607,438"
    },
    "inbound_norm_jobs.avg_min_market_rate": {
      "value": 2275302.32952,
      "rendered": "2,275,302"
    },
    "inbound_norm_jobs.difference_from_median": {
      "value": 0.43401181877872624,
      "rendered": "43%"
    },
    "inbound_norm_jobs.avg_max_market_rate": {
      "value": 3085953.6862000003,
      "rendered": "3,085,954"
    },
    "inbound_norm_jobs.avg_compensation_sort": {
      "value": 3739097.2819200004,
      "rendered": "3,739,097.2819200004"
    },
    "inbound_norm_jobs.currency": {
      "value": "₹"
    }
  },
  {
    "inbound_norm_jobs.job_id": {
      "value": "601142c50e97417acf7de2966c555365"
    },
    "inbound_norm_jobs.job_title": {
      "value": "Retail Sales Associate"
    },
    "inbound_norm_jobs.selected_dimension": {
      "value": "Retail"
    },
    "inbound_norm_jobs.avg_compensation": {
      "value": 3739097.2819200004,
      "rendered": "3,739,097"
    },
    "inbound_norm_jobs.avg_median_market_rate": {
      "value": 2408841.51816,
      "rendered": "2,408,842"
    },
    "inbound_norm_jobs.avg_min_market_rate": {
      "value": 1991959.5638800003,
      "rendered": "1,991,960"
    },
    "inbound_norm_jobs.difference_from_median": {
      "value": 0.5522388059701494,
      "rendered": "55%"
    },
    "inbound_norm_jobs.avg_max_market_rate": {
      "value": 2850548.0652,
      "rendered": "2,850,548"
    },
    "inbound_norm_jobs.avg_compensation_sort": {
      "value": 3739097.2819200004,
      "rendered": "3,739,097.2819200004"
    },
    "inbound_norm_jobs.currency": {
      "value": "₹"
    }
  },
  {
    "inbound_norm_jobs.job_id": {
      "value": "38b21b14773fb2fa2879f8c7033d19ee"
    },
    "inbound_norm_jobs.job_title": {
      "value": "Retail Sales Associate"
    },
    "inbound_norm_jobs.selected_dimension": {
      "value": "Retail"
    },
    "inbound_norm_jobs.avg_compensation": {
      "value": 3739097.2819200004,
      "rendered": "3,739,097"
    },
    "inbound_norm_jobs.avg_median_market_rate": {
      "value": 2689616.22248,
      "rendered": "2,689,616"
    },
    "inbound_norm_jobs.avg_min_market_rate": {
      "value": 2497867.64392,
      "rendered": "2,497,868"
    },
    "inbound_norm_jobs.difference_from_median": {
      "value": 0.39019732654360295,
      "rendered": "39%"
    },
    "inbound_norm_jobs.avg_max_market_rate": {
      "value": 3124474.606,
      "rendered": "3,124,475"
    },
    "inbound_norm_jobs.avg_compensation_sort": {
      "value": 3739097.2819200004,
      "rendered": "3,739,097.2819200004"
    },
    "inbound_norm_jobs.currency": {
      "value": "₹"
    }
  },
  {
    "inbound_norm_jobs.job_id": {
      "value": "1fcfa3a5e59255477ce456fdcb7d2bee"
    },
    "inbound_norm_jobs.job_title": {
      "value": "Retail Sales Associate"
    },
    "inbound_norm_jobs.selected_dimension": {
      "value": "Retail"
    },
    "inbound_norm_jobs.avg_compensation": {
      "value": 3739097.2819200004,
      "rendered": "3,739,097"
    },
    "inbound_norm_jobs.avg_median_market_rate": {
      "value": 2488451.4190800004,
      "rendered": "2,488,451"
    },
    "inbound_norm_jobs.avg_min_market_rate": {
      "value": 2100674.15976,
      "rendered": "2,100,674"
    },
    "inbound_norm_jobs.difference_from_median": {
      "value": 0.5025799793601651,
      "rendered": "50%"
    },
    "inbound_norm_jobs.avg_max_market_rate": {
      "value": 3013191.9488000004,
      "rendered": "3,013,192"
    },
    "inbound_norm_jobs.avg_compensation_sort": {
      "value": 3739097.2819200004,
      "rendered": "3,739,097.2819200004"
    },
    "inbound_norm_jobs.currency": {
      "value": "₹"
    }
  },
  {
    "inbound_norm_jobs.job_id": {
      "value": "54651eb5df9bd3e46f79bb01f573f5e7"
    },
    "inbound_norm_jobs.job_title": {
      "value": "Retail Sales Associate"
    },
    "inbound_norm_jobs.selected_dimension": {
      "value": "Retail"
    },
    "inbound_norm_jobs.avg_compensation": {
      "value": 3739097.2819200004,
      "rendered": "3,739,097"
    },
    "inbound_norm_jobs.avg_median_market_rate": {
      "value": 2485883.35776,
      "rendered": "2,485,883"
    },
    "inbound_norm_jobs.avg_min_market_rate": {
      "value": 2226509.16444,
      "rendered": "2,226,509"
    },
    "inbound_norm_jobs.difference_from_median": {
      "value": 0.5041322314049589,
      "rendered": "50%"
    },
    "inbound_norm_jobs.avg_max_market_rate": {
      "value": 3014047.96924,
      "rendered": "3,014,048"
    },
    "inbound_norm_jobs.avg_compensation_sort": {
      "value": 3739097.2819200004,
      "rendered": "3,739,097.2819200004"
    },
    "inbound_norm_jobs.currency": {
      "value": "₹"
    }
  },
  {
    "inbound_norm_jobs.job_id": {
      "value": "d34953a121acb0e95c21d134d694b45e"
    },
    "inbound_norm_jobs.job_title": {
      "value": "Bilingual Retail Sales Associate"
    },
    "inbound_norm_jobs.selected_dimension": {
      "value": "Retail"
    },
    "inbound_norm_jobs.avg_compensation": {
      "value": 3739097.2819200004,
      "rendered": "3,739,097"
    },
    "inbound_norm_jobs.avg_median_market_rate": {
      "value": 2684480.0998400003,
      "rendered": "2,684,480"
    },
    "inbound_norm_jobs.avg_min_market_rate": {
      "value": 2435378.1518,
      "rendered": "2,435,378"
    },
    "inbound_norm_jobs.difference_from_median": {
      "value": 0.3928571428571429,
      "rendered": "39%"
    },
    "inbound_norm_jobs.avg_max_market_rate": {
      "value": 3133034.8104000003,
      "rendered": "3,133,035"
    },
    "inbound_norm_jobs.avg_compensation_sort": {
      "value": 3739097.2819200004,
      "rendered": "3,739,097.2819200004"
    },
    "inbound_norm_jobs.currency": {
      "value": "₹"
    }
  },
  {
    "inbound_norm_jobs.job_id": {
      "value": "edca17923101d124f807139318c59fd0"
    },
    "inbound_norm_jobs.job_title": {
      "value": "Retail Sales Associate"
    },
    "inbound_norm_jobs.selected_dimension": {
      "value": "Retail"
    },
    "inbound_norm_jobs.avg_compensation": {
      "value": 3739097.2819200004,
      "rendered": "3,739,097"
    },
    "inbound_norm_jobs.avg_median_market_rate": {
      "value": 2485883.35776,
      "rendered": "2,485,883"
    },
    "inbound_norm_jobs.avg_min_market_rate": {
      "value": 2226509.16444,
      "rendered": "2,226,509"
    },
    "inbound_norm_jobs.difference_from_median": {
      "value": 0.5041322314049589,
      "rendered": "50%"
    },
    "inbound_norm_jobs.avg_max_market_rate": {
      "value": 3014047.96924,
      "rendered": "3,014,048"
    },
    "inbound_norm_jobs.avg_compensation_sort": {
      "value": 3739097.2819200004,
      "rendered": "3,739,097.2819200004"
    },
    "inbound_norm_jobs.currency": {
      "value": "₹"
    }
  },
  {
    "inbound_norm_jobs.job_id": {
      "value": "bcc7c27e8fb50e01fc011b5ccef016d8"
    },
    "inbound_norm_jobs.job_title": {
      "value": "Retail Sales Associate"
    },
    "inbound_norm_jobs.selected_dimension": {
      "value": "Retail"
    },
    "inbound_norm_jobs.avg_compensation": {
      "value": 3739097.2819200004,
      "rendered": "3,739,097"
    },
    "inbound_norm_jobs.avg_median_market_rate": {
      "value": 2485883.35776,
      "rendered": "2,485,883"
    },
    "inbound_norm_jobs.avg_min_market_rate": {
      "value": 2226509.16444,
      "rendered": "2,226,509"
    },
    "inbound_norm_jobs.difference_from_median": {
      "value": 0.5041322314049589,
      "rendered": "50%"
    },
    "inbound_norm_jobs.avg_max_market_rate": {
      "value": 3014047.96924,
      "rendered": "3,014,048"
    },
    "inbound_norm_jobs.avg_compensation_sort": {
      "value": 3739097.2819200004,
      "rendered": "3,739,097.2819200004"
    },
    "inbound_norm_jobs.currency": {
      "value": "₹"
    }
  },
  {
    "inbound_norm_jobs.job_id": {
      "value": "0c8ee5d040f59e85abd1f9ddee04702a"
    },
    "inbound_norm_jobs.job_title": {
      "value": "Retail Sales Associate"
    },
    "inbound_norm_jobs.selected_dimension": {
      "value": "Retail"
    },
    "inbound_norm_jobs.avg_compensation": {
      "value": 3739097.2819200004,
      "rendered": "3,739,097"
    },
    "inbound_norm_jobs.avg_median_market_rate": {
      "value": 2684480.0998400003,
      "rendered": "2,684,480"
    },
    "inbound_norm_jobs.avg_min_market_rate": {
      "value": 2435378.1518,
      "rendered": "2,435,378"
    },
    "inbound_norm_jobs.difference_from_median": {
      "value": 0.3928571428571429,
      "rendered": "39%"
    },
    "inbound_norm_jobs.avg_max_market_rate": {
      "value": 3133034.8104000003,
      "rendered": "3,133,035"
    },
    "inbound_norm_jobs.avg_compensation_sort": {
      "value": 3739097.2819200004,
      "rendered": "3,739,097.2819200004"
    },
    "inbound_norm_jobs.currency": {
      "value": "₹"
    }
  },
  {
    "inbound_norm_jobs.job_id": {
      "value": "9be7708f6fbba111fae160fbbaa5107f"
    },
    "inbound_norm_jobs.job_title": {
      "value": "Retail Sales Associate- Russian or Ukrainian Bilingual",
      "filterable_value": "\"Retail Sales Associate- Russian or Ukrainian Bilingual\""
    },
    "inbound_norm_jobs.selected_dimension": {
      "value": "Retail"
    },
    "inbound_norm_jobs.avg_compensation": {
      "value": 3739097.2819200004,
      "rendered": "3,739,097"
    },
    "inbound_norm_jobs.avg_median_market_rate": {
      "value": 2684480.0998400003,
      "rendered": "2,684,480"
    },
    "inbound_norm_jobs.avg_min_market_rate": {
      "value": 2435378.1518,
      "rendered": "2,435,378"
    },
    "inbound_norm_jobs.difference_from_median": {
      "value": 0.3928571428571429,
      "rendered": "39%"
    },
    "inbound_norm_jobs.avg_max_market_rate": {
      "value": 3133034.8104000003,
      "rendered": "3,133,035"
    },
    "inbound_norm_jobs.avg_compensation_sort": {
      "value": 3739097.2819200004,
      "rendered": "3,739,097.2819200004"
    },
    "inbound_norm_jobs.currency": {
      "value": "₹"
    }
  },
  {
    "inbound_norm_jobs.job_id": {
      "value": "7cc74a194b7bf02415573618f4deb239"
    },
    "inbound_norm_jobs.job_title": {
      "value": "Retail Sales Associate"
    },
    "inbound_norm_jobs.selected_dimension": {
      "value": "Retail"
    },
    "inbound_norm_jobs.avg_compensation": {
      "value": 3739097.2819200004,
      "rendered": "3,739,097"
    },
    "inbound_norm_jobs.avg_median_market_rate": {
      "value": 2519268.15492,
      "rendered": "2,519,268"
    },
    "inbound_norm_jobs.avg_min_market_rate": {
      "value": 2259037.9411600004,
      "rendered": "2,259,038"
    },
    "inbound_norm_jobs.difference_from_median": {
      "value": 0.48419979612640174,
      "rendered": "48%"
    },
    "inbound_norm_jobs.avg_max_market_rate": {
      "value": 2868524.49444,
      "rendered": "2,868,524"
    },
    "inbound_norm_jobs.avg_compensation_sort": {
      "value": 3739097.2819200004,
      "rendered": "3,739,097.2819200004"
    },
    "inbound_norm_jobs.currency": {
      "value": "₹"
    }
  },
  {
    "inbound_norm_jobs.job_id": {
      "value": "a0c541d3f040751b1168b8ac47ca297e"
    },
    "inbound_norm_jobs.job_title": {
      "value": "Retail Sales Associate"
    },
    "inbound_norm_jobs.selected_dimension": {
      "value": "Retail"
    },
    "inbound_norm_jobs.avg_compensation": {
      "value": 3739097.2819200004,
      "rendered": "3,739,097"
    },
    "inbound_norm_jobs.avg_median_market_rate": {
      "value": 2684480.0998400003,
      "rendered": "2,684,480"
    },
    "inbound_norm_jobs.avg_min_market_rate": {
      "value": 2435378.1518,
      "rendered": "2,435,378"
    },
    "inbound_norm_jobs.difference_from_median": {
      "value": 0.3928571428571429,
      "rendered": "39%"
    },
    "inbound_norm_jobs.avg_max_market_rate": {
      "value": 3133034.8104000003,
      "rendered": "3,133,035"
    },
    "inbound_norm_jobs.avg_compensation_sort": {
      "value": 3739097.2819200004,
      "rendered": "3,739,097.2819200004"
    },
    "inbound_norm_jobs.currency": {
      "value": "₹"
    }
  },
  {
    "inbound_norm_jobs.job_id": {
      "value": "1b08ac48f12798ba01e4379086cef410"
    },
    "inbound_norm_jobs.job_title": {
      "value": "Retail Sales Associate"
    },
    "inbound_norm_jobs.selected_dimension": {
      "value": "Retail"
    },
    "inbound_norm_jobs.avg_compensation": {
      "value": 3739097.2819200004,
      "rendered": "3,739,097"
    },
    "inbound_norm_jobs.avg_median_market_rate": {
      "value": 2485883.35776,
      "rendered": "2,485,883"
    },
    "inbound_norm_jobs.avg_min_market_rate": {
      "value": 2226509.16444,
      "rendered": "2,226,509"
    },
    "inbound_norm_jobs.difference_from_median": {
      "value": 0.5041322314049589,
      "rendered": "50%"
    },
    "inbound_norm_jobs.avg_max_market_rate": {
      "value": 3014047.96924,
      "rendered": "3,014,048"
    },
    "inbound_norm_jobs.avg_compensation_sort": {
      "value": 3739097.2819200004,
      "rendered": "3,739,097.2819200004"
    },
    "inbound_norm_jobs.currency": {
      "value": "₹"
    }
  },
  {
    "inbound_norm_jobs.job_id": {
      "value": "bce43672be4b6fb6eb4a9b8e634fdd8d"
    },
    "inbound_norm_jobs.job_title": {
      "value": "Retail Sales Associate"
    },
    "inbound_norm_jobs.selected_dimension": {
      "value": "Retail"
    },
    "inbound_norm_jobs.avg_compensation": {
      "value": 3739097.2819200004,
      "rendered": "3,739,097"
    },
    "inbound_norm_jobs.avg_median_market_rate": {
      "value": 2607438.26024,
      "rendered": "2,607,438"
    },
    "inbound_norm_jobs.avg_min_market_rate": {
      "value": 2275302.32952,
      "rendered": "2,275,302"
    },
    "inbound_norm_jobs.difference_from_median": {
      "value": 0.43401181877872624,
      "rendered": "43%"
    },
    "inbound_norm_jobs.avg_max_market_rate": {
      "value": 3085953.6862000003,
      "rendered": "3,085,954"
    },
    "inbound_norm_jobs.avg_compensation_sort": {
      "value": 3739097.2819200004,
      "rendered": "3,739,097.2819200004"
    },
    "inbound_norm_jobs.currency": {
      "value": "₹"
    }
  },
  {
    "inbound_norm_jobs.job_id": {
      "value": "b8e7b6f8af5761e3d63f73a8c220adcb"
    },
    "inbound_norm_jobs.job_title": {
      "value": "Retail Sales Associate"
    },
    "inbound_norm_jobs.selected_dimension": {
      "value": "Retail"
    },
    "inbound_norm_jobs.avg_compensation": {
      "value": 3739097.2819200004,
      "rendered": "3,739,097"
    },
    "inbound_norm_jobs.avg_median_market_rate": {
      "value": 2485883.35776,
      "rendered": "2,485,883"
    },
    "inbound_norm_jobs.avg_min_market_rate": {
      "value": 2226509.16444,
      "rendered": "2,226,509"
    },
    "inbound_norm_jobs.difference_from_median": {
      "value": 0.5041322314049589,
      "rendered": "50%"
    },
    "inbound_norm_jobs.avg_max_market_rate": {
      "value": 3014047.96924,
      "rendered": "3,014,048"
    },
    "inbound_norm_jobs.avg_compensation_sort": {
      "value": 3739097.2819200004,
      "rendered": "3,739,097.2819200004"
    },
    "inbound_norm_jobs.currency": {
      "value": "₹"
    }
  },
  {
    "inbound_norm_jobs.job_id": {
      "value": "436201520b8e7a334c2c35f7040941b2"
    },
    "inbound_norm_jobs.job_title": {
      "value": "Retail Sales Associate - Spanish Bilingual",
      "filterable_value": "\"Retail Sales Associate - Spanish Bilingual\""
    },
    "inbound_norm_jobs.selected_dimension": {
      "value": "Retail"
    },
    "inbound_norm_jobs.avg_compensation": {
      "value": 3739097.2819200004,
      "rendered": "3,739,097"
    },
    "inbound_norm_jobs.avg_median_market_rate": {
      "value": 2535532.5432800003,
      "rendered": "2,535,533"
    },
    "inbound_norm_jobs.avg_min_market_rate": {
      "value": 2218804.9804800004,
      "rendered": "2,218,805"
    },
    "inbound_norm_jobs.difference_from_median": {
      "value": 0.47467927076299793,
      "rendered": "47%"
    },
    "inbound_norm_jobs.avg_max_market_rate": {
      "value": 2969534.9063600004,
      "rendered": "2,969,535"
    },
    "inbound_norm_jobs.avg_compensation_sort": {
      "value": 3739097.2819200004,
      "rendered": "3,739,097.2819200004"
    },
    "inbound_norm_jobs.currency": {
      "value": "₹"
    }
  },
  {
    "inbound_norm_jobs.job_id": {
      "value": "d99da53a9bc587809ade6b3a33232891"
    },
    "inbound_norm_jobs.job_title": {
      "value": "Retail Sales Associate"
    },
    "inbound_norm_jobs.selected_dimension": {
      "value": "Retail"
    },
    "inbound_norm_jobs.avg_compensation": {
      "value": 3739097.2819200004,
      "rendered": "3,739,097"
    },
    "inbound_norm_jobs.avg_median_market_rate": {
      "value": 2684480.0998400003,
      "rendered": "2,684,480"
    },
    "inbound_norm_jobs.avg_min_market_rate": {
      "value": 2435378.1518,
      "rendered": "2,435,378"
    },
    "inbound_norm_jobs.difference_from_median": {
      "value": 0.3928571428571429,
      "rendered": "39%"
    },
    "inbound_norm_jobs.avg_max_market_rate": {
      "value": 3133034.8104000003,
      "rendered": "3,133,035"
    },
    "inbound_norm_jobs.avg_compensation_sort": {
      "value": 3739097.2819200004,
      "rendered": "3,739,097.2819200004"
    },
    "inbound_norm_jobs.currency": {
      "value": "₹"
    }
  },
  {
    "inbound_norm_jobs.job_id": {
      "value": "009ce69c8019ffe1b0a610bb25be9aa1"
    },
    "inbound_norm_jobs.job_title": {
      "value": "Retail Sales Associate"
    },
    "inbound_norm_jobs.selected_dimension": {
      "value": "Retail"
    },
    "inbound_norm_jobs.avg_compensation": {
      "value": 3739097.2819200004,
      "rendered": "3,739,097"
    },
    "inbound_norm_jobs.avg_median_market_rate": {
      "value": 2684480.0998400003,
      "rendered": "2,684,480"
    },
    "inbound_norm_jobs.avg_min_market_rate": {
      "value": 2435378.1518,
      "rendered": "2,435,378"
    },
    "inbound_norm_jobs.difference_from_median": {
      "value": 0.3928571428571429,
      "rendered": "39%"
    },
    "inbound_norm_jobs.avg_max_market_rate": {
      "value": 3133034.8104000003,
      "rendered": "3,133,035"
    },
    "inbound_norm_jobs.avg_compensation_sort": {
      "value": 3739097.2819200004,
      "rendered": "3,739,097.2819200004"
    },
    "inbound_norm_jobs.currency": {
      "value": "₹"
    }
  },
  {
    "inbound_norm_jobs.job_id": {
      "value": "89578daa01f15beccf7f4c0737799d72"
    },
    "inbound_norm_jobs.job_title": {
      "value": "Bilingual Retail Sales Associate"
    },
    "inbound_norm_jobs.selected_dimension": {
      "value": "Retail"
    },
    "inbound_norm_jobs.avg_compensation": {
      "value": 3739097.2819200004,
      "rendered": "3,739,097"
    },
    "inbound_norm_jobs.avg_median_market_rate": {
      "value": 2684480.0998400003,
      "rendered": "2,684,480"
    },
    "inbound_norm_jobs.avg_min_market_rate": {
      "value": 2435378.1518,
      "rendered": "2,435,378"
    },
    "inbound_norm_jobs.difference_from_median": {
      "value": 0.3928571428571429,
      "rendered": "39%"
    },
    "inbound_norm_jobs.avg_max_market_rate": {
      "value": 3133034.8104000003,
      "rendered": "3,133,035"
    },
    "inbound_norm_jobs.avg_compensation_sort": {
      "value": 3739097.2819200004,
      "rendered": "3,739,097.2819200004"
    },
    "inbound_norm_jobs.currency": {
      "value": "₹"
    }
  },
  {
    "inbound_norm_jobs.job_id": {
      "value": "e1d32c27a5af18e177c7277b13728661"
    },
    "inbound_norm_jobs.job_title": {
      "value": "Retail Sales Associate"
    },
    "inbound_norm_jobs.selected_dimension": {
      "value": "Retail"
    },
    "inbound_norm_jobs.avg_compensation": {
      "value": 3739097.2819200004,
      "rendered": "3,739,097"
    },
    "inbound_norm_jobs.avg_median_market_rate": {
      "value": 2485883.35776,
      "rendered": "2,485,883"
    },
    "inbound_norm_jobs.avg_min_market_rate": {
      "value": 2226509.16444,
      "rendered": "2,226,509"
    },
    "inbound_norm_jobs.difference_from_median": {
      "value": 0.5041322314049589,
      "rendered": "50%"
    },
    "inbound_norm_jobs.avg_max_market_rate": {
      "value": 3014047.96924,
      "rendered": "3,014,048"
    },
    "inbound_norm_jobs.avg_compensation_sort": {
      "value": 3739097.2819200004,
      "rendered": "3,739,097.2819200004"
    },
    "inbound_norm_jobs.currency": {
      "value": "₹"
    }
  },
  {
    "inbound_norm_jobs.job_id": {
      "value": "cd890792eef4782d8d1063e78e3d6b93"
    },
    "inbound_norm_jobs.job_title": {
      "value": "Retail Sales Associate"
    },
    "inbound_norm_jobs.selected_dimension": {
      "value": "Retail"
    },
    "inbound_norm_jobs.avg_compensation": {
      "value": 3739097.2819200004,
      "rendered": "3,739,097"
    },
    "inbound_norm_jobs.avg_median_market_rate": {
      "value": 2485883.35776,
      "rendered": "2,485,883"
    },
    "inbound_norm_jobs.avg_min_market_rate": {
      "value": 2226509.16444,
      "rendered": "2,226,509"
    },
    "inbound_norm_jobs.difference_from_median": {
      "value": 0.5041322314049589,
      "rendered": "50%"
    },
    "inbound_norm_jobs.avg_max_market_rate": {
      "value": 3014047.96924,
      "rendered": "3,014,048"
    },
    "inbound_norm_jobs.avg_compensation_sort": {
      "value": 3739097.2819200004,
      "rendered": "3,739,097.2819200004"
    },
    "inbound_norm_jobs.currency": {
      "value": "₹"
    }
  },
  {
    "inbound_norm_jobs.job_id": {
      "value": "23906fec1de93e0eaa2a50d56cbafcc2"
    },
    "inbound_norm_jobs.job_title": {
      "value": "Retail Sales Associate"
    },
    "inbound_norm_jobs.selected_dimension": {
      "value": "Retail"
    },
    "inbound_norm_jobs.avg_compensation": {
      "value": 3739097.2819200004,
      "rendered": "3,739,097"
    },
    "inbound_norm_jobs.avg_median_market_rate": {
      "value": 2689616.22248,
      "rendered": "2,689,616"
    },
    "inbound_norm_jobs.avg_min_market_rate": {
      "value": 2497867.64392,
      "rendered": "2,497,868"
    },
    "inbound_norm_jobs.difference_from_median": {
      "value": 0.39019732654360295,
      "rendered": "39%"
    },
    "inbound_norm_jobs.avg_max_market_rate": {
      "value": 3124474.606,
      "rendered": "3,124,475"
    },
    "inbound_norm_jobs.avg_compensation_sort": {
      "value": 3739097.2819200004,
      "rendered": "3,739,097.2819200004"
    },
    "inbound_norm_jobs.currency": {
      "value": "₹"
    }
  },
  {
    "inbound_norm_jobs.job_id": {
      "value": "d131815adafed0d577576008fa7a5a1c"
    },
    "inbound_norm_jobs.job_title": {
      "value": "Retail Sales Associate"
    },
    "inbound_norm_jobs.selected_dimension": {
      "value": "Retail"
    },
    "inbound_norm_jobs.avg_compensation": {
      "value": 3739097.2819200004,
      "rendered": "3,739,097"
    },
    "inbound_norm_jobs.avg_median_market_rate": {
      "value": 2684480.0998400003,
      "rendered": "2,684,480"
    },
    "inbound_norm_jobs.avg_min_market_rate": {
      "value": 2435378.1518,
      "rendered": "2,435,378"
    },
    "inbound_norm_jobs.difference_from_median": {
      "value": 0.3928571428571429,
      "rendered": "39%"
    },
    "inbound_norm_jobs.avg_max_market_rate": {
      "value": 3133034.8104000003,
      "rendered": "3,133,035"
    },
    "inbound_norm_jobs.avg_compensation_sort": {
      "value": 3739097.2819200004,
      "rendered": "3,739,097.2819200004"
    },
    "inbound_norm_jobs.currency": {
      "value": "₹"
    }
  },
  {
    "inbound_norm_jobs.job_id": {
      "value": "5b338b4a2dad7fba8bd3e4cacb57df55"
    },
    "inbound_norm_jobs.job_title": {
      "value": "Retail Sales Associate"
    },
    "inbound_norm_jobs.selected_dimension": {
      "value": "Retail"
    },
    "inbound_norm_jobs.avg_compensation": {
      "value": 3739097.2819200004,
      "rendered": "3,739,097"
    },
    "inbound_norm_jobs.avg_median_market_rate": {
      "value": 2408841.51816,
      "rendered": "2,408,842"
    },
    "inbound_norm_jobs.avg_min_market_rate": {
      "value": 1991959.5638800003,
      "rendered": "1,991,960"
    },
    "inbound_norm_jobs.difference_from_median": {
      "value": 0.5522388059701494,
      "rendered": "55%"
    },
    "inbound_norm_jobs.avg_max_market_rate": {
      "value": 2850548.0652,
      "rendered": "2,850,548"
    },
    "inbound_norm_jobs.avg_compensation_sort": {
      "value": 3739097.2819200004,
      "rendered": "3,739,097.2819200004"
    },
    "inbound_norm_jobs.currency": {
      "value": "₹"
    }
  },
  {
    "inbound_norm_jobs.job_id": {
      "value": "4d1bd44676c5659afe2bc637d0297d65"
    },
    "inbound_norm_jobs.job_title": {
      "value": "Retail Sales Associate"
    },
    "inbound_norm_jobs.selected_dimension": {
      "value": "Retail"
    },
    "inbound_norm_jobs.avg_compensation": {
      "value": 3739097.2819200004,
      "rendered": "3,739,097"
    },
    "inbound_norm_jobs.avg_median_market_rate": {
      "value": 2485883.35776,
      "rendered": "2,485,883"
    },
    "inbound_norm_jobs.avg_min_market_rate": {
      "value": 2226509.16444,
      "rendered": "2,226,509"
    },
    "inbound_norm_jobs.difference_from_median": {
      "value": 0.5041322314049589,
      "rendered": "50%"
    },
    "inbound_norm_jobs.avg_max_market_rate": {
      "value": 3014047.96924,
      "rendered": "3,014,048"
    },
    "inbound_norm_jobs.avg_compensation_sort": {
      "value": 3739097.2819200004,
      "rendered": "3,739,097.2819200004"
    },
    "inbound_norm_jobs.currency": {
      "value": "₹"
    }
  },
  {
    "inbound_norm_jobs.job_id": {
      "value": "465303f23c488fb73668bab64a1a44fa"
    },
    "inbound_norm_jobs.job_title": {
      "value": "Retail Sales Associate"
    },
    "inbound_norm_jobs.selected_dimension": {
      "value": "Retail"
    },
    "inbound_norm_jobs.avg_compensation": {
      "value": 3739097.2819200004,
      "rendered": "3,739,097"
    },
    "inbound_norm_jobs.avg_median_market_rate": {
      "value": 2485883.35776,
      "rendered": "2,485,883"
    },
    "inbound_norm_jobs.avg_min_market_rate": {
      "value": 2226509.16444,
      "rendered": "2,226,509"
    },
    "inbound_norm_jobs.difference_from_median": {
      "value": 0.5041322314049589,
      "rendered": "50%"
    },
    "inbound_norm_jobs.avg_max_market_rate": {
      "value": 3014047.96924,
      "rendered": "3,014,048"
    },
    "inbound_norm_jobs.avg_compensation_sort": {
      "value": 3739097.2819200004,
      "rendered": "3,739,097.2819200004"
    },
    "inbound_norm_jobs.currency": {
      "value": "₹"
    }
  },
  {
    "inbound_norm_jobs.job_id": {
      "value": "a8f3a56e073ddc8d2430c9ff9bfae39d"
    },
    "inbound_norm_jobs.job_title": {
      "value": "Retail Sales Associate"
    },
    "inbound_norm_jobs.selected_dimension": {
      "value": "Retail"
    },
    "inbound_norm_jobs.avg_compensation": {
      "value": 3739097.2819200004,
      "rendered": "3,739,097"
    },
    "inbound_norm_jobs.avg_median_market_rate": {
      "value": 2464482.84676,
      "rendered": "2,464,483"
    },
    "inbound_norm_jobs.avg_min_market_rate": {
      "value": 1975695.17552,
      "rendered": "1,975,695"
    },
    "inbound_norm_jobs.difference_from_median": {
      "value": 0.5171934699548455,
      "rendered": "52%"
    },
    "inbound_norm_jobs.avg_max_market_rate": {
      "value": 2980663.1720800004,
      "rendered": "2,980,663"
    },
    "inbound_norm_jobs.avg_compensation_sort": {
      "value": 3739097.2819200004,
      "rendered": "3,739,097.2819200004"
    },
    "inbound_norm_jobs.currency": {
      "value": "₹"
    }
  },
  {
    "inbound_norm_jobs.job_id": {
      "value": "06b45881c6109f7c7677508206613785"
    },
    "inbound_norm_jobs.job_title": {
      "value": "Retail Sales Associate"
    },
    "inbound_norm_jobs.selected_dimension": {
      "value": "Retail"
    },
    "inbound_norm_jobs.avg_compensation": {
      "value": 3739097.2819200004,
      "rendered": "3,739,097"
    },
    "inbound_norm_jobs.avg_median_market_rate": {
      "value": 2485883.35776,
      "rendered": "2,485,883"
    },
    "inbound_norm_jobs.avg_min_market_rate": {
      "value": 2226509.16444,
      "rendered": "2,226,509"
    },
    "inbound_norm_jobs.difference_from_median": {
      "value": 0.5041322314049589,
      "rendered": "50%"
    },
    "inbound_norm_jobs.avg_max_market_rate": {
      "value": 3014047.96924,
      "rendered": "3,014,048"
    },
    "inbound_norm_jobs.avg_compensation_sort": {
      "value": 3739097.2819200004,
      "rendered": "3,739,097.2819200004"
    },
    "inbound_norm_jobs.currency": {
      "value": "₹"
    }
  },
  {
    "inbound_norm_jobs.job_id": {
      "value": "2bfbbabf22b041baf74101d3e3f962fa"
    },
    "inbound_norm_jobs.job_title": {
      "value": "Retail Sales Associate"
    },
    "inbound_norm_jobs.selected_dimension": {
      "value": "Retail"
    },
    "inbound_norm_jobs.avg_compensation": {
      "value": 3739097.2819200004,
      "rendered": "3,739,097"
    },
    "inbound_norm_jobs.avg_median_market_rate": {
      "value": 2354912.23044,
      "rendered": "2,354,912"
    },
    "inbound_norm_jobs.avg_min_market_rate": {
      "value": 2053593.0355600002,
      "rendered": "2,053,593"
    },
    "inbound_norm_jobs.difference_from_median": {
      "value": 0.5877862595419848,
      "rendered": "59%"
    },
    "inbound_norm_jobs.avg_max_market_rate": {
      "value": 2792338.67528,
      "rendered": "2,792,339"
    },
    "inbound_norm_jobs.avg_compensation_sort": {
      "value": 3739097.2819200004,
      "rendered": "3,739,097.2819200004"
    },
    "inbound_norm_jobs.currency": {
      "value": "₹"
    }
  },
  {
    "inbound_norm_jobs.job_id": {
      "value": "824a462e3048b0845df1f9571116089e"
    },
    "inbound_norm_jobs.job_title": {
      "value": "Retail Sales Associate"
    },
    "inbound_norm_jobs.selected_dimension": {
      "value": "Retail"
    },
    "inbound_norm_jobs.avg_compensation": {
      "value": 3739097.2819200004,
      "rendered": "3,739,097"
    },
    "inbound_norm_jobs.avg_median_market_rate": {
      "value": 2684480.0998400003,
      "rendered": "2,684,480"
    },
    "inbound_norm_jobs.avg_min_market_rate": {
      "value": 2435378.1518,
      "rendered": "2,435,378"
    },
    "inbound_norm_jobs.difference_from_median": {
      "value": 0.3928571428571429,
      "rendered": "39%"
    },
    "inbound_norm_jobs.avg_max_market_rate": {
      "value": 3133034.8104000003,
      "rendered": "3,133,035"
    },
    "inbound_norm_jobs.avg_compensation_sort": {
      "value": 3739097.2819200004,
      "rendered": "3,739,097.2819200004"
    },
    "inbound_norm_jobs.currency": {
      "value": "₹"
    }
  },
  {
    "inbound_norm_jobs.job_id": {
      "value": "f0a26cb796276479f958bb9a620deac1"
    },
    "inbound_norm_jobs.job_title": {
      "value": "Retail Sales Associate"
    },
    "inbound_norm_jobs.selected_dimension": {
      "value": "Retail"
    },
    "inbound_norm_jobs.avg_compensation": {
      "value": 3680340.0389184,
      "rendered": "3,680,340"
    },
    "inbound_norm_jobs.avg_median_market_rate": {
      "value": 3267430.0194800003,
      "rendered": "3,267,430"
    },
    "inbound_norm_jobs.avg_min_market_rate": {
      "value": 3138170.93304,
      "rendered": "3,138,171"
    },
    "inbound_norm_jobs.difference_from_median": {
      "value": 0.12637149593921926,
      "rendered": "13%"
    },
    "inbound_norm_jobs.avg_max_market_rate": {
      "value": 3769057.99732,
      "rendered": "3,769,058"
    },
    "inbound_norm_jobs.avg_compensation_sort": {
      "value": 3680340.0389184,
      "rendered": "3,680,340.0389184"
    },
    "inbound_norm_jobs.currency": {
      "value": "₹"
    }
  },
  {
    "inbound_norm_jobs.job_id": {
      "value": "b88e5c9ca630b2b09e718751656ad34d"
    },
    "inbound_norm_jobs.job_title": {
      "value": "Retail Sales Associate Spanish Bilingual"
    },
    "inbound_norm_jobs.selected_dimension": {
      "value": "Retail"
    },
    "inbound_norm_jobs.avg_compensation": {
      "value": 3680340.0389184,
      "rendered": "3,680,340"
    },
    "inbound_norm_jobs.avg_median_market_rate": {
      "value": 3267430.0194800003,
      "rendered": "3,267,430"
    },
    "inbound_norm_jobs.avg_min_market_rate": {
      "value": 3138170.93304,
      "rendered": "3,138,171"
    },
    "inbound_norm_jobs.difference_from_median": {
      "value": 0.12637149593921926,
      "rendered": "13%"
    },
    "inbound_norm_jobs.avg_max_market_rate": {
      "value": 3769057.99732,
      "rendered": "3,769,058"
    },
    "inbound_norm_jobs.avg_compensation_sort": {
      "value": 3680340.0389184,
      "rendered": "3,680,340.0389184"
    },
    "inbound_norm_jobs.currency": {
      "value": "₹"
    }
  },
  {
    "inbound_norm_jobs.job_id": {
      "value": "b80b6658e542bc3f7534df01317810b7"
    },
    "inbound_norm_jobs.job_title": {
      "value": "Retail Sales Associate"
    },
    "inbound_norm_jobs.selected_dimension": {
      "value": "Retail"
    },
    "inbound_norm_jobs.avg_compensation": {
      "value": 3680340.0389184,
      "rendered": "3,680,340"
    },
    "inbound_norm_jobs.avg_median_market_rate": {
      "value": 3267430.0194800003,
      "rendered": "3,267,430"
    },
    "inbound_norm_jobs.avg_min_market_rate": {
      "value": 3138170.93304,
      "rendered": "3,138,171"
    },
    "inbound_norm_jobs.difference_from_median": {
      "value": 0.12637149593921926,
      "rendered": "13%"
    },
    "inbound_norm_jobs.avg_max_market_rate": {
      "value": 3769057.99732,
      "rendered": "3,769,058"
    },
    "inbound_norm_jobs.avg_compensation_sort": {
      "value": 3680340.0389184,
      "rendered": "3,680,340.0389184"
    },
    "inbound_norm_jobs.currency": {
      "value": "₹"
    }
  },
  {
    "inbound_norm_jobs.job_id": {
      "value": "b6ecd77fe34509420b1a173c02e325c6"
    },
    "inbound_norm_jobs.job_title": {
      "value": "Retail Sales Associate"
    },
    "inbound_norm_jobs.selected_dimension": {
      "value": "Retail"
    },
    "inbound_norm_jobs.avg_compensation": {
      "value": 3509409.8774592,
      "rendered": "3,509,410"
    },
    "inbound_norm_jobs.avg_median_market_rate": {
      "value": 3128754.7082,
      "rendered": "3,128,755"
    },
    "inbound_norm_jobs.avg_min_market_rate": {
      "value": 2960118.68152,
      "rendered": "2,960,119"
    },
    "inbound_norm_jobs.difference_from_median": {
      "value": 0.12166347469220241,
      "rendered": "12%"
    },
    "inbound_norm_jobs.avg_max_market_rate": {
      "value": 3638086.87,
      "rendered": "3,638,087"
    },
    "inbound_norm_jobs.avg_compensation_sort": {
      "value": 3509409.8774592,
      "rendered": "3,509,409.8774592"
    },
    "inbound_norm_jobs.currency": {
      "value": "₹"
    }
  },
  {
    "inbound_norm_jobs.job_id": {
      "value": "fc0d1654149e8e8f6ed9d478a4a15841"
    },
    "inbound_norm_jobs.job_title": {
      "value": "Bilingual Retail Sales Associate"
    },
    "inbound_norm_jobs.selected_dimension": {
      "value": "Retail"
    },
    "inbound_norm_jobs.avg_compensation": {
      "value": 3509409.8774592,
      "rendered": "3,509,410"
    },
    "inbound_norm_jobs.avg_median_market_rate": {
      "value": 2976383.0698800003,
      "rendered": "2,976,383"
    },
    "inbound_norm_jobs.avg_min_market_rate": {
      "value": 2681912.0385200004,
      "rendered": "2,681,912"
    },
    "inbound_norm_jobs.difference_from_median": {
      "value": 0.17908541846419318,
      "rendered": "18%"
    },
    "inbound_norm_jobs.avg_max_market_rate": {
      "value": 3533652.3763200003,
      "rendered": "3,533,652"
    },
    "inbound_norm_jobs.avg_compensation_sort": {
      "value": 3509409.8774592,
      "rendered": "3,509,409.8774592"
    },
    "inbound_norm_jobs.currency": {
      "value": "₹"
    }
  },
  {
    "inbound_norm_jobs.job_id": {
      "value": "1cf70530498450fab8c6d2e50cccb446"
    },
    "inbound_norm_jobs.job_title": {
      "value": "Retail Sales Associate"
    },
    "inbound_norm_jobs.selected_dimension": {
      "value": "Retail"
    },
    "inbound_norm_jobs.avg_compensation": {
      "value": 3509409.8774592,
      "rendered": "3,509,410"
    },
    "inbound_norm_jobs.avg_median_market_rate": {
      "value": 3128754.7082,
      "rendered": "3,128,755"
    },
    "inbound_norm_jobs.avg_min_market_rate": {
      "value": 2960118.68152,
      "rendered": "2,960,119"
    },
    "inbound_norm_jobs.difference_from_median": {
      "value": 0.12166347469220241,
      "rendered": "12%"
    },
    "inbound_norm_jobs.avg_max_market_rate": {
      "value": 3638086.87,
      "rendered": "3,638,087"
    },
    "inbound_norm_jobs.avg_compensation_sort": {
      "value": 3509409.8774592,
      "rendered": "3,509,409.8774592"
    },
    "inbound_norm_jobs.currency": {
      "value": "₹"
    }
  },
  {
    "inbound_norm_jobs.job_id": {
      "value": "0d908e22d277c1fb71b6c4043dec8ae9"
    },
    "inbound_norm_jobs.job_title": {
      "value": "Retail Sales Associate"
    },
    "inbound_norm_jobs.selected_dimension": {
      "value": "Retail"
    },
    "inbound_norm_jobs.avg_compensation": {
      "value": 3509409.8774592,
      "rendered": "3,509,410"
    },
    "inbound_norm_jobs.avg_median_market_rate": {
      "value": 3128754.7082,
      "rendered": "3,128,755"
    },
    "inbound_norm_jobs.avg_min_market_rate": {
      "value": 2960118.68152,
      "rendered": "2,960,119"
    },
    "inbound_norm_jobs.difference_from_median": {
      "value": 0.12166347469220241,
      "rendered": "12%"
    },
    "inbound_norm_jobs.avg_max_market_rate": {
      "value": 3638086.87,
      "rendered": "3,638,087"
    },
    "inbound_norm_jobs.avg_compensation_sort": {
      "value": 3509409.8774592,
      "rendered": "3,509,409.8774592"
    },
    "inbound_norm_jobs.currency": {
      "value": "₹"
    }
  },
  {
    "inbound_norm_jobs.job_id": {
      "value": "f29db3945d15cf2634d04c0c818da6c1"
    },
    "inbound_norm_jobs.job_title": {
      "value": "Retail Sales Associate"
    },
    "inbound_norm_jobs.selected_dimension": {
      "value": "Retail"
    },
    "inbound_norm_jobs.avg_compensation": {
      "value": 3509409.8774592,
      "rendered": "3,509,410"
    },
    "inbound_norm_jobs.avg_median_market_rate": {
      "value": 3267430.0194800003,
      "rendered": "3,267,430"
    },
    "inbound_norm_jobs.avg_min_market_rate": {
      "value": 3138170.93304,
      "rendered": "3,138,171"
    },
    "inbound_norm_jobs.difference_from_median": {
      "value": 0.07405816085931355,
      "rendered": "7%"
    },
    "inbound_norm_jobs.avg_max_market_rate": {
      "value": 3769057.99732,
      "rendered": "3,769,058"
    },
    "inbound_norm_jobs.avg_compensation_sort": {
      "value": 3509409.8774592,
      "rendered": "3,509,409.8774592"
    },
    "inbound_norm_jobs.currency": {
      "value": "₹"
    }
  },
  {
    "inbound_norm_jobs.job_id": {
      "value": "193e2ad0efb2a66390842c805433e2af"
    },
    "inbound_norm_jobs.job_title": {
      "value": "Retail Sales Associate"
    },
    "inbound_norm_jobs.selected_dimension": {
      "value": "Retail"
    },
    "inbound_norm_jobs.avg_compensation": {
      "value": 3509409.8774592,
      "rendered": "3,509,410"
    },
    "inbound_norm_jobs.avg_median_market_rate": {
      "value": 3128754.7082,
      "rendered": "3,128,755"
    },
    "inbound_norm_jobs.avg_min_market_rate": {
      "value": 2960118.68152,
      "rendered": "2,960,119"
    },
    "inbound_norm_jobs.difference_from_median": {
      "value": 0.12166347469220241,
      "rendered": "12%"
    },
    "inbound_norm_jobs.avg_max_market_rate": {
      "value": 3638086.87,
      "rendered": "3,638,087"
    },
    "inbound_norm_jobs.avg_compensation_sort": {
      "value": 3509409.8774592,
      "rendered": "3,509,409.8774592"
    },
    "inbound_norm_jobs.currency": {
      "value": "₹"
    }
  },
  {
    "inbound_norm_jobs.job_id": {
      "value": "2157e45840bb44a758bfcd81fe803069"
    },
    "inbound_norm_jobs.job_title": {
      "value": "Retail Sales Associate"
    },
    "inbound_norm_jobs.selected_dimension": {
      "value": "Retail"
    },
    "inbound_norm_jobs.avg_compensation": {
      "value": 3509409.8774592,
      "rendered": "3,509,410"
    },
    "inbound_norm_jobs.avg_median_market_rate": {
      "value": 3267430.0194800003,
      "rendered": "3,267,430"
    },
    "inbound_norm_jobs.avg_min_market_rate": {
      "value": 3138170.93304,
      "rendered": "3,138,171"
    },
    "inbound_norm_jobs.difference_from_median": {
      "value": 0.07405816085931355,
      "rendered": "7%"
    },
    "inbound_norm_jobs.avg_max_market_rate": {
      "value": 3769057.99732,
      "rendered": "3,769,058"
    },
    "inbound_norm_jobs.avg_compensation_sort": {
      "value": 3509409.8774592,
      "rendered": "3,509,409.8774592"
    },
    "inbound_norm_jobs.currency": {
      "value": "₹"
    }
  },
  {
    "inbound_norm_jobs.job_id": {
      "value": "957ad7940eeb87c44bb60240e694dafc"
    },
    "inbound_norm_jobs.job_title": {
      "value": "Retail Sales Associate"
    },
    "inbound_norm_jobs.selected_dimension": {
      "value": "Retail"
    },
    "inbound_norm_jobs.avg_compensation": {
      "value": 3253014.6352704,
      "rendered": "3,253,015"
    },
    "inbound_norm_jobs.avg_median_market_rate": {
      "value": 2913037.55732,
      "rendered": "2,913,038"
    },
    "inbound_norm_jobs.avg_min_market_rate": {
      "value": 2709304.6926,
      "rendered": "2,709,305"
    },
    "inbound_norm_jobs.difference_from_median": {
      "value": 0.11670878636497202,
      "rendered": "12%"
    },
    "inbound_norm_jobs.avg_max_market_rate": {
      "value": 3151867.2600800004,
      "rendered": "3,151,867"
    },
    "inbound_norm_jobs.avg_compensation_sort": {
      "value": 3253014.6352704,
      "rendered": "3,253,014.6352704"
    },
    "inbound_norm_jobs.currency": {
      "value": "₹"
    }
  },
  {
    "inbound_norm_jobs.job_id": {
      "value": "1f717355328f3e00ffe93b79b3d54ba2"
    },
    "inbound_norm_jobs.job_title": {
      "value": "Retail Sales Associate"
    },
    "inbound_norm_jobs.selected_dimension": {
      "value": "Retail"
    },
    "inbound_norm_jobs.avg_compensation": {
      "value": 3253014.6352704,
      "rendered": "3,253,015"
    },
    "inbound_norm_jobs.avg_median_market_rate": {
      "value": 2847980.00388,
      "rendered": "2,847,980"
    },
    "inbound_norm_jobs.avg_min_market_rate": {
      "value": 2693040.3042400004,
      "rendered": "2,693,040"
    },
    "inbound_norm_jobs.difference_from_median": {
      "value": 0.14221821460775463,
      "rendered": "14%"
    },
    "inbound_norm_jobs.avg_max_market_rate": {
      "value": 3104786.1358800004,
      "rendered": "3,104,786"
    },
    "inbound_norm_jobs.avg_compensation_sort": {
      "value": 3253014.6352704,
      "rendered": "3,253,014.6352704"
    },
    "inbound_norm_jobs.currency": {
      "value": "₹"
    }
  },
  {
    "inbound_norm_jobs.job_id": {
      "value": "e80e973dfa11dd7633bb112f674772a6"
    },
    "inbound_norm_jobs.job_title": {
      "value": "Retail Sales Associate"
    },
    "inbound_norm_jobs.selected_dimension": {
      "value": "Retail"
    },
    "inbound_norm_jobs.avg_compensation": {
      "value": 3253014.6352704,
      "rendered": "3,253,015"
    },
    "inbound_norm_jobs.avg_median_market_rate": {
      "value": 2925877.8639200004,
      "rendered": "2,925,878"
    },
    "inbound_norm_jobs.avg_min_market_rate": {
      "value": 2731561.2240400002,
      "rendered": "2,731,561"
    },
    "inbound_norm_jobs.difference_from_median": {
      "value": 0.11180807489760078,
      "rendered": "11%"
    },
    "inbound_norm_jobs.avg_max_market_rate": {
      "value": 3158715.4236000003,
      "rendered": "3,158,715"
    },
    "inbound_norm_jobs.avg_compensation_sort": {
      "value": 3253014.6352704,
      "rendered": "3,253,014.6352704"
    },
    "inbound_norm_jobs.currency": {
      "value": "₹"
    }
  },
  {
    "inbound_norm_jobs.job_id": {
      "value": "c491208a5272bf7e1da6cef216283717"
    },
    "inbound_norm_jobs.job_title": {
      "value": "Retail Sales Associate"
    },
    "inbound_norm_jobs.selected_dimension": {
      "value": "Retail"
    },
    "inbound_norm_jobs.avg_compensation": {
      "value": 3253014.6352704,
      "rendered": "3,253,015"
    },
    "inbound_norm_jobs.avg_median_market_rate": {
      "value": 2925877.8639200004,
      "rendered": "2,925,878"
    },
    "inbound_norm_jobs.avg_min_market_rate": {
      "value": 2731561.2240400002,
      "rendered": "2,731,561"
    },
    "inbound_norm_jobs.difference_from_median": {
      "value": 0.11180807489760078,
      "rendered": "11%"
    },
    "inbound_norm_jobs.avg_max_market_rate": {
      "value": 3158715.4236000003,
      "rendered": "3,158,715"
    },
    "inbound_norm_jobs.avg_compensation_sort": {
      "value": 3253014.6352704,
      "rendered": "3,253,014.6352704"
    },
    "inbound_norm_jobs.currency": {
      "value": "₹"
    }
  },
  {
    "inbound_norm_jobs.job_id": {
      "value": "5b6fa12abbe96547ac6e22f789ba9fe9"
    },
    "inbound_norm_jobs.job_title": {
      "value": "Retail Sales Associate"
    },
    "inbound_norm_jobs.selected_dimension": {
      "value": "Retail"
    },
    "inbound_norm_jobs.avg_compensation": {
      "value": 3253014.6352704,
      "rendered": "3,253,015"
    },
    "inbound_norm_jobs.avg_median_market_rate": {
      "value": 2684480.0998400003,
      "rendered": "2,684,480"
    },
    "inbound_norm_jobs.avg_min_market_rate": {
      "value": 2435378.1518,
      "rendered": "2,435,378"
    },
    "inbound_norm_jobs.difference_from_median": {
      "value": 0.21178571428571416,
      "rendered": "21%"
    },
    "inbound_norm_jobs.avg_max_market_rate": {
      "value": 3133034.8104000003,
      "rendered": "3,133,035"
    },
    "inbound_norm_jobs.avg_compensation_sort": {
      "value": 3253014.6352704,
      "rendered": "3,253,014.6352704"
    },
    "inbound_norm_jobs.currency": {
      "value": "₹"
    }
  },
  {
    "inbound_norm_jobs.job_id": {
      "value": "7000a5af1464e86b8fbecb8acd085920"
    },
    "inbound_norm_jobs.job_title": {
      "value": "Retail Sales Associate"
    },
    "inbound_norm_jobs.selected_dimension": {
      "value": "Retail"
    },
    "inbound_norm_jobs.avg_compensation": {
      "value": 3253014.6352704,
      "rendered": "3,253,015"
    },
    "inbound_norm_jobs.avg_median_market_rate": {
      "value": 2906189.3938,
      "rendered": "2,906,189"
    },
    "inbound_norm_jobs.avg_min_market_rate": {
      "value": 2667359.6910400004,
      "rendered": "2,667,360"
    },
    "inbound_norm_jobs.difference_from_median": {
      "value": 0.11934020618556693,
      "rendered": "12%"
    },
    "inbound_norm_jobs.avg_max_market_rate": {
      "value": 3114202.36072,
      "rendered": "3,114,202"
    },
    "inbound_norm_jobs.avg_compensation_sort": {
      "value": 3253014.6352704,
      "rendered": "3,253,014.6352704"
    },
    "inbound_norm_jobs.currency": {
      "value": "₹"
    }
  },
  {
    "inbound_norm_jobs.job_id": {
      "value": "05fd0e5687460d2f83f6609222726350"
    },
    "inbound_norm_jobs.job_title": {
      "value": "Retail Sales Associate"
    },
    "inbound_norm_jobs.selected_dimension": {
      "value": "Retail"
    },
    "inbound_norm_jobs.avg_compensation": {
      "value": 3253014.6352704,
      "rendered": "3,253,015"
    },
    "inbound_norm_jobs.avg_median_market_rate": {
      "value": 2684480.0998400003,
      "rendered": "2,684,480"
    },
    "inbound_norm_jobs.avg_min_market_rate": {
      "value": 2435378.1518,
      "rendered": "2,435,378"
    },
    "inbound_norm_jobs.difference_from_median": {
      "value": 0.21178571428571416,
      "rendered": "21%"
    },
    "inbound_norm_jobs.avg_max_market_rate": {
      "value": 3133034.8104000003,
      "rendered": "3,133,035"
    },
    "inbound_norm_jobs.avg_compensation_sort": {
      "value": 3253014.6352704,
      "rendered": "3,253,014.6352704"
    },
    "inbound_norm_jobs.currency": {
      "value": "₹"
    }
  },
  {
    "inbound_norm_jobs.job_id": {
      "value": "6f3ff1c42f1b139696f471aaf57adba6"
    },
    "inbound_norm_jobs.job_title": {
      "value": "Retail Sales Associate"
    },
    "inbound_norm_jobs.selected_dimension": {
      "value": "Retail"
    },
    "inbound_norm_jobs.avg_compensation": {
      "value": 3253014.6352704,
      "rendered": "3,253,015"
    },
    "inbound_norm_jobs.avg_median_market_rate": {
      "value": 2802610.92056,
      "rendered": "2,802,611"
    },
    "inbound_norm_jobs.avg_min_market_rate": {
      "value": 2497011.62348,
      "rendered": "2,497,012"
    },
    "inbound_norm_jobs.difference_from_median": {
      "value": 0.16070861331704336,
      "rendered": "16%"
    },
    "inbound_norm_jobs.avg_max_market_rate": {
      "value": 3145875.117,
      "rendered": "3,145,875"
    },
    "inbound_norm_jobs.avg_compensation_sort": {
      "value": 3253014.6352704,
      "rendered": "3,253,014.6352704"
    },
    "inbound_norm_jobs.currency": {
      "value": "₹"
    }
  },
  {
    "inbound_norm_jobs.job_id": {
      "value": "bfbe4cd250c2d78ee93ee6fdd90d9be1"
    },
    "inbound_norm_jobs.job_title": {
      "value": "Retail Sales Associate"
    },
    "inbound_norm_jobs.selected_dimension": {
      "value": "Retail"
    },
    "inbound_norm_jobs.avg_compensation": {
      "value": 3253014.6352704,
      "rendered": "3,253,015"
    },
    "inbound_norm_jobs.avg_median_market_rate": {
      "value": 2925877.8639200004,
      "rendered": "2,925,878"
    },
    "inbound_norm_jobs.avg_min_market_rate": {
      "value": 2731561.2240400002,
      "rendered": "2,731,561"
    },
    "inbound_norm_jobs.difference_from_median": {
      "value": 0.11180807489760078,
      "rendered": "11%"
    },
    "inbound_norm_jobs.avg_max_market_rate": {
      "value": 3158715.4236000003,
      "rendered": "3,158,715"
    },
    "inbound_norm_jobs.avg_compensation_sort": {
      "value": 3253014.6352704,
      "rendered": "3,253,014.6352704"
    },
    "inbound_norm_jobs.currency": {
      "value": "₹"
    }
  },
  {
    "inbound_norm_jobs.job_id": {
      "value": "e26c1279793b15a4d26675be96c331c5"
    },
    "inbound_norm_jobs.job_title": {
      "value": "Retail Sales Associate"
    },
    "inbound_norm_jobs.selected_dimension": {
      "value": "Retail"
    },
    "inbound_norm_jobs.avg_compensation": {
      "value": 3253014.6352704,
      "rendered": "3,253,015"
    },
    "inbound_norm_jobs.avg_median_market_rate": {
      "value": 2913037.55732,
      "rendered": "2,913,038"
    },
    "inbound_norm_jobs.avg_min_market_rate": {
      "value": 2709304.6926,
      "rendered": "2,709,305"
    },
    "inbound_norm_jobs.difference_from_median": {
      "value": 0.11670878636497202,
      "rendered": "12%"
    },
    "inbound_norm_jobs.avg_max_market_rate": {
      "value": 3151867.2600800004,
      "rendered": "3,151,867"
    },
    "inbound_norm_jobs.avg_compensation_sort": {
      "value": 3253014.6352704,
      "rendered": "3,253,014.6352704"
    },
    "inbound_norm_jobs.currency": {
      "value": "₹"
    }
  },
  {
    "inbound_norm_jobs.job_id": {
      "value": "608f524c29a030f3471c869887957216"
    },
    "inbound_norm_jobs.job_title": {
      "value": "Retail Sales Associate"
    },
    "inbound_norm_jobs.selected_dimension": {
      "value": "Retail"
    },
    "inbound_norm_jobs.avg_compensation": {
      "value": 3253014.6352704,
      "rendered": "3,253,015"
    },
    "inbound_norm_jobs.avg_median_market_rate": {
      "value": 2925877.8639200004,
      "rendered": "2,925,878"
    },
    "inbound_norm_jobs.avg_min_market_rate": {
      "value": 2731561.2240400002,
      "rendered": "2,731,561"
    },
    "inbound_norm_jobs.difference_from_median": {
      "value": 0.11180807489760078,
      "rendered": "11%"
    },
    "inbound_norm_jobs.avg_max_market_rate": {
      "value": 3158715.4236000003,
      "rendered": "3,158,715"
    },
    "inbound_norm_jobs.avg_compensation_sort": {
      "value": 3253014.6352704,
      "rendered": "3,253,014.6352704"
    },
    "inbound_norm_jobs.currency": {
      "value": "₹"
    }
  },
  {
    "inbound_norm_jobs.job_id": {
      "value": "17ef8aa220eb4d10a0553e0d375d867b"
    },
    "inbound_norm_jobs.job_title": {
      "value": "Retail Sales Associate - $2500 Sign on Bonus",
      "filterable_value": "\"Retail Sales Associate - $2500 Sign on Bonus\""
    },
    "inbound_norm_jobs.selected_dimension": {
      "value": "Retail"
    },
    "inbound_norm_jobs.avg_compensation": {
      "value": 3253014.6352704,
      "rendered": "3,253,015"
    },
    "inbound_norm_jobs.avg_median_market_rate": {
      "value": 2859108.2696,
      "rendered": "2,859,108"
    },
    "inbound_norm_jobs.avg_min_market_rate": {
      "value": 2492731.52128,
      "rendered": "2,492,732"
    },
    "inbound_norm_jobs.difference_from_median": {
      "value": 0.13777245508982025,
      "rendered": "14%"
    },
    "inbound_norm_jobs.avg_max_market_rate": {
      "value": 3279414.3056400004,
      "rendered": "3,279,414"
    },
    "inbound_norm_jobs.avg_compensation_sort": {
      "value": 3253014.6352704,
      "rendered": "3,253,014.6352704"
    },
    "inbound_norm_jobs.currency": {
      "value": "₹"
    }
  },
  {
    "inbound_norm_jobs.job_id": {
      "value": "b5f9d9861dde9a8140f1822e0ac9def4"
    },
    "inbound_norm_jobs.job_title": {
      "value": "Retail Sales Associate"
    },
    "inbound_norm_jobs.selected_dimension": {
      "value": "Retail"
    },
    "inbound_norm_jobs.avg_compensation": {
      "value": 3253014.6352704,
      "rendered": "3,253,015"
    },
    "inbound_norm_jobs.avg_median_market_rate": {
      "value": 2906189.3938,
      "rendered": "2,906,189"
    },
    "inbound_norm_jobs.avg_min_market_rate": {
      "value": 2667359.6910400004,
      "rendered": "2,667,360"
    },
    "inbound_norm_jobs.difference_from_median": {
      "value": 0.11934020618556693,
      "rendered": "12%"
    },
    "inbound_norm_jobs.avg_max_market_rate": {
      "value": 3114202.36072,
      "rendered": "3,114,202"
    },
    "inbound_norm_jobs.avg_compensation_sort": {
      "value": 3253014.6352704,
      "rendered": "3,253,014.6352704"
    },
    "inbound_norm_jobs.currency": {
      "value": "₹"
    }
  },
  {
    "inbound_norm_jobs.job_id": {
      "value": "ea819db1a4057ba5759fabf7b6080176"
    },
    "inbound_norm_jobs.job_title": {
      "value": "Retail Sales Associate Spanish Bilingual"
    },
    "inbound_norm_jobs.selected_dimension": {
      "value": "Retail"
    },
    "inbound_norm_jobs.avg_compensation": {
      "value": 3253014.6352704,
      "rendered": "3,253,015"
    },
    "inbound_norm_jobs.avg_median_market_rate": {
      "value": 2958406.6406400003,
      "rendered": "2,958,407"
    },
    "inbound_norm_jobs.avg_min_market_rate": {
      "value": 2744401.53064,
      "rendered": "2,744,402"
    },
    "inbound_norm_jobs.difference_from_median": {
      "value": 0.09958333333333319,
      "rendered": "10%"
    },
    "inbound_norm_jobs.avg_max_market_rate": {
      "value": 3169843.6893200004,
      "rendered": "3,169,844"
    },
    "inbound_norm_jobs.avg_compensation_sort": {
      "value": 3253014.6352704,
      "rendered": "3,253,014.6352704"
    },
    "inbound_norm_jobs.currency": {
      "value": "₹"
    }
  },
  {
    "inbound_norm_jobs.job_id": {
      "value": "750a160457c31ebf0a1557a83b318b3c"
    },
    "inbound_norm_jobs.job_title": {
      "value": "Retail Sales Associate"
    },
    "inbound_norm_jobs.selected_dimension": {
      "value": "Retail"
    },
    "inbound_norm_jobs.avg_compensation": {
      "value": 3253014.6352704,
      "rendered": "3,253,015"
    },
    "inbound_norm_jobs.avg_median_market_rate": {
      "value": 2653663.364,
      "rendered": "2,653,663"
    },
    "inbound_norm_jobs.avg_min_market_rate": {
      "value": 2459346.7241200004,
      "rendered": "2,459,347"
    },
    "inbound_norm_jobs.difference_from_median": {
      "value": 0.225858064516129,
      "rendered": "23%"
    },
    "inbound_norm_jobs.avg_max_market_rate": {
      "value": 3174123.7915200004,
      "rendered": "3,174,124"
    },
    "inbound_norm_jobs.avg_compensation_sort": {
      "value": 3253014.6352704,
      "rendered": "3,253,014.6352704"
    },
    "inbound_norm_jobs.currency": {
      "value": "₹"
    }
  },
  {
    "inbound_norm_jobs.job_id": {
      "value": "7b2eef3d9983537c1a46b0b828245358"
    },
    "inbound_norm_jobs.job_title": {
      "value": "Retail Sales Associate"
    },
    "inbound_norm_jobs.selected_dimension": {
      "value": "Retail"
    },
    "inbound_norm_jobs.avg_compensation": {
      "value": 3253014.6352704,
      "rendered": "3,253,015"
    },
    "inbound_norm_jobs.avg_median_market_rate": {
      "value": 2906189.3938,
      "rendered": "2,906,189"
    },
    "inbound_norm_jobs.avg_min_market_rate": {
      "value": 2667359.6910400004,
      "rendered": "2,667,360"
    },
    "inbound_norm_jobs.difference_from_median": {
      "value": 0.11934020618556693,
      "rendered": "12%"
    },
    "inbound_norm_jobs.avg_max_market_rate": {
      "value": 3114202.36072,
      "rendered": "3,114,202"
    },
    "inbound_norm_jobs.avg_compensation_sort": {
      "value": 3253014.6352704,
      "rendered": "3,253,014.6352704"
    },
    "inbound_norm_jobs.currency": {
      "value": "₹"
    }
  },
  {
    "inbound_norm_jobs.job_id": {
      "value": "c401e02187e8862cc8511847ce175114"
    },
    "inbound_norm_jobs.job_title": {
      "value": "Retail Sales Associate"
    },
    "inbound_norm_jobs.selected_dimension": {
      "value": "Retail"
    },
    "inbound_norm_jobs.avg_compensation": {
      "value": 3253014.6352704,
      "rendered": "3,253,015"
    },
    "inbound_norm_jobs.avg_median_market_rate": {
      "value": 2897629.1894,
      "rendered": "2,897,629"
    },
    "inbound_norm_jobs.avg_min_market_rate": {
      "value": 2681056.0180800003,
      "rendered": "2,681,056"
    },
    "inbound_norm_jobs.difference_from_median": {
      "value": 0.12264697193500737,
      "rendered": "12%"
    },
    "inbound_norm_jobs.avg_max_market_rate": {
      "value": 3131322.76952,
      "rendered": "3,131,323"
    },
    "inbound_norm_jobs.avg_compensation_sort": {
      "value": 3253014.6352704,
      "rendered": "3,253,014.6352704"
    },
    "inbound_norm_jobs.currency": {
      "value": "₹"
    }
  },
  {
    "inbound_norm_jobs.job_id": {
      "value": "5c8bae339deac67e9bb47520bf7d666b"
    },
    "inbound_norm_jobs.job_title": {
      "value": "Retail Sales Associate Mandarin Bilingual"
    },
    "inbound_norm_jobs.selected_dimension": {
      "value": "Retail"
    },
    "inbound_norm_jobs.avg_compensation": {
      "value": 3253014.6352704,
      "rendered": "3,253,015"
    },
    "inbound_norm_jobs.avg_median_market_rate": {
      "value": 2925877.8639200004,
      "rendered": "2,925,878"
    },
    "inbound_norm_jobs.avg_min_market_rate": {
      "value": 2731561.2240400002,
      "rendered": "2,731,561"
    },
    "inbound_norm_jobs.difference_from_median": {
      "value": 0.11180807489760078,
      "rendered": "11%"
    },
    "inbound_norm_jobs.avg_max_market_rate": {
      "value": 3158715.4236000003,
      "rendered": "3,158,715"
    },
    "inbound_norm_jobs.avg_compensation_sort": {
      "value": 3253014.6352704,
      "rendered": "3,253,014.6352704"
    },
    "inbound_norm_jobs.currency": {
      "value": "₹"
    }
  },
  {
    "inbound_norm_jobs.job_id": {
      "value": "402478665d876653baa5b32872d52c28"
    },
    "inbound_norm_jobs.job_title": {
      "value": "Retail Sales Associate"
    },
    "inbound_norm_jobs.selected_dimension": {
      "value": "Retail"
    },
    "inbound_norm_jobs.avg_compensation": {
      "value": 3253014.6352704,
      "rendered": "3,253,015"
    },
    "inbound_norm_jobs.avg_median_market_rate": {
      "value": 2684480.0998400003,
      "rendered": "2,684,480"
    },
    "inbound_norm_jobs.avg_min_market_rate": {
      "value": 2435378.1518,
      "rendered": "2,435,378"
    },
    "inbound_norm_jobs.difference_from_median": {
      "value": 0.21178571428571416,
      "rendered": "21%"
    },
    "inbound_norm_jobs.avg_max_market_rate": {
      "value": 3133034.8104000003,
      "rendered": "3,133,035"
    },
    "inbound_norm_jobs.avg_compensation_sort": {
      "value": 3253014.6352704,
      "rendered": "3,253,014.6352704"
    },
    "inbound_norm_jobs.currency": {
      "value": "₹"
    }
  },
  {
    "inbound_norm_jobs.job_id": {
      "value": "d0396c8fcd54e82df88e41b7bcbae894"
    },
    "inbound_norm_jobs.job_title": {
      "value": "Retail Sales Associate"
    },
    "inbound_norm_jobs.selected_dimension": {
      "value": "Retail"
    },
    "inbound_norm_jobs.avg_compensation": {
      "value": 3253014.6352704,
      "rendered": "3,253,015"
    },
    "inbound_norm_jobs.avg_median_market_rate": {
      "value": 2925877.8639200004,
      "rendered": "2,925,878"
    },
    "inbound_norm_jobs.avg_min_market_rate": {
      "value": 2731561.2240400002,
      "rendered": "2,731,561"
    },
    "inbound_norm_jobs.difference_from_median": {
      "value": 0.11180807489760078,
      "rendered": "11%"
    },
    "inbound_norm_jobs.avg_max_market_rate": {
      "value": 3158715.4236000003,
      "rendered": "3,158,715"
    },
    "inbound_norm_jobs.avg_compensation_sort": {
      "value": 3253014.6352704,
      "rendered": "3,253,014.6352704"
    },
    "inbound_norm_jobs.currency": {
      "value": "₹"
    }
  },
  {
    "inbound_norm_jobs.job_id": {
      "value": "e78bc60ab6cd732945ed441bb2cbda00"
    },
    "inbound_norm_jobs.job_title": {
      "value": "Retail Sales Associate Spanish Bilingual"
    },
    "inbound_norm_jobs.selected_dimension": {
      "value": "Retail"
    },
    "inbound_norm_jobs.avg_compensation": {
      "value": 3253014.6352704,
      "rendered": "3,253,015"
    },
    "inbound_norm_jobs.avg_median_market_rate": {
      "value": 2958406.6406400003,
      "rendered": "2,958,407"
    },
    "inbound_norm_jobs.avg_min_market_rate": {
      "value": 2744401.53064,
      "rendered": "2,744,402"
    },
    "inbound_norm_jobs.difference_from_median": {
      "value": 0.09958333333333319,
      "rendered": "10%"
    },
    "inbound_norm_jobs.avg_max_market_rate": {
      "value": 3169843.6893200004,
      "rendered": "3,169,844"
    },
    "inbound_norm_jobs.avg_compensation_sort": {
      "value": 3253014.6352704,
      "rendered": "3,253,014.6352704"
    },
    "inbound_norm_jobs.currency": {
      "value": "₹"
    }
  },
  {
    "inbound_norm_jobs.job_id": {
      "value": "7446a127a9970fbe8b62b241d676d9c9"
    },
    "inbound_norm_jobs.job_title": {
      "value": "Retail Sales Associate"
    },
    "inbound_norm_jobs.selected_dimension": {
      "value": "Retail"
    },
    "inbound_norm_jobs.avg_compensation": {
      "value": 3253014.6352704,
      "rendered": "3,253,015"
    },
    "inbound_norm_jobs.avg_median_market_rate": {
      "value": 2925877.8639200004,
      "rendered": "2,925,878"
    },
    "inbound_norm_jobs.avg_min_market_rate": {
      "value": 2731561.2240400002,
      "rendered": "2,731,561"
    },
    "inbound_norm_jobs.difference_from_median": {
      "value": 0.11180807489760078,
      "rendered": "11%"
    },
    "inbound_norm_jobs.avg_max_market_rate": {
      "value": 3158715.4236000003,
      "rendered": "3,158,715"
    },
    "inbound_norm_jobs.avg_compensation_sort": {
      "value": 3253014.6352704,
      "rendered": "3,253,014.6352704"
    },
    "inbound_norm_jobs.currency": {
      "value": "₹"
    }
  },
  {
    "inbound_norm_jobs.job_id": {
      "value": "bcb530d8ea87fd5ec21279e26da0242f"
    },
    "inbound_norm_jobs.job_title": {
      "value": "Retail Sales Associate"
    },
    "inbound_norm_jobs.selected_dimension": {
      "value": "Retail"
    },
    "inbound_norm_jobs.avg_compensation": {
      "value": 3253014.6352704,
      "rendered": "3,253,015"
    },
    "inbound_norm_jobs.avg_median_market_rate": {
      "value": 2925877.8639200004,
      "rendered": "2,925,878"
    },
    "inbound_norm_jobs.avg_min_market_rate": {
      "value": 2731561.2240400002,
      "rendered": "2,731,561"
    },
    "inbound_norm_jobs.difference_from_median": {
      "value": 0.11180807489760078,
      "rendered": "11%"
    },
    "inbound_norm_jobs.avg_max_market_rate": {
      "value": 3158715.4236000003,
      "rendered": "3,158,715"
    },
    "inbound_norm_jobs.avg_compensation_sort": {
      "value": 3253014.6352704,
      "rendered": "3,253,014.6352704"
    },
    "inbound_norm_jobs.currency": {
      "value": "₹"
    }
  },
  {
    "inbound_norm_jobs.job_id": {
      "value": "6e377303a6fcd2242cc205697c0d00ae"
    },
    "inbound_norm_jobs.job_title": {
      "value": "Retail Sales Associate"
    },
    "inbound_norm_jobs.selected_dimension": {
      "value": "Retail"
    },
    "inbound_norm_jobs.avg_compensation": {
      "value": 3253014.6352704,
      "rendered": "3,253,015"
    },
    "inbound_norm_jobs.avg_median_market_rate": {
      "value": 2684480.0998400003,
      "rendered": "2,684,480"
    },
    "inbound_norm_jobs.avg_min_market_rate": {
      "value": 2435378.1518,
      "rendered": "2,435,378"
    },
    "inbound_norm_jobs.difference_from_median": {
      "value": 0.21178571428571416,
      "rendered": "21%"
    },
    "inbound_norm_jobs.avg_max_market_rate": {
      "value": 3133034.8104000003,
      "rendered": "3,133,035"
    },
    "inbound_norm_jobs.avg_compensation_sort": {
      "value": 3253014.6352704,
      "rendered": "3,253,014.6352704"
    },
    "inbound_norm_jobs.currency": {
      "value": "₹"
    }
  },
  {
    "inbound_norm_jobs.job_id": {
      "value": "1bf5e59340991f145021dc626de43712"
    },
    "inbound_norm_jobs.job_title": {
      "value": "Retail Sales Associate"
    },
    "inbound_norm_jobs.selected_dimension": {
      "value": "Retail"
    },
    "inbound_norm_jobs.avg_compensation": {
      "value": 3193225.0079184,
      "rendered": "3,193,225"
    },
    "inbound_norm_jobs.avg_median_market_rate": {
      "value": 2872100.93182,
      "rendered": "2,872,101"
    },
    "inbound_norm_jobs.avg_min_market_rate": {
      "value": 2681355.78509,
      "rendered": "2,681,356"
    },
    "inbound_norm_jobs.difference_from_median": {
      "value": 0.11180807489760099,
      "rendered": "11%"
    },
    "inbound_norm_jobs.avg_max_market_rate": {
      "value": 3100658.9931,
      "rendered": "3,100,659"
    },
    "inbound_norm_jobs.avg_compensation_sort": {
      "value": 3193225.0079184,
      "rendered": "3,193,225.0079184"
    },
    "inbound_norm_jobs.currency": {
      "value": "₹"
    }
  },
  {
    "inbound_norm_jobs.job_id": {
      "value": "17783600da8cfa39d8cf6be4aaed1dc8"
    },
    "inbound_norm_jobs.job_title": {
      "value": "Retail Sales Associate"
    },
    "inbound_norm_jobs.selected_dimension": {
      "value": "Retail"
    },
    "inbound_norm_jobs.avg_compensation": {
      "value": 2953886.8527168003,
      "rendered": "2,953,887"
    },
    "inbound_norm_jobs.avg_median_market_rate": {
      "value": 2961830.7224000003,
      "rendered": "2,961,831"
    },
    "inbound_norm_jobs.avg_min_market_rate": {
      "value": 2669927.7523600003,
      "rendered": "2,669,928"
    },
    "inbound_norm_jobs.difference_from_median": {
      "value": -0.0026820809248555002,
      "rendered": "-0%"
    },
    "inbound_norm_jobs.avg_max_market_rate": {
      "value": 3375288.59492,
      "rendered": "3,375,289"
    },
    "inbound_norm_jobs.avg_compensation_sort": {
      "value": 2953886.8527168003,
      "rendered": "2,953,886.8527168003"
    },
    "inbound_norm_jobs.currency": {
      "value": "₹"
    }
  },
  {
    "inbound_norm_jobs.job_id": {
      "value": "c874a35b528941c1d3de195ad9df96d3"
    },
    "inbound_norm_jobs.job_title": {
      "value": "Retail Sales Associate"
    },
    "inbound_norm_jobs.selected_dimension": {
      "value": "Retail"
    },
    "inbound_norm_jobs.avg_compensation": {
      "value": 2953886.8527168003,
      "rendered": "2,953,887"
    },
    "inbound_norm_jobs.avg_median_market_rate": {
      "value": 2961830.7224000003,
      "rendered": "2,961,831"
    },
    "inbound_norm_jobs.avg_min_market_rate": {
      "value": 2669927.7523600003,
      "rendered": "2,669,928"
    },
    "inbound_norm_jobs.difference_from_median": {
      "value": -0.0026820809248555002,
      "rendered": "-0%"
    },
    "inbound_norm_jobs.avg_max_market_rate": {
      "value": 3375288.59492,
      "rendered": "3,375,289"
    },
    "inbound_norm_jobs.avg_compensation_sort": {
      "value": 2953886.8527168003,
      "rendered": "2,953,886.8527168003"
    },
    "inbound_norm_jobs.currency": {
      "value": "₹"
    }
  },
  {
    "inbound_norm_jobs.job_id": {
      "value": "8be9293b1adab62322b6c79a91f6fc49"
    },
    "inbound_norm_jobs.job_title": {
      "value": "Retail Sales Associate"
    },
    "inbound_norm_jobs.selected_dimension": {
      "value": "Retail"
    },
    "inbound_norm_jobs.avg_compensation": {
      "value": 2953886.8527168003,
      "rendered": "2,953,887"
    },
    "inbound_norm_jobs.avg_median_market_rate": {
      "value": 2961830.7224000003,
      "rendered": "2,961,831"
    },
    "inbound_norm_jobs.avg_min_market_rate": {
      "value": 2669927.7523600003,
      "rendered": "2,669,928"
    },
    "inbound_norm_jobs.difference_from_median": {
      "value": -0.0026820809248555002,
      "rendered": "-0%"
    },
    "inbound_norm_jobs.avg_max_market_rate": {
      "value": 3375288.59492,
      "rendered": "3,375,289"
    },
    "inbound_norm_jobs.avg_compensation_sort": {
      "value": 2953886.8527168003,
      "rendered": "2,953,886.8527168003"
    },
    "inbound_norm_jobs.currency": {
      "value": "₹"
    }
  },
  {
    "inbound_norm_jobs.job_id": {
      "value": "58d069c0c2f7da437104afde44b328f2"
    },
    "inbound_norm_jobs.job_title": {
      "value": "Retail Sales Associate"
    },
    "inbound_norm_jobs.selected_dimension": {
      "value": "Retail"
    },
    "inbound_norm_jobs.avg_compensation": {
      "value": 2953886.8527168003,
      "rendered": "2,953,887"
    },
    "inbound_norm_jobs.avg_median_market_rate": {
      "value": 2961830.7224000003,
      "rendered": "2,961,831"
    },
    "inbound_norm_jobs.avg_min_market_rate": {
      "value": 2669927.7523600003,
      "rendered": "2,669,928"
    },
    "inbound_norm_jobs.difference_from_median": {
      "value": -0.0026820809248555002,
      "rendered": "-0%"
    },
    "inbound_norm_jobs.avg_max_market_rate": {
      "value": 3375288.59492,
      "rendered": "3,375,289"
    },
    "inbound_norm_jobs.avg_compensation_sort": {
      "value": 2953886.8527168003,
      "rendered": "2,953,886.8527168003"
    },
    "inbound_norm_jobs.currency": {
      "value": "₹"
    }
  },
  {
    "inbound_norm_jobs.job_id": {
      "value": "18d1ea31b6e0ee78b57efc58c72306e6"
    },
    "inbound_norm_jobs.job_title": {
      "value": "Retail Sales Associate"
    },
    "inbound_norm_jobs.selected_dimension": {
      "value": "Retail"
    },
    "inbound_norm_jobs.avg_compensation": {
      "value": 2953886.8527168003,
      "rendered": "2,953,887"
    },
    "inbound_norm_jobs.avg_median_market_rate": {
      "value": 2961830.7224000003,
      "rendered": "2,961,831"
    },
    "inbound_norm_jobs.avg_min_market_rate": {
      "value": 2669927.7523600003,
      "rendered": "2,669,928"
    },
    "inbound_norm_jobs.difference_from_median": {
      "value": -0.0026820809248555002,
      "rendered": "-0%"
    },
    "inbound_norm_jobs.avg_max_market_rate": {
      "value": 3375288.59492,
      "rendered": "3,375,289"
    },
    "inbound_norm_jobs.avg_compensation_sort": {
      "value": 2953886.8527168003,
      "rendered": "2,953,886.8527168003"
    },
    "inbound_norm_jobs.currency": {
      "value": "₹"
    }
  },
  {
    "inbound_norm_jobs.job_id": {
      "value": "9591ddb3921e0402dec7eda1b00b104d"
    },
    "inbound_norm_jobs.job_title": {
      "value": "Retail Sales Associate"
    },
    "inbound_norm_jobs.selected_dimension": {
      "value": "Retail"
    },
    "inbound_norm_jobs.avg_compensation": {
      "value": 2953886.8527168003,
      "rendered": "2,953,887"
    },
    "inbound_norm_jobs.avg_median_market_rate": {
      "value": 2961830.7224000003,
      "rendered": "2,961,831"
    },
    "inbound_norm_jobs.avg_min_market_rate": {
      "value": 2669927.7523600003,
      "rendered": "2,669,928"
    },
    "inbound_norm_jobs.difference_from_median": {
      "value": -0.0026820809248555002,
      "rendered": "-0%"
    },
    "inbound_norm_jobs.avg_max_market_rate": {
      "value": 3375288.59492,
      "rendered": "3,375,289"
    },
    "inbound_norm_jobs.avg_compensation_sort": {
      "value": 2953886.8527168003,
      "rendered": "2,953,886.8527168003"
    },
    "inbound_norm_jobs.currency": {
      "value": "₹"
    }
  },
  {
    "inbound_norm_jobs.job_id": {
      "value": "81c06af32d32d01c7d7ad9248994f680"
    },
    "inbound_norm_jobs.job_title": {
      "value": "Retail Sales Associate"
    },
    "inbound_norm_jobs.selected_dimension": {
      "value": "Retail"
    },
    "inbound_norm_jobs.avg_compensation": {
      "value": 2953886.8527168003,
      "rendered": "2,953,887"
    },
    "inbound_norm_jobs.avg_median_market_rate": {
      "value": 2537244.58416,
      "rendered": "2,537,245"
    },
    "inbound_norm_jobs.avg_min_market_rate": {
      "value": 2336079.78076,
      "rendered": "2,336,080"
    },
    "inbound_norm_jobs.difference_from_median": {
      "value": 0.16421052631578956,
      "rendered": "16%"
    },
    "inbound_norm_jobs.avg_max_market_rate": {
      "value": 3038872.5620000004,
      "rendered": "3,038,873"
    },
    "inbound_norm_jobs.avg_compensation_sort": {
      "value": 2953886.8527168003,
      "rendered": "2,953,886.8527168003"
    },
    "inbound_norm_jobs.currency": {
      "value": "₹"
    }
  },
  {
    "inbound_norm_jobs.job_id": {
      "value": "a564c531a6bbd1142f4ac722818e68df"
    },
    "inbound_norm_jobs.job_title": {
      "value": "Retail Sales Associate"
    },
    "inbound_norm_jobs.selected_dimension": {
      "value": "Retail"
    },
    "inbound_norm_jobs.avg_compensation": {
      "value": 2953886.8527168003,
      "rendered": "2,953,887"
    },
    "inbound_norm_jobs.avg_median_market_rate": {
      "value": 2961830.7224000003,
      "rendered": "2,961,831"
    },
    "inbound_norm_jobs.avg_min_market_rate": {
      "value": 2669927.7523600003,
      "rendered": "2,669,928"
    },
    "inbound_norm_jobs.difference_from_median": {
      "value": -0.0026820809248555002,
      "rendered": "-0%"
    },
    "inbound_norm_jobs.avg_max_market_rate": {
      "value": 3375288.59492,
      "rendered": "3,375,289"
    },
    "inbound_norm_jobs.avg_compensation_sort": {
      "value": 2953886.8527168003,
      "rendered": "2,953,886.8527168003"
    },
    "inbound_norm_jobs.currency": {
      "value": "₹"
    }
  },
  {
    "inbound_norm_jobs.job_id": {
      "value": "3007c1a6d0571957894359bdb51ffd5c"
    },
    "inbound_norm_jobs.job_title": {
      "value": "Retail Sales Associate"
    },
    "inbound_norm_jobs.selected_dimension": {
      "value": "Retail"
    },
    "inbound_norm_jobs.avg_compensation": {
      "value": 2953886.8527168003,
      "rendered": "2,953,887"
    },
    "inbound_norm_jobs.avg_median_market_rate": {
      "value": 2961830.7224000003,
      "rendered": "2,961,831"
    },
    "inbound_norm_jobs.avg_min_market_rate": {
      "value": 2669927.7523600003,
      "rendered": "2,669,928"
    },
    "inbound_norm_jobs.difference_from_median": {
      "value": -0.0026820809248555002,
      "rendered": "-0%"
    },
    "inbound_norm_jobs.avg_max_market_rate": {
      "value": 3375288.59492,
      "rendered": "3,375,289"
    },
    "inbound_norm_jobs.avg_compensation_sort": {
      "value": 2953886.8527168003,
      "rendered": "2,953,886.8527168003"
    },
    "inbound_norm_jobs.currency": {
      "value": "₹"
    }
  },
  {
    "inbound_norm_jobs.job_id": {
      "value": "8258b66e2810f1630c0c53bab68019b3"
    },
    "inbound_norm_jobs.job_title": {
      "value": "Customer Sales and Service Representative"
    },
    "inbound_norm_jobs.selected_dimension": {
      "value": "Sales and Service"
    },
    "inbound_norm_jobs.avg_compensation": {
      "value": null,
      "filterable_value": "NULL"
    },
    "inbound_norm_jobs.avg_median_market_rate": {
      "value": 6450114.015400001,
      "rendered": "6,450,114"
    },
    "inbound_norm_jobs.avg_min_market_rate": {
      "value": 4825387.22028,
      "rendered": "4,825,387"
    },
    "inbound_norm_jobs.difference_from_median": {
      "value": null,
      "filterable_value": "NULL"
    },
    "inbound_norm_jobs.avg_max_market_rate": {
      "value": 8632110.11696,
      "rendered": "8,632,110"
    },
    "inbound_norm_jobs.avg_compensation_sort": {
      "value": 0,
      "filterable_value": "0.0"
    },
    "inbound_norm_jobs.currency": {
      "value": "₹"
    }
  },
  {
    "inbound_norm_jobs.job_id": {
      "value": "0844b4163cd1b26519a5b0da79ca4d68"
    },
    "inbound_norm_jobs.job_title": {
      "value": "Customer Sales and Service Representative"
    },
    "inbound_norm_jobs.selected_dimension": {
      "value": "Sales and Service"
    },
    "inbound_norm_jobs.avg_compensation": {
      "value": null,
      "filterable_value": "NULL"
    },
    "inbound_norm_jobs.avg_median_market_rate": {
      "value": 6450114.015400001,
      "rendered": "6,450,114"
    },
    "inbound_norm_jobs.avg_min_market_rate": {
      "value": 4825387.22028,
      "rendered": "4,825,387"
    },
    "inbound_norm_jobs.difference_from_median": {
      "value": null,
      "filterable_value": "NULL"
    },
    "inbound_norm_jobs.avg_max_market_rate": {
      "value": 8632110.11696,
      "rendered": "8,632,110"
    },
    "inbound_norm_jobs.avg_compensation_sort": {
      "value": 0,
      "filterable_value": "0.0"
    },
    "inbound_norm_jobs.currency": {
      "value": "₹"
    }
  },
  {
    "inbound_norm_jobs.job_id": {
      "value": "cf9223da22e377fd6c26dce77736cf6c"
    },
    "inbound_norm_jobs.job_title": {
      "value": "Customer Sales and Service Representative"
    },
    "inbound_norm_jobs.selected_dimension": {
      "value": "Sales and Service"
    },
    "inbound_norm_jobs.avg_compensation": {
      "value": null,
      "filterable_value": "NULL"
    },
    "inbound_norm_jobs.avg_median_market_rate": {
      "value": 4874180.385360001,
      "rendered": "4,874,180"
    },
    "inbound_norm_jobs.avg_min_market_rate": {
      "value": 3338479.7160000005,
      "rendered": "3,338,480"
    },
    "inbound_norm_jobs.difference_from_median": {
      "value": null,
      "filterable_value": "NULL"
    },
    "inbound_norm_jobs.avg_max_market_rate": {
      "value": 6952598.013680001,
      "rendered": "6,952,598"
    },
    "inbound_norm_jobs.avg_compensation_sort": {
      "value": 0,
      "filterable_value": "0.0"
    },
    "inbound_norm_jobs.currency": {
      "value": "₹"
    }
  },
  {
    "inbound_norm_jobs.job_id": {
      "value": "069bc634ac0899f50e718abf2381f1a2"
    },
    "inbound_norm_jobs.job_title": {
      "value": "Customer Sales and Service Representative"
    },
    "inbound_norm_jobs.selected_dimension": {
      "value": "Sales and Service"
    },
    "inbound_norm_jobs.avg_compensation": {
      "value": null,
      "filterable_value": "NULL"
    },
    "inbound_norm_jobs.avg_median_market_rate": {
      "value": 4115746.27552,
      "rendered": "4,115,746"
    },
    "inbound_norm_jobs.avg_min_market_rate": {
      "value": 3191244.2003200003,
      "rendered": "3,191,244"
    },
    "inbound_norm_jobs.difference_from_median": {
      "value": null,
      "filterable_value": "NULL"
    },
    "inbound_norm_jobs.avg_max_market_rate": {
      "value": 6946605.870600001,
      "rendered": "6,946,606"
    },
    "inbound_norm_jobs.avg_compensation_sort": {
      "value": 0,
      "filterable_value": "0.0"
    },
    "inbound_norm_jobs.currency": {
      "value": "₹"
    }
  },
  {
    "inbound_norm_jobs.job_id": {
      "value": "94c0c64b2ee64796c20b86d6e5700643"
    },
    "inbound_norm_jobs.job_title": {
      "value": "Retail Sales Associate - Kiosk",
      "filterable_value": "\"Retail Sales Associate - Kiosk\""
    },
    "inbound_norm_jobs.selected_dimension": {
      "value": "Retail"
    },
    "inbound_norm_jobs.avg_compensation": {
      "value": null,
      "filterable_value": "NULL"
    },
    "inbound_norm_jobs.avg_median_market_rate": {
      "value": 2896211.42784,
      "rendered": "2,896,211"
    },
    "inbound_norm_jobs.avg_min_market_rate": {
      "value": 2686705.39284,
      "rendered": "2,686,705"
    },
    "inbound_norm_jobs.difference_from_median": {
      "value": null,
      "filterable_value": "NULL"
    },
    "inbound_norm_jobs.avg_max_market_rate": {
      "value": 3103203.39042,
      "rendered": "3,103,203"
    },
    "inbound_norm_jobs.avg_compensation_sort": {
      "value": 0,
      "filterable_value": "0.0"
    },
    "inbound_norm_jobs.currency": {
      "value": "₹"
    }
  }
]