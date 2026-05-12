import {
  CAREER_SITE_IDENTIFIERS,
  CRM_IDENTIFIERS,
  EXCHANGE_VISIBILITY_VALUES,
  GLOBAL_FILTER_KEYS,
  PROGRAMMATIC_IDENTIFIERS,
} from "../../constants/AppConstants";
import {
  REPORTS_CONFIG_MAP,
  CAMPAIGN_REPORT_TITLE,
  JOB_PERFORMANCE_REPORT_TITLE,
  EXPANSIONS_REPORT_TITLE,
  TOTAL_STATS_REPORT_TITLE,
  EVENT_REPORT_TITLE,
  REPORTS_GROUPS,
  SOCIAL_ANALYTICS_REPORT_TITLE,
} from "../../constants/ReportsConstants";

const FIELDS_TO_REMOVE = ["Apply", "Apply Start", "Click", "Hire", "APPLY_START", "APPLY"];
const APPLY_CUSTOM_FIELD_LABEL = "Click to apply";
const HIRE_CUSTOM_FIELD_LABEL = "Apply to hire";
const CONVERSION_LABEL_KEY = "Conversion";
const CONVERSION_TYPE_KEY = "Conversion Type";

const PUBLISHER_FILTERS = ["Publisher name", "Publisher type"];

export const COLUMN_ORDER = [
  {
    title: "Pinned columns (Max 4)",
    options: [],
  },
  {
    title: "Scrollable columns",
    options: [],
  },
];

export const MAX_FREEZE_LENGTH = 4;

export const EVENT_SUGGESTION_TYPES = ["Device Type", "Publisher Name"];

export const SCHEDULE_DOWNLOAD_OPTIONS = [
  // { name: "Schedule" },
  { name: "Download now" },
];

export const getReportAllowedFilters = (productKey) => {
  switch (productKey) {
    case "PROGRAMMATIC":
      return PROGRAMMATIC_IDENTIFIERS.globalFilters;
    case "CS":
      return CAREER_SITE_IDENTIFIERS.globalFilters;
    case "CRM":
      return CRM_IDENTIFIERS.globalFilters;
    default:
      return [];
  }
};

export const getStatusIcon = (status) => {
  switch (status) {
    case "A":
      return "statusActive";
    case "P":
      return "statusPaused";
    case "D":
      return "CRM__errorInfo";
    default:
      return null;
  }
};

export const getStatusText = (status) => {
  switch (status) {
    case "A":
      return "Active";
    case "P":
      return "Paused";
    case "D":
      return "Deleted";
    default:
      return "";
  }
};

export const parseMetrics = ({ metrics, type }) => {
  const METRIC_GROUP = REPORTS_CONFIG_MAP[type].METRICS;
  const init = [...METRIC_GROUP];
  // .map(item => ({ ...item, options: item.options.map(opt => ({ ...opt, id: JSON.stringify(opt) })) }))
  if (!metrics?.length) return init;
  const keys = metrics
    .filter((item) => Boolean(item[CONVERSION_TYPE_KEY]))
    .filter(
      (item) =>
        !FIELDS_TO_REMOVE.some(
          (field) => field.toLocaleLowerCase() === item[CONVERSION_TYPE_KEY].toLocaleLowerCase()
        )
    )
    .map((item) => ({ name: item[CONVERSION_TYPE_KEY], type: item[CONVERSION_LABEL_KEY] }));
  let customConversionCount = 1,
    tthCount = 1;
  const finalMetrics = keys.reduce((acc, item) => {
    const metricType = item.type;
    if (metricType === APPLY_CUSTOM_FIELD_LABEL) {
      const applies = acc.find((mg) => mg.title === "Applies");
      if (!!applies) {
        const options = [
          ...applies.options,
          {
            name: item.name,
            key: `customConversion${customConversionCount}`,
            columnFilterKey: `customConvParam${customConversionCount}`,
          },
        ];
        customConversionCount++;
        return [...acc.filter((a) => a.title !== applies.title), { ...applies, options }];
      }
    } else if (metricType === HIRE_CUSTOM_FIELD_LABEL) {
      const hires = acc.find((mg) => mg.title === "Hires");
      if (!!hires) {
        const options = [
          ...hires.options,
          { name: item.name, key: `tth${tthCount}`, columnFilterKey: `tthParam${tthCount}` },
        ];
        tthCount++;
        return [...acc.filter((a) => a.title !== hires.title), { ...hires, options }];
      }
    }
    return acc;
  }, init);

  return finalMetrics;
};

