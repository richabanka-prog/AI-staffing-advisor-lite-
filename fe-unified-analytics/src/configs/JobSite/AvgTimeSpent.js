export const AVG_TIME_SPENT_CONFIG = {
  showTitle: true,
  title: "Avg time spent on Application form",
  colors: ["#4FAD53", "#C7E473", "#FFCC69", "#ED8C8C", "#E74B4B"],
  pieChartUpdateFilter: "application_steps.time_duration",
  optionValueKey: "label",
  optionIdKey: "key",
  isTriggerLocalFilterRequired: true,
  filterTargetKey1: "breakdownBy",
  screenName: "Job Site",
  showStat: true,
  scoreTargetKey: "application_steps.time_duration",
  scoreValueKey: "value",
  statLabel: "Avg time spent on Application form",
  filterTargets: [
    {
      name: "breakdownBy",
      target: "application_steps.time_duration",
      value: "value",
    },
  ],
  labelTargetKey: "application_steps.application_steps",
  labelValueKey: "value",
  valueTargetKey: "application_steps.time_duration",
  valueValueKey: "value",
};

export const AVG_TIME_SPENT_DATA = [
  {
    "application_steps.application_steps": {
      value: "Personal details",
    },
    "application_steps.time_duration": {
      value: 210,
      filterable_value: "210.0",
    },
  },
  {
    "application_steps.application_steps": {
      value: "Sign up",
    },
    "application_steps.time_duration": {
      value: 30,
      filterable_value: "30.0",
    },
  },
  {
    "application_steps.application_steps": {
      value: "Resume upload",
    },
    "application_steps.time_duration": {
      value: 20,
      filterable_value: "20.0",
    },
  },
  {
    "application_steps.application_steps": {
      value: "Cover letter upload",
    },
    "application_steps.time_duration": {
      value: 15,
      filterable_value: "15.0",
    },
  },
];