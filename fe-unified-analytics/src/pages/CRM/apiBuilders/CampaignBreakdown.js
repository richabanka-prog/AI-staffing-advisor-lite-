import TableWidget from "../../../widgets/common/TableWidget";
import { GLOBAL_FILTER_KEYS } from "../../../constants/AppConstants";

const ADDITIONAL_FILTERS = [
  // { globalKey: "campaignBreakdownSort", localKey: "sortBy" },
  { globalKey: "useOldNewTable", localKey: "useOldNewTable" },
];

const WIDGET_IDENTIFIER = "crm_campaign_breakdown";

export const buildQueryKey = ({ advancedFilterOptions = [], filters }) => {
  const keys = [
    ...Object.values(GLOBAL_FILTER_KEYS),
    ...advancedFilterOptions?.map((item) => item.filter),
  ];

  const filterMap = keys.reduce((acc, key) => {
    if (filters[key]) {
      acc[key] = filters[key];
    }
    return acc;
  }, {});

  ADDITIONAL_FILTERS.forEach((item) => {
    if (filters[item.globalKey]) {
      filterMap[item.localKey] = filters[item.globalKey];
    }
  });

  return [WIDGET_IDENTIFIER, filterMap];
};

export const buildPayload = ({ filters, advancedFilterOptions = [] }) => {
  const keys = [
    ...Object.values(GLOBAL_FILTER_KEYS),
    ...advancedFilterOptions?.map((item) => item.filter),
  ];

  const excluded = [GLOBAL_FILTER_KEYS.DATE, GLOBAL_FILTER_KEYS.DATE_PROJECTED_SPEND];

  const filterMap = keys.reduce((acc, key) => {
    if (filters[key] && !excluded.includes(key)) {
      acc[key] = filters[key];
    }
    return acc;
  }, {});

  ADDITIONAL_FILTERS.forEach((item) => {
    if (filters[item.globalKey]) {
      filterMap[item.localKey] = filters[item.globalKey];
    }
  });

  return {
    filters: filterMap,
  };
};

export const buildFilterProps = ({ filters, config }) => {
  const filterTargets = config?.filterTargets || [];

  const filterProps = filterTargets.reduce((acc, item) => {
    if (filters[item.globalKey]) {
      acc[item.localKey] = filters[item.globalKey];
    }
    return acc;
  }, {});

  return filterProps;
};

export const CONFIG = {
  showTitle: true,
  title: "Campaign breakdown",
  sortSelection: true,
  sortFilterKey: "campaignBreakdownSort",
  tableHeight: "50vh",
  enableInfiniteScroll: true,
  showTotalRow: true,
  enableResizing: true,
  searchEnabled: true,
  searchPlaceholder: "Search across columns...",
  infoText:
    "This widget is not affected by the date filter. It shows campaign performance across the entire journey, regardless of the selected time range.",
  columns: [
    {
      title: "Campaign",
      key: "Campaign",
      size: 250,
      isTotalLabelMetric: true,
    },
    {
      title: "Channel",
      key: "Channel",
    },
    {
      title: "Goal",
      key: "Goal",
    },
    {
      title: "Audience",
      key: "Audience",
      type: "number",
      infoText:
        "Total number of unique participants targeted in this campaign. Each participant is counted once regardless of how many touch points they were part of.",
    },
    {
      title: "Total audience",
      key: "Total Audience",
      type: "number",
      infoText:
        "Total number of participants across all touch points in this campaign. A participant is counted once for every touch point they are included in.",
    },
    {
      title: "Deliveries",
      key: "Delivered",
      type: "number",
      infoText:
        "Total number of outreach messages successfully delivered. Monitor for drops that may signal list quality or technical issues.",
    },
    {
      title: "Delivery rate",
      key: "Delivery Rate",
      type: "ratio",
      infoText:
        "Delivered Messages ÷ Total Audience. Share of total outreach attempts that were successfully delivered. A low rate signals list or channel issues.",
    },
    {
      title: "Opens",
      key: "Opens",
      type: "number",
      infoText:
        "Total number of unique opens. Each recipient is counted once regardless of multiple opens. Indicates message visibility.",
    },
    {
      title: "Open rate",
      key: "Open Rate",
      type: "ratio",
      infoText:
        "Unique Opens ÷ Delivered Messages. Share of delivered messages that were opened. Reflects subject line and preview effectiveness.",
    },
    {
      title: "Clicks",
      key: "Clicked",
      type: "number",
      infoText:
        "Total number of unique clicks. Each recipient is counted once regardless of multiple clicks. Indicates engagement with content.",
    },
    {
      title: "Click rate",
      key: "Click Rate",
      type: "ratio",
      infoText:
        "Unique Clicks ÷ Delivered Messages. Share of delivered messages where a participant clicked a link. A low click rate despite high opens signals a content or CTA mismatch.",
    },
    {
      title: "Replies",
      key: "Replied",
      type: "number",
      infoText:
        "Total number of unique replies. Each recipient is counted once regardless of multiple responses. Indicates direct engagement.",
    },
    {
      title: "Reply rate",
      key: "Reply Rate",
      type: "ratio",
      infoText:
        "Unique Clicks ÷ Delivered Messages. Share of delivered messages where a participant clicked a link. A low click rate despite high opens signals a content or CTA mismatch.",
    },
  ],
  filterTargets: [
    {
      globalKey: "campaignBreakdownSort",
      localKey: "sort",
    },
  ],
};

export const CAMPAIGN_BREAKDOWN_CONFIG_MAP = {
  buildFilterProps,
  buildPayload,
  buildQueryKey,
  identifierKey: WIDGET_IDENTIFIER,
  Component: TableWidget,
  downloadedFileName: "Campaign Breakdown",
  config: CONFIG,
};