export const getBaseAdvancedFilterOptions = (showPublisherFilter, type = CAMPAIGN_REPORT_TITLE) => {
  const baseAdvancedFilters = REPORTS_CONFIG_MAP[type]?.BASE_ADVANCED_FILTERS || [];
  return baseAdvancedFilters?.map((item) => ({
    ...item,
    enabled: PUBLISHER_FILTERS.includes(item.name) ? showPublisherFilter : true,
  }));
};

export const getSocialAnalyticsAdvancedFilterOptions = (campaigns) => {
  if (!campaigns?.length) return [];
  const campaignOptions = campaigns.map((item) => ({
    name: item.value,
    key: item.key,
    enabled: true,
    field: item.key,
    filter: item.key,
  }));
  campaignOptions.push({
    name: "Campaign name",
    key: "Campaign Name",
    enabled: true,
    field: "Campaign Name",
    filter: "campaignName",
  });
  campaignOptions.push({
    name: "State",
    key: "State",
    enabled: true,
    field: "state",
    filter: "state",
  });
  campaignOptions.push({
    name: "Country",
    key: "Country",
    enabled: true,
    field: "country",
    filter: "country",
  });
  campaignOptions.push({
    name: "Ad group name",
    key: "Ad group name",
    enabled: true,
    field: "Ad group name",
    filter: "Ad group name",
  });
  campaignOptions.push({
    name: "Keywords",
    key: "Keywords",
    enabled: true,
    field: "Keywords",
    filter: "Keywords",
  });
  campaignOptions.push({
    name: "Match type",
    key: "Match type",
    enabled: true,
    field: "Match type",
    filter: "Match type",
  });
  return campaignOptions;
};

export const getSocialAnalyticsDimensions = ({ campaigns, draftDimensions, appliedDimensions }) => {
  let base = REPORTS_CONFIG_MAP[SOCIAL_ANALYTICS_REPORT_TITLE].DIMENSIONS.filter(
    (item) => item.title !== "Segments"
  );
  const exclusionSource = Array.isArray(draftDimensions)
    ? draftDimensions
    : (appliedDimensions ?? []);
  if (exclusionSource?.length) {
    const entityTitles = ["Geography", "Adgroup", "Keywords"];
    const hasEntities = exclusionSource.some((col) => entityTitles.includes(col.title));
    if (hasEntities) {
      if (exclusionSource.find((col) => col.title === "Geography")) {
        base = base.map((item) => {
          if (["Adgroup", "Keywords"].includes(item.title)) {
            return {
              ...item,
              options: item.options.map((opt) => ({
                ...opt,
                disabled: !!exclusionSource.find(
                  (col) =>
                    ["Geography"].includes(col.title) && col.options && col.options.length > 0
                ),
                disabledText: !!exclusionSource.find(
                  (col) =>
                    ["Geography"].includes(col.title) && col.options && col.options.length > 0
                )
                  ? "Cannot select Adgroup or Keywords due to Geography selection"
                  : undefined,
              })),
            };
          }
          return item;
        });
      }
      if (exclusionSource.find((col) => ["Adgroup", "Keywords"].includes(col.title))) {
        base = base.map((item) => {
          if (item.title === "Geography") {
            return {
              ...item,
              options: item.options.map((opt) => ({
                ...opt,
                disabled: !!exclusionSource.find(
                  (col) =>
                    ["Adgroup", "Keywords"].includes(col.title) &&
                    col.options &&
                    col.options.length > 0
                ),
                disabledText: !!exclusionSource.find(
                  (col) =>
                    ["Adgroup", "Keywords"].includes(col.title) &&
                    col.options &&
                    col.options.length > 0
                )
                  ? "Cannot select Geography due to Adgroup or Keywords selection"
                  : undefined,
              })),
            };
          }
          return item;
        });
      }
    }
  }
  if (!campaigns?.length) return base;
  const segments = campaigns.map((item) => ({
    name: item.value,
    key: `Segment ${item.key?.split("segment")[1]}`,
    columnFilterKey: `segmentParam${item.key?.split("segment")[1]}`,
  }));
  return [...base, { title: "Segments", options: segments }];
};

