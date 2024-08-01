export const PAGE_LOAD_TIME_CONFIG = {
  showTitle: true,
  title: "Page load time",
  xAxisTargetKey: "career_site_events.x",
  xAxisValueKey: "value",
  showStat: true,
  statValueTargetKey: "crm_talent_pool_data.candidates",
  statValueValueKey: "value",
  statLabel: "Avg time spent on Application form",
  yAxisTargetKey: "career_site_events.y",
  yAxisValueKey: "value",
};

export const PAGE_LOAD_TIME_DATA = [
  {
    "career_site_events.label": {
      value: "Personal Information",
    },
    "career_site_events.x": {
      value: 2,
    },
    "career_site_events.y": {
      value: 0.7,
      rendered: "2.43",
    },
  },
  {
    "career_site_events.label": {
      value: "Resume Upload",
    },
    "career_site_events.x": {
      value: 10,
    },
    "career_site_events.y": {
      value: 1.2,
      rendered: "2.43",
    },
  },
  {
    "career_site_events.label": {
      value: "Cover Letter",
    },
    "career_site_events.x": {
      value: 200,
    },
    "career_site_events.y": {
      value: 2.3,
      rendered: "2.43",
    },
  },
];
