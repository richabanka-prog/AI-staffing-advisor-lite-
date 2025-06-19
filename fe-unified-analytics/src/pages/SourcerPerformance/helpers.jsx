import OverviewWidget from "../../widgets/Programmatic/OverviewWidget";
import QualityEngagement from "./widgets/QualityEngagement";
import Updates from "./widgets/Updates";
import MyPerformance from "./widgets/MyPerformance";
import SourcingConversion from "./widgets/SourcingConversion";
import EngagementBreakdown from "./widgets/EngagementBreakdown";
import BiasMonitor from "./widgets/BiasMonitor";
import PeriodOverPeriod from "./widgets/PeriodOverPeriod";
import ChannelBreakdown from "./widgets/ChannelBreakdown";
import MissedOpportunities from "./widgets/MissedOpportunities";
import Leaderboard from "./widgets/Leaderboard";

export const WIDGETS = [
  [
    {
      widgetId: "sourcer-performance-1",
      widgetPosition: {
        width: 2,
        height: 1,
      },
      config: {
        "showTitle": true,
        "title": "Overview",
        "metrics": [
          {
            "title": "Sourced vs target",
            "metricKey": "Sourced vs target",
            "diffKey": "Sourced vs target Diff",
            icon: "eye-outlined"
          },
          {
            "title": "Candidates outreached",
            "metricKey": "Candidates outreached",
            "diffKey": "Candidates outreached Diff",
            icon: "clicks-outlined"
          },
          {
            "title": "Time to source",
            "metricKey": "Time to source",
            "diffKey": "Time to source Diff",
            icon: "cpc-orange"
          },
          // {
          //   "title": "CPH",
          //   "metricKey": "CPH",
          //   "diffKey": "CPH Diff"
          // }
        ]
      },
      data: [
        {
          "Prev Current": "Previous",
          "Sourced vs target": 46288867.22,
          "Candidates outreached": 144.52,
          "Time to source": 6655.48,
          "Currency": "₹",
          "Sourced vs target Diff": null,
          "Candidates outreached Diff": null,
          "Time to source Diff": null,
        },
        {
          "Prev Current": "Current",
          "Sourced vs target": "7/15(47%)",
          "Candidates outreached": 27,
          "Time to source": "19 days",
          "Currency": "₹",
          "Sourced vs target Diff": "9.78%",
          "Candidates outreached Diff": "10.4%",
          "Time to source Diff": "3.76%",
        }
      ],
      Component: OverviewWidget
    },
    {
      widgetId: "sourcer-performance-2",
      widgetPosition: {
        width: 1,
        height: 1,
      },
      Component: QualityEngagement
    },
    {
      widgetId: "sourcer-performance-3",
      widgetPosition: {
        width: 2,
        height: 1,
      },
      Component: Updates
    },
  ],
  [
    {
      widgetId: "sourcer-performance-4",
      widgetPosition: {
        width: 1,
        height: 1,
      },
      Component: MyPerformance
    },
  ],
  [
    {
      widgetId: "sourcer-performance-5",
      widgetPosition: {
        width: 3,
        height: 1,
      },
      Component: SourcingConversion
    },
    {
      widgetId: "sourcer-performance-6",
      widgetPosition: {
        width: 1,
        height: 1,
      },
      Component: BiasMonitor
    },
  ],
  [
    {
      widgetId: "sourcer-performance-7",
      widgetPosition: {
        width: 1,
        height: 1,
      },
      Component: EngagementBreakdown
    },
    {
      widgetId: "sourcer-performance-8",
      widgetPosition: {
        width: 3,
        height: 1,
      },
      Component: PeriodOverPeriod
    },
  ],
  [
    {
      widgetId: "sourcer-performance-9",
      widgetPosition: {
        width: 1,
        height: 1,
      },
      Component: ChannelBreakdown
    },
    {
      widgetId: "sourcer-performance-10",
      widgetPosition: {
        width: 1,
        height: 1,
      },
      Component: MissedOpportunities
    },
  ],
  [
    {
      widgetId: "sourcer-performance-11",
      widgetPosition: {
        width: 1,
        height: 1,
      },
      Component: Leaderboard,
      data: [
        {
          "page_wise_metrics.page_name": {
            "value": "Hourly Jobs"
          },
          "page_wise_metrics.bounce_rate": {
            "value": 0.396510789474,
            "rendered": "39.65%"
          },
          "page_wise_metrics.average_time_spent": {
            "value": 175.098432259661,
            "rendered": "175.10"
          },
          "page_wise_metrics.unique_visitors": {
            "value": 12049,
            "rendered": "12,049"
          },
          "page_wise_metrics.total_visitors": {
            "value": 16887,
            "rendered": "16,887"
          },
          "page_wise_metrics.event_count": {
            "value": 43726,
            "rendered": "43,726"
          },
          "page_wise_metrics.average_scroll_depth": {
            "value": 0.14549114597400659,
            "rendered": "14.55%"
          }
        },
        {
          "page_wise_metrics.page_name": {
            "value": "Home"
          },
          "page_wise_metrics.bounce_rate": {
            "value": 0.434494210526,
            "rendered": "43.45%"
          },
          "page_wise_metrics.average_time_spent": {
            "value": 59.348109394843,
            "rendered": "59.35"
          },
          "page_wise_metrics.unique_visitors": {
            "value": 5039,
            "rendered": "5,039"
          },
          "page_wise_metrics.total_visitors": {
            "value": 6118,
            "rendered": "6,118"
          },
          "page_wise_metrics.event_count": {
            "value": 11519,
            "rendered": "11,519"
          },
          "page_wise_metrics.average_scroll_depth": {
            "value": 0.04535629560610058,
            "rendered": "4.54%"
          }
        },
        {
          "page_wise_metrics.page_name": {
            "value": "SportChek"
          },
          "page_wise_metrics.bounce_rate": {
            "value": 0.560814157895,
            "rendered": "56.08%"
          },
          "page_wise_metrics.average_time_spent": {
            "value": 90.789027668308,
            "rendered": "90.79"
          },
          "page_wise_metrics.unique_visitors": {
            "value": 2162,
            "rendered": "2,162"
          },
          "page_wise_metrics.total_visitors": {
            "value": 2629,
            "rendered": "2,629"
          },
          "page_wise_metrics.event_count": {
            "value": 4692,
            "rendered": "4,692"
          },
          "page_wise_metrics.average_scroll_depth": {
            "value": 0.08804086234149792,
            "rendered": "8.80%"
          }
        },
        {
          "page_wise_metrics.page_name": {
            "value": "Home Page"
          },
          "page_wise_metrics.bounce_rate": {
            "value": 0.413360157895,
            "rendered": "41.34%"
          },
          "page_wise_metrics.average_time_spent": {
            "value": 73.831549666569,
            "rendered": "73.83"
          },
          "page_wise_metrics.unique_visitors": {
            "value": 976
          },
          "page_wise_metrics.total_visitors": {
            "value": 1469,
            "rendered": "1,469"
          },
          "page_wise_metrics.event_count": {
            "value": 2954,
            "rendered": "2,954"
          },
          "page_wise_metrics.average_scroll_depth": {
            "value": 0.09076055266920302,
            "rendered": "9.08%"
          }
        },
        {
          "page_wise_metrics.page_name": {
            "value": "PartSource"
          },
          "page_wise_metrics.bounce_rate": {
            "value": 0.644922315789,
            "rendered": "64.49%"
          },
          "page_wise_metrics.average_time_spent": {
            "value": 130.72614096487,
            "rendered": "130.73"
          },
          "page_wise_metrics.unique_visitors": {
            "value": 589
          },
          "page_wise_metrics.total_visitors": {
            "value": 685
          },
          "page_wise_metrics.event_count": {
            "value": 1100,
            "rendered": "1,100"
          },
          "page_wise_metrics.average_scroll_depth": {
            "value": 0.1436091184898779,
            "rendered": "14.36%"
          }
        },
        {
          "page_wise_metrics.page_name": {
            "value": "Search Jobs"
          },
          "page_wise_metrics.bounce_rate": {
            "value": 0.536262052632,
            "rendered": "53.63%"
          },
          "page_wise_metrics.average_time_spent": {
            "value": 191.374129634737,
            "rendered": "191.37"
          },
          "page_wise_metrics.unique_visitors": {
            "value": 472
          },
          "page_wise_metrics.total_visitors": {
            "value": 798
          },
          "page_wise_metrics.event_count": {
            "value": 1898,
            "rendered": "1,898"
          },
          "page_wise_metrics.average_scroll_depth": {
            "value": 0.2369243080368607,
            "rendered": "23.69%"
          }
        },
        {
          "page_wise_metrics.page_name": {
            "value": "Join Our Talent Community"
          },
          "page_wise_metrics.bounce_rate": {
            "value": 0.712146486486,
            "rendered": "71.21%"
          },
          "page_wise_metrics.average_time_spent": {
            "value": 109.344440202804,
            "rendered": "109.34"
          },
          "page_wise_metrics.unique_visitors": {
            "value": 427
          },
          "page_wise_metrics.total_visitors": {
            "value": 473
          },
          "page_wise_metrics.event_count": {
            "value": 729
          },
          "page_wise_metrics.average_scroll_depth": {
            "value": 0.15125171487800065,
            "rendered": "15.13%"
          }
        },
        {
          "page_wise_metrics.page_name": {
            "value": "Mark's",
            "filterable_value": "\"Mark's\""
          },
          "page_wise_metrics.bounce_rate": {
            "value": 0.592705578947,
            "rendered": "59.27%"
          },
          "page_wise_metrics.average_time_spent": {
            "value": 55.065665048876,
            "rendered": "55.07"
          },
          "page_wise_metrics.unique_visitors": {
            "value": 367
          },
          "page_wise_metrics.total_visitors": {
            "value": 414
          },
          "page_wise_metrics.event_count": {
            "value": 664
          },
          "page_wise_metrics.average_scroll_depth": {
            "value": 0.09484379203642095,
            "rendered": "9.48%"
          }
        },
        {
          "page_wise_metrics.page_name": {
            "value": "Emplois horaires"
          },
          "page_wise_metrics.bounce_rate": {
            "value": 0.470666631579,
            "rendered": "47.07%"
          },
          "page_wise_metrics.average_time_spent": {
            "value": 136.71455874289,
            "rendered": "136.71"
          },
          "page_wise_metrics.unique_visitors": {
            "value": 345
          },
          "page_wise_metrics.total_visitors": {
            "value": 383
          },
          "page_wise_metrics.event_count": {
            "value": 787
          },
          "page_wise_metrics.average_scroll_depth": {
            "value": 0.13056103555470128,
            "rendered": "13.06%"
          }
        },
        {
          "page_wise_metrics.page_name": {
            "value": "D'accueil",
            "filterable_value": "\"D'accueil\""
          },
          "page_wise_metrics.bounce_rate": {
            "value": 0.204577210526,
            "rendered": "20.46%"
          },
          "page_wise_metrics.average_time_spent": {
            "value": 89.081523007055,
            "rendered": "89.08"
          },
          "page_wise_metrics.unique_visitors": {
            "value": 253
          },
          "page_wise_metrics.total_visitors": {
            "value": 282
          },
          "page_wise_metrics.event_count": {
            "value": 670
          },
          "page_wise_metrics.average_scroll_depth": {
            "value": 0.08221327081228978,
            "rendered": "8.22%"
          }
        },
        {
          "page_wise_metrics.page_name": {
            "value": "L'Équipeur",
            "filterable_value": "\"L'Équipeur\""
          },
          "page_wise_metrics.bounce_rate": {
            "value": 0.371173263158,
            "rendered": "37.12%"
          },
          "page_wise_metrics.average_time_spent": {
            "value": 93.704895180259,
            "rendered": "93.70"
          },
          "page_wise_metrics.unique_visitors": {
            "value": 249
          },
          "page_wise_metrics.total_visitors": {
            "value": 287
          },
          "page_wise_metrics.event_count": {
            "value": 633
          },
          "page_wise_metrics.average_scroll_depth": {
            "value": 0.2490194925299658,
            "rendered": "24.90%"
          }
        },
        {
          "page_wise_metrics.page_name": {
            "value": "Saved jobs"
          },
          "page_wise_metrics.bounce_rate": {
            "value": 0.735589242424,
            "rendered": "73.56%"
          },
          "page_wise_metrics.average_time_spent": {
            "value": 83.541607947965,
            "rendered": "83.54"
          },
          "page_wise_metrics.unique_visitors": {
            "value": 217
          },
          "page_wise_metrics.total_visitors": {
            "value": 258
          },
          "page_wise_metrics.event_count": {
            "value": 422
          },
          "page_wise_metrics.average_scroll_depth": {
            "value": 0.09261642222995883,
            "rendered": "9.26%"
          }
        },
        {
          "page_wise_metrics.page_name": {
            "value": "Pro Hockey Life"
          },
          "page_wise_metrics.bounce_rate": {
            "value": 0.627759105263,
            "rendered": "62.78%"
          },
          "page_wise_metrics.average_time_spent": {
            "value": 133.076386624953,
            "rendered": "133.08"
          },
          "page_wise_metrics.unique_visitors": {
            "value": 196
          },
          "page_wise_metrics.total_visitors": {
            "value": 217
          },
          "page_wise_metrics.event_count": {
            "value": 367
          },
          "page_wise_metrics.average_scroll_depth": {
            "value": 0.11250202024301745,
            "rendered": "11.25%"
          }
        },
        {
          "page_wise_metrics.page_name": {
            "value": "Atmosphere"
          },
          "page_wise_metrics.bounce_rate": {
            "value": 0.560851947368,
            "rendered": "56.09%"
          },
          "page_wise_metrics.average_time_spent": {
            "value": 138.416126025729,
            "rendered": "138.42"
          },
          "page_wise_metrics.unique_visitors": {
            "value": 106
          },
          "page_wise_metrics.total_visitors": {
            "value": 114
          },
          "page_wise_metrics.event_count": {
            "value": 191
          },
          "page_wise_metrics.average_scroll_depth": {
            "value": 0.1755795929216982,
            "rendered": "17.56%"
          }
        },
        {
          "page_wise_metrics.page_name": {
            "value": "D’accueil"
          },
          "page_wise_metrics.bounce_rate": {
            "value": 0.3,
            "rendered": "30.00%"
          },
          "page_wise_metrics.average_time_spent": {
            "value": 28.1698,
            "rendered": "28.17"
          },
          "page_wise_metrics.unique_visitors": {
            "value": 7
          },
          "page_wise_metrics.total_visitors": {
            "value": 8
          },
          "page_wise_metrics.event_count": {
            "value": 18
          },
          "page_wise_metrics.average_scroll_depth": {
            "value": 0.0235,
            "rendered": "2.35%"
          }
        },
        {
          "page_wise_metrics.page_name": {
            "value": "Emplois sauvegardés"
          },
          "page_wise_metrics.bounce_rate": {
            "value": 0.75,
            "rendered": "75.00%"
          },
          "page_wise_metrics.average_time_spent": {
            "value": 11.1745,
            "rendered": "11.17"
          },
          "page_wise_metrics.unique_visitors": {
            "value": 4
          },
          "page_wise_metrics.total_visitors": {
            "value": 4
          },
          "page_wise_metrics.event_count": {
            "value": 4
          },
          "page_wise_metrics.average_scroll_depth": {
            "value": 0.095,
            "rendered": "9.50%"
          }
        },
        {
          "page_wise_metrics.page_name": {
            "value": "Our Banners"
          },
          "page_wise_metrics.bounce_rate": {
            "value": 0.5,
            "rendered": "50.00%"
          },
          "page_wise_metrics.average_time_spent": {
            "value": 58.734,
            "rendered": "58.73"
          },
          "page_wise_metrics.unique_visitors": {
            "value": 2
          },
          "page_wise_metrics.total_visitors": {
            "value": 2
          },
          "page_wise_metrics.event_count": {
            "value": 3
          },
          "page_wise_metrics.average_scroll_depth": {
            "value": 0,
            "rendered": "0.00%",
            "filterable_value": "0.0"
          }
        },
        {
          "page_wise_metrics.page_name": {
            "value": "Joignez-vous à notre réseau de talents",
            "filterable_value": "\"Joignez-vous à notre réseau de talents\""
          },
          "page_wise_metrics.bounce_rate": {
            "value": 0.666666666667,
            "rendered": "66.67%"
          },
          "page_wise_metrics.average_time_spent": {
            "value": 497.886333333333,
            "rendered": "497.89"
          },
          "page_wise_metrics.unique_visitors": {
            "value": 2
          },
          "page_wise_metrics.total_visitors": {
            "value": 3
          },
          "page_wise_metrics.event_count": {
            "value": 4
          },
          "page_wise_metrics.average_scroll_depth": {
            "value": 0.08666666666666667,
            "rendered": "8.67%"
          }
        },
        {
          "page_wise_metrics.page_name": {
            "value": "De recherche d'emploi",
            "filterable_value": "\"De recherche d'emploi\""
          },
          "page_wise_metrics.bounce_rate": {
            "value": 0,
            "rendered": "0.00%"
          },
          "page_wise_metrics.average_time_spent": {
            "value": 1427.159,
            "rendered": "1,427.16"
          },
          "page_wise_metrics.unique_visitors": {
            "value": 1
          },
          "page_wise_metrics.total_visitors": {
            "value": 1
          },
          "page_wise_metrics.event_count": {
            "value": 23
          },
          "page_wise_metrics.average_scroll_depth": {
            "value": 0,
            "rendered": "0.00%",
            "filterable_value": "0.0"
          }
        }
      ],
      config: {
        "showTitle": true,
        "title": "Leaderboard",
        "sortSelection": true,
        "sortFilterKey": "page_wise_metrics.sort_by",
        "columns": [
          {
            "title": "Page",
            "dataTargetKey": "page_wise_metrics.page_name",
            "dataValueKey": "value"
          },
          {
            "title": "Bounce rate",
            "dataTargetKey": "page_wise_metrics.bounce_rate",
            "dataValueKey": "rendered",
            "alignRight": true
          },
          {
            "title": "Average time spent",
            "dataTargetKey": "page_wise_metrics.average_time_spent",
            "dataValueKey": "value",
            "type": "time",
            "alignRight": true
          },
          {
            "title": "Unique visitors",
            "dataTargetKey": "page_wise_metrics.unique_visitors",
            "dataValueKey": "value",
            "type": "number"
          },
          {
            "title": "Total visitors",
            "dataTargetKey": "page_wise_metrics.total_visitors",
            "dataValueKey": "value",
            "type": "number"
          },
          {
            "title": "Page views",
            "dataTargetKey": "page_wise_metrics.event_count",
            "dataValueKey": "value",
            "type": "number"
          },
          {
            "title": "Scroll depth",
            "dataTargetKey": "page_wise_metrics.average_scroll_depth",
            "dataValueKey": "rendered",
            "alignRight": true
          }
        ],
        "sortOptions": [
          {
            "key": "High sourcing volume",
            "display": "High sourcing volume"
          },
          {
            "key": "High outreach",
            "display": "High outreach"
          },
          {
            "key": "Low time to source",
            "display": "Low time to source"
          },
          {
            "key": "High pipeline quality",
            "display": "High pipeline quality"
          },
          {
            "key": "High engagement",
            "display": "High engagement"
          }
        ],
        "filterTargets": [
          {
            "name": "sort",
            "target": "page_wise_metrics.sort_by",
            "value": "value"
          }
        ]
      }
    },
  ],
]