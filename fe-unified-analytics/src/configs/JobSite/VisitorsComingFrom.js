export const VISITORS_COMING_FROM_CONFIG = {
  showTitle: true,
  title: "Visitors coming from",
  labelTargetKey: "visitors_source.event_source",
  labelValueKey: "value",
  valueTargetKey: "visitors_source.total_visitors",
  valueValueKey: "value",
  valueRenderedKey: "rendered",
  colors: ["#525DC2", "#649EF5", "#59CEE0", "#ED8C8C", "#A7A7A7"],
  isTriggerLocalFilterRequired: false,
  chartHeight : 200,
};

export const VISITORS_COMING_FROM_DATA = [
  {
      "visitors_source.event_source": {
          "value": "ORGANIC"
      },
      "visitors_source.total_visitors": {
          "value": 3215,
          "rendered": "3,215"
      }
  },
  {
      "visitors_source.event_source": {
          "value": "CRM"
      },
      "visitors_source.total_visitors": {
          "value": 52
      }
  }
];