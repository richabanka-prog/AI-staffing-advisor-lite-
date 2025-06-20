import OverviewWidget from "./widgets/Overview";
import SourcingSummaryWidget from "./widgets/SourcingSummary";
import QualityEngagement from "./widgets/QualityEngagment";
import SourceComparison from "./widgets/SourceComparison";
import SourcingQuality from "./widgets/SourcingQuality";
import CompareByDepartment from "./widgets/CompareByDepartment";
import EngagementBreakdown from "./widgets/EngagementBreakdown";
import BiasMonitor from "./widgets/BiasMonitor";
import MissedOpportunities from "./widgets/MissedOpportunities";
import ChannelBreakdown from "./widgets/ChannelBreakdown";
import PipelineRiskAlerts from "./widgets/PipelineRiskAlerts";
import PerformanceBreakdown from "./widgets/PerformanceBreakdown";

import data from "./data.json";

export const WIDGETS = [
  [
    {
      widgetId: "team-performance-1",
      widgetPosition: {
        width: 2,
        height: 1,
      },
      Component: OverviewWidget,
      data: [
        {
          "visitors_info.unique_visitors": {
            "value": 32,
          },
          "career_site_events.average_session_duration": {
            "value": 15,
            "rendered": "166.44"
          },
        }
      ],
      config: {
        "showTitle": true,
        "title": "Overview",
        "singleRecord": true,
        "recordPosition": "last",
        "descriptionSuffix": " from previous period",
        "iconHeight": 24,
        "iconWidth": 24,
        "isDiffIconRequired": false,
        "descriptionDefaultText": "No change from previous period",
        "dataConfig": [
          {
            "title": "Active sourcers",
            "icon": "demand",
            "countTargetKey": "visitors_info.unique_visitors",
            "countValueKey": "value",
            "type": "number"
          },
          {
            "title": "Average roles per sourcer",
            "icon": "live-jobs",
            "countTargetKey": "career_site_events.average_session_duration",
            "countValueKey": "value",
            "type": "number"
          },
        ],
        "orientation": "vertical"
      }
    },
    {
      widgetId: "team-performance-2",
      widgetPosition: {
        width: 2,
        height: 1,
      },
      Component: SourcingSummaryWidget,
      data: data.sourcing_summary
    },
    {
      widgetId: "team-performance-3",
      widgetPosition: {
        width: 2,
        height: 1,
      },
      Component: QualityEngagement,
      data: [
        {
          "conversion_events.prev_current": {
            "value": "Previous"
          },
          "conversion_events.cs_visits": {
            "value": 20952,
            "rendered": "20,952"
          },
          "conversion_events.job_site_visits": {
            "value": 16339,
            "rendered": "16,339"
          },
          "conversion_events.apply_started": {
            "value": 6130,
            "rendered": "6,130"
          },
          "conversion_events.apply_completed": {
            "value": 4494,
            "rendered": "4,494"
          },
          "visited_job_page": {
            "rendered": "77.98%",
            "value": 0.7798300878197786
          },
          "visitors_applied_for_job": {
            "rendered": "29.26%",
            "value": 0.29257350133638793
          },
          "completed_the_application": {
            "rendered": "21.45%",
            "value": 0.2144902634593356
          },
          "jobsite_visit_diff": {
            "rendered": "",
            "value": null
          },
          "job_applied_diff": {
            "rendered": "",
            "value": null
          },
          "apply_completed_diff": {
            "rendered": "",
            "value": null
          }
        },
        {
          "conversion_events.prev_current": {
            "value": "Current"
          },
          "conversion_events.cs_visits": {
            "value": 18752,
            "rendered": "18,752"
          },
          "conversion_events.job_site_visits": {
            "value": 14704,
            "rendered": "14,704"
          },
          "conversion_events.apply_started": {
            "value": 4754,
            "rendered": "4,754"
          },
          "conversion_events.apply_completed": {
            "value": 3484,
            "rendered": "3,484"
          },
          "visited_job_page": {
            "rendered": "68%",
            "value": 0.7841296928327645
          },
          "visitors_applied_for_job": {
            "rendered": "85/100",
            "value": 0.25351962457337884
          },
          "completed_the_application": {
            "rendered": "18.58%",
            "value": 0.18579351535836178
          },
          "jobsite_visit_diff": {
            "rendered": "0.55%",
            "value": 0.005513515162009917
          },
          "job_applied_diff": {
            "rendered": "-13.35%",
            "value": -0.13348398465555733
          },
          "apply_completed_diff": {
            "rendered": "-13.38%",
            "value": -0.13379044642002755
          }
        }
      ],
      config: {
        "showTitle": true,
        "title": "Quality and engagement",
        "titleAtTop": true,
        "singleRecord": true,
        "recordPosition": "last",
        "descriptionSuffix": " from previous period",
        "iconHeight": 24,
        "iconWidth": 24,
        "isDiffIconRequired": true,
        "descriptionDefaultText": "No change from previous period",
        "dataConfig": [
          {
            "title": "Qualified pipeline ratio",
            "countTargetKey": "visited_job_page",
            "countValueKey": "rendered",
            "descriptionTargetKey": "jobsite_visit_diff",
            "descriptionValueKey": "rendered"
          },
          {
            "title": "Engagement score",
            "countTargetKey": "visitors_applied_for_job",
            "countValueKey": "rendered",
            "descriptionTargetKey": "job_applied_diff",
            "descriptionValueKey": "rendered"
          },
          // {
          //   "title": "Visitors completed the application",
          //   "countTargetKey": "completed_the_application",
          //   "countValueKey": "rendered",
          //   "descriptionTargetKey": "apply_completed_diff",
          //   "descriptionValueKey": "rendered"
          // }
        ],
        "orientation": "vertical"
      }
    },
  ],
  [
    {
      widgetId: "team-performance-4",
      widgetPosition: {
        width: 1,
        height: 1,
      },
      Component: SourceComparison
    },
  ],
  [
    {
      widgetId: "team-performance-5",
      widgetPosition: {
        width: 3,
        height: 1,
      },
      Component: SourcingQuality
    },
    {
      widgetId: "sourcer-performance-6",
      widgetPosition: {
        width: 1,
        height: 1,
      },
      Component: BiasMonitor,
      data: data.bias_monitor
    },
  ],
  [
    {
      widgetId: "team-performance-9",
      widgetPosition: {
        width: 1,
        height: 1,
      },
      Component: EngagementBreakdown,
      data: [
        {
          "engagement_conversion_scores.event_date": {
            "value": "2025-06-01"
          },
          "engagement_conversion_scores.engagement_crm": {
            "value": 22.673275,
            "rendered": "23"
          },
          "engagement_conversion_scores.engagement_organic": {
            "value": 100,
            "rendered": "100",
            "filterable_value": "100.0"
          },
          "engagement_conversion_scores.engagement_programmatic": {
            "value": 100,
            "rendered": "100",
            "filterable_value": "100.0"
          },
          "engagement_conversion_scores.engagement_score": {
            "value": 83.39337498580616,
            "rendered": "83",
            "filterable_value": "83.393374985806166"
          }
        },
        {
          "engagement_conversion_scores.event_date": {
            "value": "2025-06-02"
          },
          "engagement_conversion_scores.engagement_crm": {
            "value": 12.3313194444445,
            "rendered": "12"
          },
          "engagement_conversion_scores.engagement_organic": {
            "value": 100,
            "rendered": "100",
            "filterable_value": "100.0"
          },
          "engagement_conversion_scores.engagement_programmatic": {
            "value": 100,
            "rendered": "100",
            "filterable_value": "100.0"
          },
          "engagement_conversion_scores.engagement_score": {
            "value": 86.50535198657641,
            "rendered": "87",
            "filterable_value": "86.505351986576416"
          }
        },
        {
          "engagement_conversion_scores.event_date": {
            "value": "2025-06-03"
          },
          "engagement_conversion_scores.engagement_crm": {
            "value": 28.6054772257835,
            "rendered": "29"
          },
          "engagement_conversion_scores.engagement_organic": {
            "value": 100,
            "rendered": "100",
            "filterable_value": "100.0"
          },
          "engagement_conversion_scores.engagement_programmatic": {
            "value": 100,
            "rendered": "100",
            "filterable_value": "100.0"
          },
          "engagement_conversion_scores.engagement_score": {
            "value": 82.51021183361512,
            "rendered": "83",
            "filterable_value": "82.510211833615123"
          }
        },
        {
          "engagement_conversion_scores.event_date": {
            "value": "2025-06-04"
          },
          "engagement_conversion_scores.engagement_crm": {
            "value": 23.57913180326625,
            "rendered": "24"
          },
          "engagement_conversion_scores.engagement_organic": {
            "value": 100,
            "rendered": "100",
            "filterable_value": "100.0"
          },
          "engagement_conversion_scores.engagement_programmatic": {
            "value": 100,
            "rendered": "100",
            "filterable_value": "100.0"
          },
          "engagement_conversion_scores.engagement_score": {
            "value": 80.22919826069328,
            "rendered": "80"
          }
        },
        {
          "engagement_conversion_scores.event_date": {
            "value": "2025-06-05"
          },
          "engagement_conversion_scores.engagement_crm": {
            "value": 33.8335375854701,
            "rendered": "34"
          },
          "engagement_conversion_scores.engagement_organic": {
            "value": 100,
            "rendered": "100",
            "filterable_value": "100.0"
          },
          "engagement_conversion_scores.engagement_programmatic": {
            "value": 100,
            "rendered": "100",
            "filterable_value": "100.0"
          },
          "engagement_conversion_scores.engagement_score": {
            "value": 78.75832947608048,
            "rendered": "79",
            "filterable_value": "78.758329476080474"
          }
        },
        {
          "engagement_conversion_scores.event_date": {
            "value": "2025-06-06"
          },
          "engagement_conversion_scores.engagement_crm": {
            "value": 28.984508751780666,
            "rendered": "29",
            "filterable_value": "28.984508751780667"
          },
          "engagement_conversion_scores.engagement_organic": {
            "value": 99.8046101294798,
            "rendered": "100",
            "filterable_value": "99.804610129479792"
          },
          "engagement_conversion_scores.engagement_programmatic": {
            "value": 100,
            "rendered": "100",
            "filterable_value": "100.0"
          },
          "engagement_conversion_scores.engagement_score": {
            "value": 80.47003123730697,
            "rendered": "80",
            "filterable_value": "80.470031237306971"
          }
        },
        {
          "engagement_conversion_scores.event_date": {
            "value": "2025-06-07"
          },
          "engagement_conversion_scores.engagement_crm": {
            "value": 32.120696430097716,
            "rendered": "32",
            "filterable_value": "32.120696430097714"
          },
          "engagement_conversion_scores.engagement_organic": {
            "value": 94.05953777082605,
            "rendered": "94",
            "filterable_value": "94.059537770826059"
          },
          "engagement_conversion_scores.engagement_programmatic": {
            "value": 100,
            "rendered": "100",
            "filterable_value": "100.0"
          },
          "engagement_conversion_scores.engagement_score": {
            "value": 77.89541896172031,
            "rendered": "78",
            "filterable_value": "77.895418961720308"
          }
        },
        {
          "engagement_conversion_scores.event_date": {
            "value": "2025-06-08"
          },
          "engagement_conversion_scores.engagement_crm": {
            "value": 30.44222023943075,
            "rendered": "30"
          },
          "engagement_conversion_scores.engagement_organic": {
            "value": 89.00576750558808,
            "rendered": "89",
            "filterable_value": "89.005767505588083"
          },
          "engagement_conversion_scores.engagement_programmatic": {
            "value": 100,
            "rendered": "100",
            "filterable_value": "100.0"
          },
          "engagement_conversion_scores.engagement_score": {
            "value": 76.46634798080005,
            "rendered": "76",
            "filterable_value": "76.466347980800058"
          }
        },
        {
          "engagement_conversion_scores.event_date": {
            "value": "2025-06-09"
          },
          "engagement_conversion_scores.engagement_crm": {
            "value": 30.380073630335723,
            "rendered": "30",
            "filterable_value": "30.380073630335722"
          },
          "engagement_conversion_scores.engagement_organic": {
            "value": 87.71450566587774,
            "rendered": "88",
            "filterable_value": "87.714505665877741"
          },
          "engagement_conversion_scores.engagement_programmatic": {
            "value": 100,
            "rendered": "100",
            "filterable_value": "100.0"
          },
          "engagement_conversion_scores.engagement_score": {
            "value": 77.3659472249546,
            "rendered": "77",
            "filterable_value": "77.365947224954589"
          }
        },
        {
          "engagement_conversion_scores.event_date": {
            "value": "2025-06-10"
          },
          "engagement_conversion_scores.engagement_crm": {
            "value": 39.75429217639305,
            "rendered": "40"
          },
          "engagement_conversion_scores.engagement_organic": {
            "value": 85.96315470944397,
            "rendered": "86",
            "filterable_value": "85.963154709443967"
          },
          "engagement_conversion_scores.engagement_programmatic": {
            "value": 100,
            "rendered": "100",
            "filterable_value": "100.0"
          },
          "engagement_conversion_scores.engagement_score": {
            "value": 81.77300858975576,
            "rendered": "82",
            "filterable_value": "81.773008589755763"
          }
        },
        {
          "engagement_conversion_scores.event_date": {
            "value": "2025-06-11"
          },
          "engagement_conversion_scores.engagement_crm": {
            "value": 36.50792470581187,
            "rendered": "37",
            "filterable_value": "36.507924705811864"
          },
          "engagement_conversion_scores.engagement_organic": {
            "value": 85.99033480970878,
            "rendered": "86",
            "filterable_value": "85.990334809708788"
          },
          "engagement_conversion_scores.engagement_programmatic": {
            "value": 100,
            "rendered": "100",
            "filterable_value": "100.0"
          },
          "engagement_conversion_scores.engagement_score": {
            "value": 83.54224264486878,
            "rendered": "84",
            "filterable_value": "83.542242644868785"
          }
        },
        {
          "engagement_conversion_scores.event_date": {
            "value": "2025-06-12"
          },
          "engagement_conversion_scores.engagement_crm": {
            "value": 36.007366258105336,
            "rendered": "36",
            "filterable_value": "36.007366258105333"
          },
          "engagement_conversion_scores.engagement_organic": {
            "value": 85.57923441422433,
            "rendered": "86",
            "filterable_value": "85.579234414224333"
          },
          "engagement_conversion_scores.engagement_programmatic": {
            "value": 100,
            "rendered": "100",
            "filterable_value": "100.0"
          },
          "engagement_conversion_scores.engagement_score": {
            "value": 82.96617361979526,
            "rendered": "83",
            "filterable_value": "82.966173619795261"
          }
        },
        {
          "engagement_conversion_scores.event_date": {
            "value": "2025-06-13"
          },
          "engagement_conversion_scores.engagement_crm": {
            "value": 34.80072759489446,
            "rendered": "35",
            "filterable_value": "34.800727594894462"
          },
          "engagement_conversion_scores.engagement_organic": {
            "value": 83.15251117398802,
            "rendered": "83",
            "filterable_value": "83.152511173988019"
          },
          "engagement_conversion_scores.engagement_programmatic": {
            "value": 100,
            "rendered": "100",
            "filterable_value": "100.0"
          },
          "engagement_conversion_scores.engagement_score": {
            "value": 80.62777871080065,
            "rendered": "81",
            "filterable_value": "80.627778710800648"
          }
        },
        {
          "engagement_conversion_scores.event_date": {
            "value": "2025-06-14"
          },
          "engagement_conversion_scores.engagement_crm": {
            "value": 34.03166223097343,
            "rendered": "34",
            "filterable_value": "34.031662230973429"
          },
          "engagement_conversion_scores.engagement_organic": {
            "value": 82.55794160574712,
            "rendered": "83",
            "filterable_value": "82.557941605747113"
          },
          "engagement_conversion_scores.engagement_programmatic": {
            "value": 100,
            "rendered": "100",
            "filterable_value": "100.0"
          },
          "engagement_conversion_scores.engagement_score": {
            "value": 78.99810576255177,
            "rendered": "79",
            "filterable_value": "78.998105762551771"
          }
        },
        {
          "engagement_conversion_scores.event_date": {
            "value": "2025-06-15"
          },
          "engagement_conversion_scores.engagement_crm": {
            "value": 32.7897925266863,
            "rendered": "33"
          },
          "engagement_conversion_scores.engagement_organic": {
            "value": 80.54663314621057,
            "rendered": "81",
            "filterable_value": "80.546633146210572"
          },
          "engagement_conversion_scores.engagement_programmatic": {
            "value": 100,
            "rendered": "100",
            "filterable_value": "100.0"
          },
          "engagement_conversion_scores.engagement_score": {
            "value": 77.31061254333669,
            "rendered": "77",
            "filterable_value": "77.310612543336686"
          }
        },
        {
          "engagement_conversion_scores.event_date": {
            "value": "2025-06-16"
          },
          "engagement_conversion_scores.engagement_crm": {
            "value": 31.856007446893408,
            "rendered": "32",
            "filterable_value": "31.856007446893406"
          },
          "engagement_conversion_scores.engagement_organic": {
            "value": 80.08182570032368,
            "rendered": "80",
            "filterable_value": "80.081825700323682"
          },
          "engagement_conversion_scores.engagement_programmatic": {
            "value": 100,
            "rendered": "100",
            "filterable_value": "100.0"
          },
          "engagement_conversion_scores.engagement_score": {
            "value": 76.76205275125301,
            "rendered": "77",
            "filterable_value": "76.762052751253008"
          }
        },
        {
          "engagement_conversion_scores.event_date": {
            "value": "2025-06-17"
          },
          "engagement_conversion_scores.engagement_crm": {
            "value": 30.0422109304095,
            "rendered": "30"
          },
          "engagement_conversion_scores.engagement_organic": {
            "value": 79.79651077694723,
            "rendered": "80"
          },
          "engagement_conversion_scores.engagement_programmatic": {
            "value": 100,
            "rendered": "100",
            "filterable_value": "100.0"
          },
          "engagement_conversion_scores.engagement_score": {
            "value": 75.7588637546777,
            "rendered": "76",
            "filterable_value": "75.758863754677702"
          }
        },
        {
          "engagement_conversion_scores.event_date": {
            "value": "2025-06-18"
          },
          "engagement_conversion_scores.engagement_crm": {
            "value": 30.718890522594723,
            "rendered": "31",
            "filterable_value": "30.718890522594722"
          },
          "engagement_conversion_scores.engagement_organic": {
            "value": 79.64857086020331,
            "rendered": "80"
          },
          "engagement_conversion_scores.engagement_programmatic": {
            "value": 100,
            "rendered": "100",
            "filterable_value": "100.0"
          },
          "engagement_conversion_scores.engagement_score": {
            "value": 77.03043511135593,
            "rendered": "77",
            "filterable_value": "77.030435111355922"
          }
        },
        {
          "engagement_conversion_scores.event_date": {
            "value": "2025-06-19"
          },
          "engagement_conversion_scores.engagement_crm": {
            "value": 29.53489913881442,
            "rendered": "30",
            "filterable_value": "29.534899138814421"
          },
          "engagement_conversion_scores.engagement_organic": {
            "value": 78.95782855609217,
            "rendered": "79",
            "filterable_value": "78.957828556092171"
          },
          "engagement_conversion_scores.engagement_programmatic": {
            "value": 100,
            "rendered": "100",
            "filterable_value": "100.0"
          },
          "engagement_conversion_scores.engagement_score": {
            "value": 77.59285489587448,
            "rendered": "78",
            "filterable_value": "77.592854895874479"
          }
        },
        {
          "engagement_conversion_scores.event_date": {
            "value": "2025-06-20"
          },
          "engagement_conversion_scores.engagement_crm": {
            "value": 780,
            "rendered": "28"
          },
          "engagement_conversion_scores.engagement_organic": {
            "value": 2600,
            "rendered": "78",
            "filterable_value": "78.345270845602312"
          },
          "engagement_conversion_scores.engagement_programmatic": {
            "value": 1300,
            "rendered": "100",
            "filterable_value": "100.0"
          },
          "engagement_conversion_scores.engagement_score": {
            "value": 85.42165153960332,
            "rendered": "76",
            "filterable_value": "76.421651539603323"
          }
        }
      ],
      config: {
        "showTitle": true,
        "title": "Engagement breakdown",
        "scoreTargetKey": "engagement_conversion_scores.engagement_score",
        "scoreValueKey": "value",
        "xAxisTargetKey": "engagement_conversion_scores.event_date",
        "xAxisValueKey": "value",
        "scoreLabel": "Score",
        "progressBarColorRequired": true,
        "statsConfig": [
          {
            "label": "Email/SMS sent",
            "targetKey": "engagement_conversion_scores.engagement_organic",
            "valueKey": "value"
          },
          {
            "label": "Open rate",
            "targetKey": "engagement_conversion_scores.engagement_programmatic",
            "valueKey": "value"
          },
          {
            "label": "Response rate",
            "targetKey": "engagement_conversion_scores.engagement_crm",
            "valueKey": "value"
          }
        ],
        "chartHeight": 100
      }
    },
    {
      widgetId: "team-performance-10",
      widgetPosition: {
        width: 3,
        height: 1,
      },
      Component: CompareByDepartment
    },
  ],
  [
    {
      widgetId: "team-performance-11",
      widgetPosition: {
        width: 2,
        height: 1,
      },
      Component: ChannelBreakdown,
      data: data.channel_breakdown
    },
    {
      widgetId: "team-performance-12",
      widgetPosition: {
        width: 3,
        height: 1,
      },
      Component: MissedOpportunities,
      data: data.missed_talent_pool
    },
  ],
  [
    {
      widgetId: "team-performance-7",
      widgetPosition: {
        width: 1,
        height: 1,
      },
      Component: PipelineRiskAlerts
    },
  ],
  [
    {
      widgetId: "sourcer-performance-11",
      widgetPosition: {
        width: 1,
        height: 1,
      },
      Component: PerformanceBreakdown,
      data: data.performance_breakdown
    },
  ],
]