export const getDimensionFilters = (options, slice = 0, showPublisherFilter) => {
  const filters = slice ? options.slice(0, slice) : options;
  return filters
    .flatMap((item) => item.options)
    .map((item) => ({
      ...item,
      id: JSON.stringify(item),
      name: item.name,
      enabled: item.name.toLocaleLowerCase().startsWith("publisher") ? showPublisherFilter : true,
      field: item.key,
    }));
};

export const parseColumnSelected = (data, selected, type = "dimensions") => {
  return data
    .filter((dim) => !!selected?.[type]?.find((col) => col.title === dim.title))
    .map((dim) => {
      const opts = dim.options.filter((opt) => {
        const isOptionSelected = selected?.[type]
          ?.find((col) => col.title === dim.title)
          .options.some((o) => o.key === opt.key && o.name === opt.name);
        if (isOptionSelected) return true;
        return false;
      });
      return { ...dim, options: opts };
    });
};

const getCurrentFormattedDate = () => {
  const currentDate = new Date();
  const monthNames = [
    "Jan",
    "Feb",
    "Mar",
    "Apr",
    "May",
    "Jun",
    "Jul",
    "Aug",
    "Sep",
    "Oct",
    "Nov",
    "Dec",
  ];

  const day = String(currentDate.getDate()).padStart(2, "0");
  const month = monthNames[currentDate.getMonth()];
  const year = currentDate.getFullYear();

  return `${day}-${month}-${year}`;
};

export const openFile = async (downloadedData, selectedTab, format) => {
  const href = window.URL.createObjectURL(downloadedData.data);
  const link = document.createElement("a");
  link.href = href;
  link.setAttribute("download", `${selectedTab} report ${getCurrentFormattedDate()}.${format}`);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};

export const parseUTMTags = (utms) => {
  if (!utms?.length) return [];
  const entry = utms[0];
  if (!Object.keys(entry?.value || {}).length) return [];
  const utmTags = Object.entries(entry?.value || {}).map(([key, value]) => ({
    name: value,
    filterKey: key,
    columnFilterKey: `${key}Param`,
  }));
  return utmTags;
};

export const getColumnsFromFilters = ({ filterId, views, dimensions, metrics }) => {
  if (!filterId || !views?.length || !dimensions?.length || !metrics?.length) return [];
  const currentView = views.find((item) => item.filterId === filterId);
  if (!!currentView) {
    const columnsToBeSelected = currentView.reportConfigs.fields;
    const order = currentView.reportConfigs.order;
    const selectedDimensions = dimensions
      .filter((item) => !!item.options.find((opt) => columnsToBeSelected.includes(opt.key)))
      .map((item) => ({
        ...item,
        options: item.options.filter((opt) => columnsToBeSelected.includes(opt.key)),
      }));
    const selectedMetrics = metrics
      .filter((item) => !!item.options.find((opt) => columnsToBeSelected.includes(opt.key)))
      .map((item) => ({
        ...item,
        options: item.options.filter((opt) => columnsToBeSelected.includes(opt.key)),
      }));
    return {
      dimensions: selectedDimensions,
      metrics: selectedMetrics,
      order: COLUMN_ORDER.map((item, index) => ({
        ...item,
        options: index === 0 ? order?.dimensions : order?.metrics,
      })),
    };
  }
  return [];
};

