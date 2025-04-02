export const PAGE_LOAD_TIME_CONFIG = {
  showTitle: true,
  title: "Page load time",
  xAxisTargetKey: "page_load_time.start_date",
  xAxisValueKey: "value",
  showStat: true,
  yAxisTargetKey: "page_load_time.load_time",
  yAxisValueKey: "value",
  yAxisType : "time",
  scoreParseType : "averageTime",
  scoreType : "time",
  parseDiffFromPrevious: true,
  prevCurrentTargetKey: "page_load_time.prev_current",
  prevCurrentValueKey: "value",
};

export const PAGE_LOAD_TIME_DATA = [
    {
        "page_load_time.prev_current": {
            "value": "Previous"
        },
        "page_load_time.start_date": {
            "value": "2024-09-03"
        },
        "page_load_time.load_time": {
            "value": 22.6110629783910055,
            "rendered": "2.611"
        }
    },
    {
        "page_load_time.prev_current": {
            "value": "Previous"
        },
        "page_load_time.start_date": {
            "value": "2024-09-04"
        },
        "page_load_time.load_time": {
            "value": 2.0025781610151023,
            "rendered": "2.003"
        }
    },
    {
        "page_load_time.prev_current": {
            "value": "Current"
        },
        "page_load_time.start_date": {
            "value": "2024-09-05"
        },
        "page_load_time.load_time": {
            "value": 2.0765054181278284,
            "rendered": "2.077"
        }
    },
    {
        "page_load_time.prev_current": {
            "value": "Current"
        },
        "page_load_time.start_date": {
            "value": "2024-09-06"
        },
        "page_load_time.load_time": {
            "value": 12.0765054181278284,
            "rendered": "2.077"
        }
    }
]