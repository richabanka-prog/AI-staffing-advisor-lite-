export const CTR_CONFIG = {
  showTitle: true,
  title: "Click through rate by",
  xAxisTargetKey: "ctr_percent.event_date",
  xAxisValueKey: "value",
  optionIdKey: "display",
  optionValueKey: "display",
  progressBarColorRequired: true,
  optionSelection: true,
  scoreType : "percentage",
  scoreParseType : "averagePercentage",
  multi : true,
  legends : true,
  scorePrefix : "Average",
  seriesDataMap : [
    {
      display : "Applies",
      targetKey : "applies.total_applies",
      valueKey : "value",
      color : "#90CAF9",
      axis : 0,
    },
    {
      display : "CTR",
      targetKey : "ctr_percent.search_ctr",
      valueKey : "value",
      color : "#546DFE",
      type : "percentage",
      axis : 1,
    },
  ],
  options: [
    {
      targetKey: "ctr_percent.search_ctr",
      valueKey: "value",
      display: "Search CTR",
    },
    {
      targetKey: "job_listing_ctr",
      valueKey: "value",
      display: "Job listing CTR",
    },
  ],
};

export const CTR_DATA = [
  {
      "ctr_percent.event_date": {
          "value": "2024-09-12"
      },
      "ctr_percent.search_ctr": {
          "value": 0.218182,
          "rendered": "21.82%"
      },
      "applies.total_applies": {
          "value": 1129,
          "rendered": "1,129",
          "filterable_value": "1129.0"
      },
      "job_listing_ctr.apply_started": {
          "value": 628,
          "filterable_value": "628.0"
      },
      "job_listing_ctr.job_page_visit": {
          "value": 1175,
          "rendered": "1,175",
          "filterable_value": "1175.0"
      },
      "job_listing_ctr": {
          "rendered": "53.45%",
          "value": 0.534468085106383
      }
  },
  {
      "ctr_percent.event_date": {
          "value": "2024-09-13"
      },
      "ctr_percent.search_ctr": {
          "value": 0.514286,
          "rendered": "51.43%"
      },
      "applies.total_applies": {
          "value": 1121,
          "rendered": "1,121",
          "filterable_value": "1121.0"
      },
      "job_listing_ctr.apply_started": {
          "value": 593,
          "filterable_value": "593.0"
      },
      "job_listing_ctr.job_page_visit": {
          "value": 1121,
          "rendered": "1,121",
          "filterable_value": "1121.0"
      },
      "job_listing_ctr": {
          "rendered": "52.90%",
          "value": 0.5289919714540589
      }
  },
  {
      "ctr_percent.event_date": {
          "value": "2024-09-14"
      },
      "ctr_percent.search_ctr": {
          "value": 0.576923,
          "rendered": "57.69%"
      },
      "applies.total_applies": {
          "value": 1055,
          "rendered": "1,055",
          "filterable_value": "1055.0"
      },
      "job_listing_ctr.apply_started": {
          "value": 499,
          "filterable_value": "499.0"
      },
      "job_listing_ctr.job_page_visit": {
          "value": 874,
          "filterable_value": "874.0"
      },
      "job_listing_ctr": {
          "rendered": "57.09%",
          "value": 0.5709382151029748
      }
  },
  {
      "ctr_percent.event_date": {
          "value": "2024-09-15"
      },
      "ctr_percent.search_ctr": {
          "value": 0.2,
          "rendered": "20.00%"
      },
      "applies.total_applies": {
          "value": 993,
          "filterable_value": "993.0"
      },
      "job_listing_ctr.apply_started": {
          "value": 507,
          "filterable_value": "507.0"
      },
      "job_listing_ctr.job_page_visit": {
          "value": 884,
          "filterable_value": "884.0"
      },
      "job_listing_ctr": {
          "rendered": "57.35%",
          "value": 0.5735294117647058
      }
  },
  {
      "ctr_percent.event_date": {
          "value": "2024-09-16"
      },
      "ctr_percent.search_ctr": {
          "value": 0.511628,
          "rendered": "51.16%"
      },
      "applies.total_applies": {
          "value": 1843,
          "rendered": "1,843",
          "filterable_value": "1843.0"
      },
      "job_listing_ctr.apply_started": {
          "value": 843,
          "filterable_value": "843.0"
      },
      "job_listing_ctr.job_page_visit": {
          "value": 1400,
          "rendered": "1,400",
          "filterable_value": "1400.0"
      },
      "job_listing_ctr": {
          "rendered": "60.21%",
          "value": 0.6021428571428571
      }
  },
  {
      "ctr_percent.event_date": {
          "value": "2024-09-17"
      },
      "ctr_percent.search_ctr": {
          "value": 0.590909,
          "rendered": "59.09%"
      },
      "applies.total_applies": {
          "value": 784,
          "filterable_value": "784.0"
      },
      "job_listing_ctr.apply_started": {
          "value": 289,
          "filterable_value": "289.0"
      },
      "job_listing_ctr.job_page_visit": {
          "value": 440,
          "filterable_value": "440.0"
      },
      "job_listing_ctr": {
          "rendered": "65.68%",
          "value": 0.6568181818181819
      }
  },
  {
      "ctr_percent.event_date": {
          "value": "2024-09-18"
      },
      "ctr_percent.search_ctr": {
          "value": 0.382353,
          "rendered": "38.24%"
      },
      "applies.total_applies": {
          "value": 393,
          "filterable_value": "393.0"
      },
      "job_listing_ctr.apply_started": {
          "value": 0,
          "filterable_value": "0.0"
      },
      "job_listing_ctr.job_page_visit": {
          "value": 0,
          "filterable_value": "0.0"
      },
      "job_listing_ctr": {
          "rendered": "",
          "value": null
      }
  },
  {
      "ctr_percent.event_date": {
          "value": "2024-09-19"
      },
      "ctr_percent.search_ctr": {
          "value": 0.5,
          "rendered": "50.00%"
      },
      "applies.total_applies": {
          "value": 168,
          "filterable_value": "168.0"
      },
      "job_listing_ctr.apply_started": {
          "value": 0,
          "filterable_value": "0.0"
      },
      "job_listing_ctr.job_page_visit": {
          "value": 0,
          "filterable_value": "0.0"
      },
      "job_listing_ctr": {
          "rendered": "",
          "value": null
      }
  }
]