export const parseColumnOrder = ({ dimensions = [], metrics = [], order }) => {
  const flatDimensionOpts = dimensions.flatMap((g) => g.options || []);
  const flatMetricOpts = metrics.flatMap((g) => g.options || []);
  const allowedKeys = new Set([...flatDimensionOpts, ...flatMetricOpts].map((o) => o.key));

  const filterSection = (opts) => (opts || []).filter((opt) => allowedKeys.has(opt.key));

  if (!!order?.length) {
    const filteredOrder = [
      {
        ...order[0],
        options: filterSection(order[0]?.options),
      },
      {
        ...order[1],
        options: filterSection(order[1]?.options),
      },
    ];

    const totalRemaining = filteredOrder[0].options.length + filteredOrder[1].options.length;
    const totalExpected = flatDimensionOpts.length + flatMetricOpts.length;

    if (totalRemaining === 0 && totalExpected > 0) {
      return parseColumnOrder({ dimensions, metrics, order: null });
    }

    if (filteredOrder[0].options.length <= MAX_FREEZE_LENGTH) return filteredOrder;
    return [
      {
        ...filteredOrder[0],
        options: filteredOrder[0].options.slice(0, MAX_FREEZE_LENGTH),
      },
      {
        ...filteredOrder[1],
        options: [
          ...filteredOrder[0].options.slice(MAX_FREEZE_LENGTH),
          ...filteredOrder[1].options,
        ],
      },
    ];
  }

  const newOrder = COLUMN_ORDER.map((item, index) => ({
    ...item,
    options: (index === 0 ? dimensions : metrics).flatMap((item) => item.options || []),
  }));
  if (newOrder[0].options.length <= MAX_FREEZE_LENGTH) return newOrder;
  return [
    {
      ...newOrder[0],
      options: newOrder[0].options.slice(0, MAX_FREEZE_LENGTH),
    },
    {
      ...newOrder[1],
      options: [...newOrder[0].options.slice(MAX_FREEZE_LENGTH), ...newOrder[1].options],
    },
  ];
};

export const constructTabsInReportsDropdown = (tabs) => {
  if (!tabs?.length) return [];
  const formattedTabs = tabs.map((tab) => ({
    display: tab.title,
    id: tab.title,
    redirect: tab.redirect,
    route: tab.route,
    group: tab.group,
    disabled: tab.disabled || false,
    disabledText: tab.disabledText || "",
  }));
  const tabsInReportsDropdown = REPORTS_GROUPS.map((group) => ({
    title: group + " reports",
    options: formattedTabs.filter(
      (tab) => tab.group?.toLocaleLowerCase() === group?.toLocaleLowerCase()
    ),
  }));
  // remove the groups which doesn't have any tabs in it
  const filteredTabsInReportsDropdown = tabsInReportsDropdown.filter(
    (group) => group.options.length > 0
  );
  return filteredTabsInReportsDropdown;
};

export const searchBoxContainerStyle = {
  borderRadius: "4px 4px 0 0",
  border: "none",
  borderBottom: "1px solid #E0E0E0",
};

export const multiLevelDropdownContainerStyle = {
  position: "absolute",
  top: "44px",
  left: "0",
  zIndex: 1000,
  width: "336px",
  border: "1px solid #E2E8F0",
  borderRadius: "4px",
  boxShadow: "0px 1px 2px 0px rgba(0, 0, 0, 0.06), 0px 1px 3px 0px rgba(0, 0, 0, 0.10)",
  padding: "4px",
};

export const sectionsContainerStyle = {
  padding: "12px 0px",
};

const getColumnNamesList = (columns) => {
  const dimensions = [...columns.dimensions].flatMap((item) => item.options.map((opt) => opt.name));
  const metrics = [...columns.metrics].map((item) => item.name);
  const combined = [...dimensions, ...metrics];
  return combined;
};

export const getColumnNamesFromReport = (columns, selectedTab) => {
  const config = REPORTS_CONFIG_MAP[selectedTab];
  const columnNamesList = getColumnNamesList(columns, [
    ...config.ADDITIONAL_FIELDS_IN_API,
    ...config.ADDITIONAL_FIELDS_IN_DOWNLOAD,
  ]);
  return columnNamesList;
};
