export const AT_RISK_CONFIG = {
  showTitle: true,
  title: "At risk",
  entityName: "Categories with higher risk",
  optionSelection: true,
  options: [
    {
      targetKey: "view_normalised_tracking_event.spend_converted",
      valueKey: "value",
      display: "Spend",
    },
    {
      targetKey: "view_normalised_tracking_event.clicks",
      valueKey: "value",
      display: "Clicks",
    },
    {
      targetKey: "view_normalised_tracking_event.applies",
      valueKey: "value",
      display: "Applies",
    },
    {
      targetKey: "view_normalised_tracking_event.hires",
      valueKey: "value",
      display: "Hires",
    },
  ],
};

export const AT_RISK_DATA = {
  categoriesWithHigherRiskCount: 12,
};
