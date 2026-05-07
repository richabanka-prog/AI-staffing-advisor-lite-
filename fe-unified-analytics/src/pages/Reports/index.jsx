import React, { useState, useMemo, useRef, useEffect } from "react";
import {
  useSearchParams,
  Route,
  Routes,
  Outlet,
  Navigate,
  useLocation,
  useNavigate,
  createSearchParams,
} from "react-router-dom";
import {
  parse,
  startOfWeek,
  startOfMonth,
  endOfMonth,
  endOfWeek,
  isSameDay,
  isAfter,
  subMonths,
} from "date-fns";
import { useShallow } from "zustand/react/shallow";

import {
  ReportsContainer,
  FilterContainer,
  LeftFilters,
  RightFilters,
  Content,
  WidgetContainer,
  TabContainer,
  DownloadContainer,
  TabDropdownContainer,
  TabDropdownButton,
  TabDropdownButtonText,
  FiltersContainer,
  ButtonsDropdownContainer,
  SelectMoreButtonContainer,
  SelectMoreButtonText,
  SelectMoreContainer,
  TableHeaderContainer,
  ReportContentWrapper,
  PaginationTextContainer,
  ButtonsContainer,
} from "./styles";

import CampaignPerformanceReport from "./CampaignPerformance";
import Tab from "../../components/common/Tab";
import Datepicker from "../../components/common/Datepicker";
import Modal from "../../components/common/Modal";
import Icon from "../../components/common/Icon";
import ColumnSelection from "../../components/ColumnSelection";
import AdvancedFilters from "../../components/AdvancedFilters";
import SearchBox from "../../components/common/SearchBox";
import JobPerformanceReport from "./JobPerformance";
import JobSponsorshipReport from "./JobSponsorship";
import Expansions from "./Expansions";
import EventReport from "./Event";
import TotalStatsReport from "./TotalStats";
import Button from "../../components/common/Button";
import ReportDownloadForm from "../../components/common/ReportDownloadForm";
import SaveOrSchedule from "../../components/common/SaveSchedule";
import CareerSiteReport from "./CareerSite";
import Nav from "./Nav";
import MultiLevelDropdown from "../../components/common/MultiLevelDropdown";
import DisabledReportState from "./DisabledReportState";
import CRMReport from "./CRM";
import SocialAnalyticsReport from "./SocialAnalytics";

import {
  CAMPAIGN_REPORT_TITLE,
  JOB_SPONSORSHIP_REPORT_TITLE,
  EVENT_REPORT_TITLE,
  REPORTS_TABS,
  REPORTS_CONFIG_MAP,
  CAREER_SITE_REPORT_TITLE,
  TABS_IN_DISPLAY_MAX_LIMIT,
  TABS_IN_DISPLAY_MIN_LIMIT,
  TOTAL_STATS_REPORT_TITLE,
  SOCIAL_ANALYTICS_REPORT_TITLE,
  REPORTS_TABS_SELECTED_LS_KEY,
  CRM_REPORT_TITLE,
} from "../../constants/ReportsConstants";

import {
  GLOBAL_FILTER_KEYS,
  DATE_OPTIONS,
  DEVICE_SIZES_PX,
  EXCHANGE_VISIBILITY,
  MIXPANEL_ATTRIBUTES_KEY,
  COMMON_GLOBAL_FILTERS,
  PROGRAMMATIC_IDENTIFIERS,
  MANAGED_SERVICE_ACCOUNT_ID,
} from "../../constants/AppConstants";
import { parseFilterExpressions, toFilterExpression } from "../../utils/helpers";
import { formatDate, parseDateToCurrentTimezone } from "../../utils/dateHelpers";
import { hasFiltersChangedInSavedFilter } from "../helpers";

import {
  JOB_PERFORMANCE_REPORT_ROUTE_IDENTIFIER,
  CAMPAIGN_PERFORMANCE_REPORT_ROUTE_IDENTIFIER,
  JOB_SPONSORSHIP_REPORT_ROUTE_IDENTIFIER,
  EXPANSIONS_REPORT_ROUTE_IDENTIFIER,
  EVENT_REPORT_ROUTE_IDENTIFIER,
  TOTAL_STATS_REPORT_ROUTE_IDENTIFIER,
  CAMPAIGN_PERFORMANCE_REPORT_ROUTE,
  CAREER_SITE_REPORT_ROUTE_IDENTIFIER,
  CRM_REPORT_ROUTE_IDENTIFIER,
  SOCIAL_ANALYTICS_REPORT_ROUTE_IDENTIFIER,
} from "../../constants/AppRoutes";
import { downloadReport } from "../../apiHandlers/reports";
import {
  parseMetrics,
  parseColumnSelected,
  getBaseAdvancedFilterOptions,
  openFile,
  getDimensionFilters,
  parseUTMTags,
  getColumnsFromFilters,
  parseColumnOrder,
  constructTabsInReportsDropdown,
  searchBoxContainerStyle,
  multiLevelDropdownContainerStyle,
  sectionsContainerStyle,
  getColumnNamesFromReport,
  getSocialAnalyticsAdvancedFilterOptions,
  SCHEDULE_DOWNLOAD_OPTIONS,
  EVENT_SUGGESTION_TYPES,
  getReportAllowedFilters,
  getSocialAnalyticsDimensions,
} from "./helpers";
import { useFetchCIFFields, useFetchUtmTags, useFetchConversionMetrics } from "../../api/reports";
import {
  buildPayloadForDownload,
  buildConversionMetricsPayload,
  REPORTS_API_CONFIG_MAP,
} from "./apiHelpers";

import Mixpanel from "../../services/MixPanel";
import { getAdvancedFiltersFromFilters } from "../../pages/Programmatic/helpers";
import { useGlobalDataStore, useGlobalFiltersStore } from "../../stores/global";
import useInterval from "../../utils/useInterval";
import { useFetchCampaigns, useFetchSuggestions } from "../../api/socialAnalytics";
import { getItemFromLocalStorage, setItemInLocalStorage } from "../../helpers/localStorageHelpers";
import { searchHierarchyData } from "../../utils/searchHelpers";
import { PERMISSIONS } from "../../constants/Permissions";
import AdvancedFiltersNew from "../../components/AdvancedFiltersNew";

const Reports = ({ onAdvancedFilterChange = () => {} }) => {
  let [searchParams, setSearchParams] = useSearchParams();
  let location = useLocation();
  const navigate = useNavigate();

  const { reports, permissions, hierarchy, views } = useGlobalDataStore(
    useShallow((state) => ({
      reports: state.reports,
      hierarchy: state.hierarchy,
      views: state.views,
      permissions: state.permissions,
    }))
  );

  const { globalFilters, viewMode, setViewMode, dateFormat } = useGlobalFiltersStore(
    useShallow((state) => ({
      globalFilters: state.globalFilters,
      viewMode: state.viewMode,
      setViewMode: state.setViewMode,
      dateFormat: state.dateFormat,
    }))
  );

  const [selectedTab, setSelectedTab] = useState("");
  const [advancedFilters, setAdvancedFilters] = useState([]);
  const [selectedDate, setSelectedDate] = useState(null);
  const [isColumnSelectionOpen, toggleColumnSelection] = useState(false);
  const [columnSelections, setColumnSelections] = useState(null);
  const [isLoading, toggleLoading] = useState(false);
  const [isDownloadingReport, setIsDownloadingReport] = useState(false);
  const [isTabDropdownOpen, setIsTabDropdownOpen] = useState(false);
  const [isScheduleDownloadOptionsOpen, toggleScheduleDownloadOptions] = useState(false);
  const [scheduleDownloadOption, setScheduleDownloadOption] = useState(
    SCHEDULE_DOWNLOAD_OPTIONS[0]
  );
  const [isInitialColumnsSet, toggleInitialColumnsSet] = useState(false);
  const [isReportDownloadFormOpen, toggleReportDownloadForm] = useState(false);
  const [isDownloadInQueue, toggleDownloadInQueue] = useState(false);
  const [downloadFormat, setDownloadFormat] = useState("");
  const [isSelectMoreOpen, toggleSelectMore] = useState(false);
  const [tabsInDisplay, setTabsInDisplay] = useState([]);
  const [suggestions, setSuggestions] = useState([]);
  const [locationState, setLocationState] = useState(null);
  const [tableSearchText, setTableSearchText] = useState("");
  const [reportTotalRecords, setReportTotalRecords] = useState(null);
  /** Social Analytics only: in-modal draft `{ dimensions, metrics, order }`; API/table use `columnSelections` until Apply. */
  const [intermediateColumns, setIntermediateColumns] = useState(null);

  const prevFilters = useRef(null);

  const isProgrammaticReport =
    !!selectedTab &&
    ![CAREER_SITE_REPORT_TITLE, CRM_REPORT_TITLE, SOCIAL_ANALYTICS_REPORT_TITLE].includes(
      selectedTab
    );

  const showPublisherFilter = useMemo(() => {
    return !!permissions?.includes(PERMISSIONS.PUBLISHER_READ);
  }, [permissions]);

  const { data: { data: utms } = {}, status: utmsStatus } = useFetchUtmTags({
    clientId: globalFilters?.[GLOBAL_FILTER_KEYS.CLIENT_ID],
    params: { configKeys: "utmTagsMappingForUA" },
    enabled: !!globalFilters?.[GLOBAL_FILTER_KEYS.CLIENT_ID] && isProgrammaticReport,
  });

  const { data: { data: { fields: cifFields } = {} } = {}, status: cifFieldsStatus } =
    useFetchCIFFields({
      clientId: globalFilters?.[GLOBAL_FILTER_KEYS.CLIENT_ID],
      enabled: !!globalFilters?.[GLOBAL_FILTER_KEYS.CLIENT_ID] && isProgrammaticReport,
    });

  const { data: { data: campaigns = [] } = {}, status: campaignsStatus } = useFetchCampaigns(
    globalFilters?.[GLOBAL_FILTER_KEYS.CLIENT_ID],
    selectedTab === SOCIAL_ANALYTICS_REPORT_TITLE
  );

  const { data: { data: segmentSuggestions = {} } = {} } = useFetchSuggestions({
    accountId: globalFilters?.[GLOBAL_FILTER_KEYS.ACCOUNT_ID],
    subaccountId: globalFilters?.[GLOBAL_FILTER_KEYS.SUB_ACCOUNT_ID],
    clientId: globalFilters?.[GLOBAL_FILTER_KEYS.CLIENT_ID],
    enabled: selectedTab === SOCIAL_ANALYTICS_REPORT_TITLE,
  });

  const onDateChange = (date, option) => {
    let toEndDate = date;
    const weekStartsOn = 1;
    if (option.key === "this week" || option.key === "this month") {
      const start =
        option.key === "this week"
          ? startOfWeek(new Date(), { weekStartsOn })
          : startOfMonth(new Date());
      const end =
        option.key === "this week"
          ? endOfWeek(new Date(), { weekStartsOn })
          : endOfMonth(new Date());
      toEndDate = `${formatDate(start, "start")} to ${formatDate(end, "end")}`;
    }
    if (option.key === "custom") {
      const dateOption = DATE_OPTIONS.find((item) => item.key === "this month");
      if (date === dateOption.getDateFilterString()) {
        toEndDate = dateOption.getDateFilterStringTillEnd();
      }
    }
    setSearchParams({
      ...Object.fromEntries([...searchParams]),
      [GLOBAL_FILTER_KEYS.DATE]: date,
      [GLOBAL_FILTER_KEYS.DATE_PROJECTED_SPEND]: toEndDate,
    });
    Mixpanel.trackEvent("Date filter selected", {
      [MIXPANEL_ATTRIBUTES_KEY.SCREEN_NAME]: "Reports",
      [MIXPANEL_ATTRIBUTES_KEY.DATE_SELECTED]: date,
    });
  };

  const handleColumnSelection = (columns) => {
    if (selectedTab === CAREER_SITE_REPORT_TITLE) {
      let selectedDimensions = columns.dimensions;
      let selectedOrder = columns.order;

      const hasDSP = selectedDimensions
        .flatMap((item) => item.options)
        .some((item) => item.name === "DSP");

      if (hasDSP) {
        selectedDimensions = selectedDimensions.map((item) => ({
          ...item,
          options: item.options.filter(
            (opt) => opt.name !== "Page name" && opt.name !== "Page URL"
          ),
        }));
        selectedOrder = selectedOrder.map((group) => ({
          ...group,
          options: group.options.filter(
            (opt) => opt.name !== "Page name" && opt.name !== "Page URL"
          ),
        }));
      }

      setColumnSelections({
        ...columns,
        dimensions: selectedDimensions,
        metrics: columns.metrics,
        order: parseColumnOrder({
          dimensions: selectedDimensions,
          metrics: columns.metrics,
          order: selectedOrder,
        }),
      });
    } else {
      setColumnSelections(columns);
    }
    if (selectedTab === SOCIAL_ANALYTICS_REPORT_TITLE) {
      setIntermediateColumns(null);
    }
    toggleColumnSelection(false);
    if (globalFilters?.[GLOBAL_FILTER_KEYS.FILTER_ID]) {
      setViewMode("update");
    }

    Mixpanel.trackEvent("Selecting columns", {
      [MIXPANEL_ATTRIBUTES_KEY.SCREEN_NAME]: "Reports",
      [MIXPANEL_ATTRIBUTES_KEY.COLUMNS_SELECTED]: columns,
    });
  };

  const handleFilterSelection = (filters) => {
    setAdvancedFilters(filters);
    setViewMode("update");
    Mixpanel.trackEvent("Advance filter change", {
      "Screen name": "Reports",
      "Filters Selected": filters,
    });
  };

  useEffect(() => {
    if (!!globalFilters?.[GLOBAL_FILTER_KEYS.ACCOUNT_ID] && !!hierarchy) {
      const selectionText = searchHierarchyData(hierarchy, globalFilters, PROGRAMMATIC_IDENTIFIERS);
      Mixpanel.trackEvent("Reports Screen Opened", {
        [MIXPANEL_ATTRIBUTES_KEY.ACCOUNT_NAME]:
          selectionText?.name?.[GLOBAL_FILTER_KEYS.ACCOUNT_ID],
        [MIXPANEL_ATTRIBUTES_KEY.SUB_ACCOUNT_NAME]:
          selectionText?.name?.[GLOBAL_FILTER_KEYS.SUB_ACCOUNT_ID] || "",
        [MIXPANEL_ATTRIBUTES_KEY.CLIENT_NAME]:
          selectionText?.name?.[GLOBAL_FILTER_KEYS.CLIENT_ID] || "",
      });
    }
  }, [globalFilters, hierarchy]);

  const UTMTags = useMemo(() => {
    if (!utms?.data?.length) return [];
    return parseUTMTags(utms.data);
  }, [utms]);

  const advancedFilterOptions = useMemo(() => {
    if (!selectedTab) return [];

    if (selectedTab === SOCIAL_ANALYTICS_REPORT_TITLE) {
      const options = getSocialAnalyticsAdvancedFilterOptions(campaigns);
      return options;
    }

    const cifs = Object.entries(cifFields || {});
    let jobFilters = [
      ...getBaseAdvancedFilterOptions(showPublisherFilter, selectedTab).map((item) => ({
        ...item,
        key: item.name,
        filter: item.field,
        parseKey: item.name,
      })),
    ];
    const config = REPORTS_CONFIG_MAP[selectedTab];
    if (!config.ADDITIONAL_ADVANCED_FILTERS) {
      return jobFilters;
    }
    if (config.UTM_TAGS_LOCATION && UTMTags?.length) {
      jobFilters = [
        ...jobFilters,
        ...UTMTags.map((item) => ({
          key: item.filterKey,
          name: item.name,
          enabled: true,
          field: item.filterKey,
          filter: item.filterKey,
          parseKey: item.name,
          suggestionsEnabled: false,
        })),
      ];
    }
    const hasClientId = !!globalFilters?.[GLOBAL_FILTER_KEYS.CLIENT_ID];
    if (config.DIMENSIONS && hasClientId) {
      jobFilters = [
        ...jobFilters,
        ...getDimensionFilters(
          config.DIMENSIONS,
          selectedTab === EVENT_REPORT_TITLE ? 0 : 3,
          showPublisherFilter
        )
          .filter(
            (item) =>
              item.field !== "ip_report.expanded_job_ref_number" &&
              !["Subaccount ID", "Subaccount name"].includes(item.name)
          )
          .map((item) => ({
            ...item,
            key: item.name,
            filter: item.field,
            parseKey: item.name,
            suggestionsEnabled:
              selectedTab === EVENT_REPORT_TITLE
                ? EVENT_SUGGESTION_TYPES.includes(item.name)
                : true,
          })),
      ];
    }
    if (!!cifs?.length) {
      const cifs = Object.entries(cifFields).map(([key, value]) => ({
        name: key,
        key: `${config.PREFIX}_${value.split("cif")[1]}`,
        columnFilterKey: `${config.PREFIX}Param${value.split("cif")[1]}`,
        enabled: true,
        field: `${config.PREFIX}${value.split("cif")[1]}`,
        filter: `${config.PREFIX}${value.split("cif")[1]}`,
        parseKey: key,
        suggestionsEnabled: true,
      }));
      jobFilters = [...jobFilters, ...cifs];
      jobFilters = jobFilters.filter(
        (jobFilter) => jobFilter.field !== "ip_report.event_timestamp_time"
      );
    }

    return jobFilters;
  }, [showPublisherFilter, cifFields, selectedTab, UTMTags, campaigns]);

  const tabs = useMemo(() => {
    if (!reports?.length) return [];
    return REPORTS_TABS.filter((item) => {
      if (!reports?.find((report) => report?.startsWith(item?.identifier))) {
        return false;
      }
      if (item.title === TOTAL_STATS_REPORT_TITLE && showPublisherFilter === true) {
        return false;
      }
      return true;
    }).map((item) => ({
      ...item,
      id: reports.find((report) => report?.startsWith(item?.identifier)),
    }));
  }, [showPublisherFilter, reports]);

  const combinedFilters = useMemo(() => {
    let useOldNewTable = "OLD";
    const date = globalFilters[GLOBAL_FILTER_KEYS.DATE];
    const startDate = parseDateToCurrentTimezone(date?.split(" ")?.[0] || "");
    if (!!startDate) {
      const threeMonthsAgo = startOfMonth(subMonths(new Date(), 3));
      if (isSameDay(startDate, threeMonthsAgo) || isAfter(startDate, threeMonthsAgo)) {
        useOldNewTable = "NEW";
      }
    }
    const { [GLOBAL_FILTER_KEYS.FILTER_ID]: filterId, ...filters } = globalFilters;

    let combined = {
      ...filters,
      useOldNewTable,
    };

    if (!advancedFilters.length) return combined;

    const advancedFilersMap = advancedFilters
      .map((item) => ({
        ...item,
        ...advancedFilterOptions.find((i) => i.name === item.key),
      }))
      .reduce(
        (acc, item) => ({
          ...acc,
          ...parseFilterExpressions(item, advancedFilterOptions),
        }),
        {}
      );
    return { ...combined, ...advancedFilersMap };
  }, [globalFilters, advancedFilters, advancedFilterOptions]);

  const isConversionMetricsEnabled = useMemo(() => {
    if (!selectedTab || !tabs?.length) return false;
    const tab = tabs.find((item) => item.title === selectedTab);
    if (!tab) return false;
    const isProgrammaticTab = tab.productKey === PROGRAMMATIC_IDENTIFIERS.productKey;
    return isProgrammaticTab;
  }, [selectedTab, tabs]);

  const {
    data: { data: { data: conversionMetricKeys = [] } = {} } = {},
    isLoading: isConversionMetricsLoading,
    status: conversionMetricsStatus,
  } = useFetchConversionMetrics(
    buildConversionMetricsPayload({ filters: combinedFilters, enabled: isConversionMetricsEnabled })
  );

  const conversionMetrics = useMemo(() => {
    if (!selectedTab) return [];
    const keys = parseMetrics({ metrics: conversionMetricKeys, type: selectedTab });

    return keys
      .filter((item) => item.title !== "Goals")
      .map((item) =>
        item.title === "Spend"
          ? { ...item, options: item.options.filter((opt) => opt.name !== "Media spend") }
          : item
      );
  }, [selectedTab, conversionMetricKeys]);

  const dimensions = useMemo(() => {
    if (!selectedTab) return null;

    if (selectedTab === SOCIAL_ANALYTICS_REPORT_TITLE) {
      return getSocialAnalyticsDimensions({
        campaigns,
        draftDimensions: intermediateColumns?.dimensions,
        appliedDimensions: columnSelections?.dimensions,
      });
    }

    const config = REPORTS_CONFIG_MAP[selectedTab];
    let dimensions = config.DIMENSIONS;
    if (!!config.PREFIX) {
      if (!!Object.entries(cifFields || {})?.length) {
        const cifs = Object.entries(cifFields).map(([key, value]) => ({
          name: key,
          key: `${config.PREFIX}${value.split("cif")[1]}`,
          columnFilterKey: `${config.PREFIX}Param${value.split("cif")[1]}`,
        }));
        const jobAdditonalFields = {
          title: "Job additional nodes",
          options: cifs,
        };
        dimensions = [
          ...dimensions.slice(0, config.JOB_NODES_LOCATION),
          jobAdditonalFields,
          ...dimensions.slice(config.JOB_NODES_LOCATION),
        ];
      }
    }
    if (config.UTM_TAGS_LOCATION && UTMTags?.length) {
      const utmTags = UTMTags.map((item) => ({
        name: item.name,
        key: item.filterKey,
        columnFilterKey: item.columnFilterKey,
      }));
      const utms = {
        title: "UTM tags",
        options: utmTags,
      };
      dimensions = [
        ...dimensions.slice(0, config.UTM_TAGS_LOCATION),
        utms,
        ...dimensions.slice(config.UTM_TAGS_LOCATION),
      ];
    }
    if (showPublisherFilter) {
      return dimensions;
    }
    return dimensions.filter(
      (dimensionOption) => dimensionOption.title.toLowerCase() !== "publisher"
    );
  }, [
    selectedTab,
    showPublisherFilter,
    cifFields,
    UTMTags,
    JSON.stringify(campaigns),
    JSON.stringify(intermediateColumns),
    JSON.stringify(columnSelections?.dimensions),
  ]);

  const columnsSelected = useMemo(() => {
    if (isConversionMetricsEnabled && conversionMetricsStatus !== "success") return null;
    if (!dimensions?.length || !columnSelections) return null;

    if (selectedTab === SOCIAL_ANALYTICS_REPORT_TITLE) {
      const selectedDimensions = parseColumnSelected(dimensions, columnSelections, "dimensions");
      const selectedMetrics = parseColumnSelected(conversionMetrics, columnSelections, "metrics");
      return {
        dimensions: selectedDimensions,
        metrics: selectedMetrics,
        order: parseColumnOrder({
          dimensions: selectedDimensions,
          metrics: selectedMetrics,
          order: columnSelections?.order,
        }),
      };
    }

    const selectedDimensions = parseColumnSelected(dimensions, columnSelections, "dimensions");
    const selectedMetrics = parseColumnSelected(conversionMetrics, columnSelections, "metrics");
    const order = parseColumnOrder({
      dimensions: selectedDimensions,
      metrics: selectedMetrics,
      order: columnSelections?.order,
    });

    return {
      dimensions: selectedDimensions,
      metrics: selectedMetrics,
      order,
    };
  }, [
    columnSelections,
    dimensions,
    conversionMetrics,
    conversionMetricsStatus,
    isConversionMetricsEnabled,
    showPublisherFilter,
    selectedTab,
  ]);

  const columnModalSelections = useMemo(() => {
    if (selectedTab === SOCIAL_ANALYTICS_REPORT_TITLE && intermediateColumns) {
      return intermediateColumns;
    }
    return columnsSelected;
  }, [selectedTab, intermediateColumns, columnsSelected]);

  const handleFilterSearchTextChange = ({ filter, searchText }) => {
    if (
      !filter?.key ||
      !segmentSuggestions?.[filter?.key] ||
      !selectedTab === SOCIAL_ANALYTICS_REPORT_TITLE
    ) {
      setSuggestions([]);
    }
    setSuggestions(
      segmentSuggestions[filter.key]?.filter((item) =>
        item.toLowerCase().includes(searchText.toLowerCase())
      )
    );
  };

  const handleTabChange = (tab) => {
    setSelectedTab(tab.title);
    toggleInitialColumnsSet(false);
    setAdvancedFilters([]);
    setColumnSelections(null);
    setTableSearchText("");
    setIntermediateColumns(null);
    const params = Object.fromEntries([...searchParams]);
    if (!!params[GLOBAL_FILTER_KEYS.FILTER_ID]) {
      delete params[GLOBAL_FILTER_KEYS.FILTER_ID];
    }

    const reportAllowedFilters = getReportAllowedFilters(tab.productKey);
    if (reportAllowedFilters?.length) {
      const commonFilters = new Set([...COMMON_GLOBAL_FILTERS, ...reportAllowedFilters]);
      Object.keys(params).forEach((paramKey) => {
        if (!commonFilters.has(paramKey)) {
          delete params[paramKey];
        }
      });
    }
    const urlSearchParams = "?" + new URLSearchParams(params).toString();
    navigate({
      pathname: tab.redirect,
      search: urlSearchParams,
    });
  };

  const handleColumnSelectionChange = (draft) => {
    if (selectedTab === SOCIAL_ANALYTICS_REPORT_TITLE) {
      setIntermediateColumns(draft);
    }
  };

  const handleReportDownload = async (format, isDownloadInQueue = false) => {
    try {
      if (!selectedTab) {
        return;
      }
      setIsDownloadingReport(true);
      if (
        (!["success", "idle"].includes(conversionMetricsStatus) && !!isConversionMetricsEnabled) ||
        !columnsSelected
      ) {
        toggleDownloadInQueue(true);
        setDownloadFormat(format);
        setIsDownloadingReport(false);
        toggleReportDownloadForm(false);
        return;
      }
      const params = { format };
      const config = REPORTS_API_CONFIG_MAP[selectedTab];
      const reportId = reports?.find((report) => report.startsWith(config.REPORT_API_IDENTIFIER));
      const payload = buildPayloadForDownload({
        filters: combinedFilters,
        columns: columnsSelected,
        advancedFilterOptions,
        type: selectedTab,
        reportId,
        dateFormat,
      });
      const response = await downloadReport({ payload, apiIdentifier: reportId, params });
      openFile(response, selectedTab, format);
      setIsDownloadingReport(false);
      toggleDownloadInQueue(false);
      toggleReportDownloadForm(false);
      Mixpanel.trackEvent("Detailed Report Downloaded", {
        "Report Type": selectedTab,
        Filters: advancedFilters,
        Columns: getColumnNamesFromReport(columnsSelected, selectedTab),
      });
    } catch (error) {
      setIsDownloadingReport(false);
      toggleDownloadInQueue(false);
      toggleReportDownloadForm(false);
    }
  };

  useEffect(() => {
    if (!selectedTab) return;

    const {
      [GLOBAL_FILTER_KEYS.ACCOUNT_ID]: accountId,
      [GLOBAL_FILTER_KEYS.SUB_ACCOUNT_ID]: subAccountId,
      [GLOBAL_FILTER_KEYS.CLIENT_ID]: clientId,
      [GLOBAL_FILTER_KEYS.CAMPAIGN_ID]: campaignId,
      [GLOBAL_FILTER_KEYS.JOB_GROUP_ID]: jobGroupId,
      [GLOBAL_FILTER_KEYS.DATE]: date,
    } = globalFilters || {};

    const prev = prevFilters.current;
    const shouldClear =
      accountId !== prev?.[GLOBAL_FILTER_KEYS.ACCOUNT_ID] ||
      subAccountId !== prev?.[GLOBAL_FILTER_KEYS.SUB_ACCOUNT_ID] ||
      clientId !== prev?.[GLOBAL_FILTER_KEYS.CLIENT_ID] ||
      campaignId !== prev?.[GLOBAL_FILTER_KEYS.CAMPAIGN_ID] ||
      jobGroupId !== prev?.[GLOBAL_FILTER_KEYS.JOB_GROUP_ID];
    if (shouldClear) {
      setAdvancedFilters([]);
    }
    if (date) {
      const [d1, d2] = date.split(" to ");
      const start = parse(d1?.split(" ")[0], "yyyy-MM-dd", new Date());
      const end = parse(d2?.split(" ")[0], "yyyy-MM-dd", new Date());
      setSelectedDate([start, end]);
    } else {
      setSelectedDate(null);
    }
  }, [globalFilters, selectedTab]);

  useEffect(() => {
    const tab = REPORTS_TABS.find((item) => item.route === location.pathname);
    const toSet = tab?.title || CAMPAIGN_REPORT_TITLE;
    setSelectedTab(toSet);
    setLocationState(null);
    setColumnSelections(null);
    setIntermediateColumns(null);
  }, [location.pathname]);

  useEffect(() => {
    if (!selectedTab) return;
    const hasSelectedTabBeenUpdated = (() => {
      const tab = REPORTS_TABS.find((item) => item.title === selectedTab);
      if (!window.location.href.includes(tab.redirect)) return false;
      return true;
    })();
    if (!hasSelectedTabBeenUpdated) {
      return;
    }
    const prev = prevFilters.current;
    if (
      !!prev?.selectedTab &&
      selectedTab !== prev?.selectedTab &&
      !globalFilters[GLOBAL_FILTER_KEYS.FILTER_ID]
    ) {
      setAdvancedFilters([]);
    }
    const hasGlobalFiltersChanged = hasFiltersChangedInSavedFilter(
      globalFilters[GLOBAL_FILTER_KEYS.FILTER_ID],
      views,
      globalFilters
    );
    if (hasGlobalFiltersChanged) {
      setAdvancedFilters([]);
    } else if (!!views?.length) {
      const filterId = globalFilters[GLOBAL_FILTER_KEYS.FILTER_ID];
      if (!!filterId && !!views?.length) {
        const advFiltersInView = getAdvancedFiltersFromFilters(
          filterId,
          views,
          advancedFilterOptions
        );
        if (!!advFiltersInView?.length) {
          const parsed = advFiltersInView
            .map((item) => toFilterExpression(item, advancedFilterOptions))
            .filter(Boolean);
          setAdvancedFilters(parsed);
        }
      }
    }
    if (hasSelectedTabBeenUpdated) {
      prevFilters.current = { ...globalFilters, selectedTab };
    }
  }, [
    selectedTab,
    JSON.stringify(views),
    JSON.stringify(globalFilters),
    JSON.stringify(advancedFilters),
    JSON.stringify(advancedFilterOptions),
  ]);

  useEffect(() => {
    if (!selectedTab || !!isInitialColumnsSet || !hierarchy) return;
    const hasSelectedTabBeenUpdated = (() => {
      const tab = REPORTS_TABS.find((item) => item.title === selectedTab);
      if (!location?.pathname?.includes(tab.redirect)) return false;
      return true;
    })();

    if (!hasSelectedTabBeenUpdated) {
      return;
    }

    if (
      isConversionMetricsEnabled &&
      conversionMetricsStatus !== "success" &&
      utmsStatus !== "success" &&
      cifFieldsStatus !== "success"
    )
      return;
    if (selectedTab === SOCIAL_ANALYTICS_REPORT_TITLE && campaignsStatus !== "success") return;

    const filterId = globalFilters[GLOBAL_FILTER_KEYS.FILTER_ID];
    if (!!filterId) {
      const columnsFromView = getColumnsFromFilters({
        filterId,
        views,
        dimensions,
        metrics: conversionMetrics,
      });
      if (columnsFromView?.dimensions?.length && columnsFromView?.metrics?.length) {
        setColumnSelections(columnsFromView);
        toggleInitialColumnsSet(true);
      }
    } else {
      setColumnSelections((cols) => {
        if (!cols) {
          const config = REPORTS_CONFIG_MAP[selectedTab];
          const defaultDimensions = config.DEFAULT_COLUMNS.dimensions.filter((item) =>
            item.title.toLocaleLowerCase().startsWith("publisher") ? showPublisherFilter : true
          );
          const defaultMetrics = config.DEFAULT_COLUMNS.metrics;
          const order = parseColumnOrder({
            dimensions: defaultDimensions,
            metrics: defaultMetrics,
          });
          return {
            dimensions: defaultDimensions,
            metrics: defaultMetrics,
            order,
          };
        }
        const updatedColumns = {
          dimensions: cols.dimensions.map((item) => ({
            ...item,
            options: item.options
              .filter((opt) => {
                if (selectedTab === SOCIAL_ANALYTICS_REPORT_TITLE && !campaigns?.length)
                  return true;
                if (!dimensions?.length) return true;
                return !!dimensions
                  .flatMap((item) => item.options)
                  .find((o) => o.name === opt.name);
              })
              .map((opt) => {
                const option = dimensions
                  .flatMap((item) => item.options)
                  .find((o) => o.name === opt.name);
                return { ...option };
              }),
          })),
          metrics: cols.metrics.map((item) => ({
            ...item,
            options: item.options
              .filter((opt) => {
                if (selectedTab === SOCIAL_ANALYTICS_REPORT_TITLE) return true;
                if (!conversionMetrics?.length) return true;
                return !!conversionMetrics
                  .flatMap((item) => item.options)
                  .find((o) => o.name === opt.name);
              })
              .map((opt) => {
                const option = conversionMetrics
                  .flatMap((item) => item.options)
                  .find((o) => o.name === opt.name);
                return { ...option };
              }),
          })),
          order: cols.order.map((item) => ({
            ...item,
            options: item.options
              .filter((opt) => {
                if (selectedTab === SOCIAL_ANALYTICS_REPORT_TITLE && !campaigns?.length)
                  return true;
                if (!conversionMetrics?.length || !dimensions?.length) return true;
                return !![...dimensions, ...conversionMetrics]
                  .flatMap((item) => item.options)
                  .find((o) => o.name === opt.name);
              })
              .map((opt) => {
                const allOptions = [...dimensions, ...conversionMetrics].flatMap(
                  (item) => item.options
                );
                const option = allOptions.find((o) => o.name === opt.name);
                return { ...(option || opt) };
              }),
          })),
        };
        toggleInitialColumnsSet(true);
        return updatedColumns;
      });
      toggleInitialColumnsSet(true);
    }
  }, [
    selectedTab,
    views,
    globalFilters,
    isInitialColumnsSet,
    dimensions,
    conversionMetricsStatus,
    conversionMetrics,
    location,
    campaignsStatus,
    isConversionMetricsEnabled,
    utmsStatus,
    cifFieldsStatus,
    hierarchy,
    showPublisherFilter,
  ]);

  useEffect(() => {
    const filterFromNavigation = location?.state;
    if (!filterFromNavigation?.key) return;

    const matchingOption = advancedFilterOptions.find(
      (item) => item.name === filterFromNavigation.key
    );
    if (!matchingOption) return;

    setAdvancedFilters((currentFilters) => {
      const isSameFilterAlreadyPresent = currentFilters.some(
        (existing) =>
          existing?.key === filterFromNavigation.key &&
          existing?.matcher === filterFromNavigation.matcher &&
          String(existing?.value ?? "") === String(filterFromNavigation?.value ?? "")
      );
      if (isSameFilterAlreadyPresent) return currentFilters;
      return [...currentFilters, filterFromNavigation];
    });
  }, [location.state, JSON.stringify(advancedFilterOptions), locationState]);

  useEffect(() => {
    Mixpanel.trackEvent("Reports Screen Opened", {});
  }, []);

  useEffect(() => {
    const hasMetricsLoaded = conversionMetricsStatus === "success";
    if (!hasMetricsLoaded) {
      toggleInitialColumnsSet(false);
    }
  }, [conversionMetricsStatus]);

  useEffect(() => {
    toggleInitialColumnsSet(false);
  }, [JSON.stringify(campaigns), JSON.stringify(conversionMetrics)]);

  useInterval(
    () => {
      if (
        (isConversionMetricsEnabled ? conversionMetricsStatus === "success" : true) &&
        isDownloadInQueue &&
        !!downloadFormat
      ) {
        toggleDownloadInQueue(false);
        handleReportDownload(downloadFormat);
      }
    },
    isDownloadInQueue ? 1000 : null
  );

  const isClientReportsDisabled = useMemo(() => {
    const {
      [GLOBAL_FILTER_KEYS.CLIENT_ID]: clientId = "",
      [GLOBAL_FILTER_KEYS.ACCOUNT_ID]: accountId = "",
    } = globalFilters || {};
    if (clientId) return false;
    if (selectedTab === CAMPAIGN_REPORT_TITLE) return false;
    const isManagedServiceAccount = accountId === MANAGED_SERVICE_ACCOUNT_ID;
    return (
      selectedTab === EVENT_REPORT_TITLE ||
      selectedTab === SOCIAL_ANALYTICS_REPORT_TITLE ||
      isManagedServiceAccount
    );
  }, [globalFilters, selectedTab]);

  const tabsDropdownOptions = useMemo(() => {
    const filteredTabs = tabs.filter((tab) => !tabsInDisplay.find((t) => t.title === tab.title));
    const tabsInDropdown = filteredTabs.map((t) => ({
      ...t,
      disabled: t?.disabledText && isClientReportsDisabled,
    }));
    return tabsInDropdown;
  }, [tabs, isClientReportsDisabled, tabsInDisplay]);

  const columnSelectionEnabled = selectedTab !== JOB_SPONSORSHIP_REPORT_TITLE;

  const handleTabRemoval = (tabToRemove) => {
    // remove the tab from the tabsInDisplay
    const updatedTabsInDisplay = tabsInDisplay.filter((tab) => tab.title !== tabToRemove.title);
    setTabsInDisplay(updatedTabsInDisplay);
    setItemInLocalStorage(
      REPORTS_TABS_SELECTED_LS_KEY,
      JSON.stringify(updatedTabsInDisplay.map((tab) => tab.title))
    );

    if (tabToRemove.title === selectedTab) {
      // set the selected tab to the first tab in the tabsInDisplay
      const firstTabInDisplay = updatedTabsInDisplay[0];
      setSelectedTab(firstTabInDisplay.title);
      toggleInitialColumnsSet(false);
      const params = Object.fromEntries([...searchParams]);
      if (!!params[GLOBAL_FILTER_KEYS.FILTER_ID]) {
        delete params[GLOBAL_FILTER_KEYS.FILTER_ID];
      }
      const urlSearchParams = "?" + new URLSearchParams(params).toString();
      navigate({
        pathname: firstTabInDisplay.redirect,
        search: urlSearchParams,
      });
    }
  };

  const handleReportAddition = (tab) => {
    // add the tab in the tabsInDisplay
    const tabToAdd = tabs.find((t) => t.title === tab.display);
    setTabsInDisplay((prev) => [
      ...prev,
      { ...tabToAdd, disabled: tabToAdd?.disabledText && isClientReportsDisabled },
    ]);
    setItemInLocalStorage(
      REPORTS_TABS_SELECTED_LS_KEY,
      JSON.stringify([...tabsInDisplay.map((tab) => tab.title), tabToAdd.title])
    );
    setSelectedTab(tab.display);
    toggleInitialColumnsSet(false);
    setColumnSelections(null);
    setIntermediateColumns(null);
    toggleSelectMore(false);
    const params = Object.fromEntries([...searchParams]);
    if (!!params[GLOBAL_FILTER_KEYS.FILTER_ID]) {
      delete params[GLOBAL_FILTER_KEYS.FILTER_ID];
    }
    const urlSearchParams = "?" + new URLSearchParams(params).toString();
    navigate({
      pathname: tab.redirect,
      search: urlSearchParams,
    });
  };

  useEffect(() => {
    if (!tabs?.length) return;
    const savedTabs = JSON.parse(
      getItemFromLocalStorage(REPORTS_TABS_SELECTED_LS_KEY) || "[]"
    )?.map((tab) => tab.toLowerCase());

    if (!savedTabs?.length) {
      const defaultTabs = tabs.slice(0, TABS_IN_DISPLAY_MAX_LIMIT);
      setTabsInDisplay(defaultTabs);
      return;
    }

    const tabsToSet = tabs.filter((tab) => savedTabs.includes(tab.title.toLowerCase()));
    setTabsInDisplay(tabsToSet);
  }, [tabs]);

  useEffect(() => {
    setReportTotalRecords(null);
  }, [selectedTab]);

  return (
    <ReportsContainer>
      <TabContainer>
        <Tab
          options={tabsInDisplay}
          selected={selectedTab}
          onTabChange={handleTabChange}
          enableTabRemoval={tabsInDisplay.length > TABS_IN_DISPLAY_MIN_LIMIT}
          onTabRemoval={handleTabRemoval}
        />
        <SelectMoreContainer>
          {tabsDropdownOptions.length > 0 && (
            <SelectMoreButtonContainer onClick={() => toggleSelectMore(!isSelectMoreOpen)}>
              <Icon
                name="plus"
                height={16}
                width={16}
                style={{
                  filter:
                    "brightness(0) saturate(100%) invert(20%) sepia(58%) saturate(2555%) hue-rotate(215deg) brightness(90%) contrast(90%)",
                }}
              />
              <SelectMoreButtonText>Select more</SelectMoreButtonText>
            </SelectMoreButtonContainer>
          )}
          {isSelectMoreOpen && (
            <MultiLevelDropdown
              placeholder="Search report name"
              className="ReportsDropdown"
              selectedSection={selectedTab}
              selected={selectedTab}
              sections={constructTabsInReportsDropdown(tabsDropdownOptions)}
              onClose={() => {
                toggleSelectMore(false);
              }}
              onSelect={handleReportAddition}
              emptyPlaceholder="No results found"
              searchBoxContainerStyle={searchBoxContainerStyle}
              multiLevelDropdownContainerStyle={multiLevelDropdownContainerStyle}
              sectionsContainerStyle={sectionsContainerStyle}
              disableAll={tabsInDisplay.length === TABS_IN_DISPLAY_MAX_LIMIT}
              disableAllHeadingText={`You can open up to ${TABS_IN_DISPLAY_MAX_LIMIT} reports at a time. Please close one to open a new report.`}
              disableAllHoverText="Close a report to open another."
              searchBoxAutoFocus={true}
            />
          )}
        </SelectMoreContainer>
      </TabContainer>
      <TabDropdownContainer>
        <TabDropdownButton onClick={() => setIsTabDropdownOpen(true)}>
          <TabDropdownButtonText>{selectedTab}</TabDropdownButtonText>{" "}
          <Icon name="chevron-down" />{" "}
        </TabDropdownButton>
      </TabDropdownContainer>
      {isClientReportsDisabled && tabs?.find((item) => item.title === selectedTab)?.disabledText ? (
        <DisabledReportState
          selectedTab={selectedTab}
          disabledReportContainerStyles={{
            width: "100%",
            height: "100%",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
          }}
        />
      ) : (
        <Content>
          <FilterContainer>
            <LeftFilters>
              <AdvancedFiltersNew
                filters={advancedFilterOptions}
                onChange={handleFilterSelection}
                value={advancedFilters}
                disabled={isLoading}
                onExternalSearchChange={handleFilterSearchTextChange}
                suggestionsFromParent={suggestions}
                fetchSuggestionsFromParent={selectedTab === SOCIAL_ANALYTICS_REPORT_TITLE}
                className="AdvancedFilters_Reports"
              />
            </LeftFilters>
            <RightFilters>
              <FiltersContainer>
                <SaveOrSchedule
                  type="reports"
                  filters={combinedFilters}
                  columnSelections={columnsSelected}
                  selectedTab={selectedTab}
                  reportId={tabs?.find((item) => item.title === selectedTab)?.id}
                  advancedFilters={advancedFilters}
                  advancedFilterOptions={advancedFilterOptions}
                  showAdvancedFiltersInForm={true}
                />
              </FiltersContainer>
              <Datepicker selected={selectedDate} onChange={onDateChange} disabled={isLoading} />
            </RightFilters>
          </FilterContainer>
          <WidgetContainer isLoading={isLoading}>
            <TableHeaderContainer>
              {!isLoading && (
                <>
                  <SearchBox
                    placeholder={"Search across columns..."}
                    value={tableSearchText}
                    autoFocus={false}
                    clearIcon={true}
                    onChange={setTableSearchText}
                    searchBoxContainerStyle={{ width: "30%", minWidth: "8rem" }}
                  />
                  <ButtonsContainer>
                    {columnSelectionEnabled && (
                      <Button
                        icon="column"
                        iconSize={["16", "16"]}
                        text="Manage columns"
                        onClick={() => {
                          window.innerWidth <= DEVICE_SIZES_PX.MOBILE
                            ? setIsColumnSelectionBottomModalOpen(true)
                            : toggleColumnSelection(!isColumnSelectionOpen);
                        }}
                        style={{
                          cursor: "pointer",
                          padding: "0.5rem 1rem",
                          fontSize: "14px",
                          fontWeight: "500",
                        }}
                      />
                    )}
                    <Button
                      icon="download"
                      iconSize={["16", "16"]}
                      text="Download"
                      onClick={() => !isDownloadingReport && toggleReportDownloadForm(true)}
                      style={{
                        cursor: "pointer",
                        padding: "0.5rem 1rem",
                        backgroundColor: "#303F9F",
                        fontSize: "14px",
                        fontWeight: "500",
                        color: "#FFFFFF",
                        border: "none",
                      }}
                    />
                  </ButtonsContainer>
                </>
              )}
            </TableHeaderContainer>
            <ReportContentWrapper>
              <Routes>
                <Route
                  path={CAMPAIGN_PERFORMANCE_REPORT_ROUTE_IDENTIFIER}
                  element={
                    <CampaignPerformanceReport
                      filters={combinedFilters}
                      advancedFilterOptions={advancedFilterOptions}
                      columnSelections={columnsSelected}
                      isDownloading={isDownloadingReport}
                      onLoad={toggleLoading}
                      onDownload={() => toggleReportDownloadForm(true)}
                      tableSearchText={tableSearchText}
                      onTotalRecordsChange={setReportTotalRecords}
                    />
                  }
                />
                <Route
                  path={JOB_PERFORMANCE_REPORT_ROUTE_IDENTIFIER}
                  element={
                    <JobPerformanceReport
                      filters={combinedFilters}
                      advancedFilterOptions={advancedFilterOptions}
                      columnSelections={columnsSelected}
                      isDownloading={isDownloadingReport}
                      onLoad={toggleLoading}
                      onDownload={() => toggleReportDownloadForm(true)}
                      tableSearchText={tableSearchText}
                      onTotalRecordsChange={setReportTotalRecords}
                    />
                  }
                />
                <Route
                  path={JOB_SPONSORSHIP_REPORT_ROUTE_IDENTIFIER}
                  element={
                    <JobSponsorshipReport
                      filters={combinedFilters}
                      advancedFilterOptions={advancedFilterOptions}
                      columnSelections={columnsSelected}
                      isDownloading={isDownloadingReport}
                      onLoad={toggleLoading}
                      onDownload={() => toggleReportDownloadForm(true)}
                      tableSearchText={tableSearchText}
                      onTotalRecordsChange={setReportTotalRecords}
                    />
                  }
                />
                <Route
                  path={EXPANSIONS_REPORT_ROUTE_IDENTIFIER}
                  element={
                    <Expansions
                      filters={combinedFilters}
                      advancedFilterOptions={advancedFilterOptions}
                      columnSelections={columnsSelected}
                      isDownloading={isDownloadingReport}
                      onLoad={toggleLoading}
                      onDownload={() => toggleReportDownloadForm(true)}
                      tableSearchText={tableSearchText}
                      onTotalRecordsChange={setReportTotalRecords}
                    />
                  }
                />
                <Route
                  path={EVENT_REPORT_ROUTE_IDENTIFIER}
                  element={
                    <EventReport
                      filters={combinedFilters}
                      advancedFilterOptions={advancedFilterOptions}
                      columnSelections={columnsSelected}
                      isDownloading={isDownloadingReport}
                      onLoad={toggleLoading}
                      onDownload={() => toggleReportDownloadForm(true)}
                      tableSearchText={tableSearchText}
                      onTotalRecordsChange={setReportTotalRecords}
                    />
                  }
                />
                <Route
                  path={TOTAL_STATS_REPORT_ROUTE_IDENTIFIER}
                  element={
                    <TotalStatsReport
                      filters={combinedFilters}
                      advancedFilterOptions={advancedFilterOptions}
                      columnSelections={columnsSelected}
                      isDownloading={isDownloadingReport}
                      onLoad={toggleLoading}
                      onDownload={() => toggleReportDownloadForm(true)}
                      tableSearchText={tableSearchText}
                      onTotalRecordsChange={setReportTotalRecords}
                    />
                  }
                />
                <Route
                  path={CAREER_SITE_REPORT_ROUTE_IDENTIFIER}
                  element={
                    <CareerSiteReport
                      filters={combinedFilters}
                      advancedFilterOptions={advancedFilterOptions}
                      columnSelections={columnsSelected}
                      isDownloading={isDownloadingReport}
                      onLoad={toggleLoading}
                      onDownload={() => toggleReportDownloadForm(true)}
                      tableSearchText={tableSearchText}
                      onTotalRecordsChange={setReportTotalRecords}
                    />
                  }
                />
                <Route
                  path={CRM_REPORT_ROUTE_IDENTIFIER}
                  element={
                    <CRMReport
                      filters={combinedFilters}
                      advancedFilterOptions={advancedFilterOptions}
                      columnSelections={columnsSelected}
                      isDownloading={isDownloadingReport}
                      onLoad={toggleLoading}
                      onDownload={() => toggleReportDownloadForm(true)}
                      tableSearchText={tableSearchText}
                      onTotalRecordsChange={setReportTotalRecords}
                    />
                  }
                />
                <Route
                  path={SOCIAL_ANALYTICS_REPORT_ROUTE_IDENTIFIER}
                  element={
                    <SocialAnalyticsReport
                      filters={combinedFilters}
                      advancedFilterOptions={advancedFilterOptions}
                      columnSelections={columnsSelected}
                      isDownloading={isDownloadingReport}
                      onLoad={toggleLoading}
                      onDownload={() => toggleReportDownloadForm(true)}
                      tableSearchText={tableSearchText}
                      onTotalRecordsChange={setReportTotalRecords}
                    />
                  }
                />
                <Route
                  path={""}
                  element={
                    <Nav
                      to={`${CAMPAIGN_PERFORMANCE_REPORT_ROUTE}?${createSearchParams(Object.fromEntries([...searchParams])).toString()}`}
                    />
                  }
                />
                <Route path="*" element={<Navigate to="/404" />} />
              </Routes>
              {!!selectedTab && !isConversionMetricsLoading && <Outlet />}
            </ReportContentWrapper>
          </WidgetContainer>
          {!isLoading && reportTotalRecords !== null && (
            <PaginationTextContainer>
              <p style={{ color: "#718096" }}>
                {reportTotalRecords === 0 ? (
                  <>
                    <b>Note : </b>No records found.
                  </>
                ) : reportTotalRecords === 1 ? (
                  <>
                    <b>Note : </b>Showing 1 record.
                  </>
                ) : reportTotalRecords === 5000 ? (
                  <>
                    <b>Note : </b>Showing first 5,000 records.
                  </>
                ) : (
                  <>
                    <b>Note : </b>Showing all {reportTotalRecords} records.
                  </>
                )}
              </p>
            </PaginationTextContainer>
          )}
        </Content>
      )}
      {isColumnSelectionOpen && (
        <Modal
          position="center"
          className="ColumnSelectionModal"
          onClose={() => {
            toggleColumnSelection(false);
            setIntermediateColumns(null);
          }}
        >
          <ColumnSelection
            dimensions={dimensions}
            metrics={conversionMetrics}
            selections={columnModalSelections}
            onChange={handleColumnSelectionChange}
            onSubmit={handleColumnSelection}
            onClose={() => {
              toggleColumnSelection(false);
              setIntermediateColumns(null);
            }}
          />
        </Modal>
      )}
      {isReportDownloadFormOpen && (
        <Modal
          position="center"
          className="ColumnSelectionModal"
          onClose={() => !isDownloadingReport && toggleReportDownloadForm(false)}
        >
          <ReportDownloadForm
            showLoadingIcon={true}
            isLoading={isDownloadingReport}
            onSubmit={handleReportDownload}
            onClose={() => !isDownloadingReport && toggleReportDownloadForm(false)}
          />
        </Modal>
      )}
    </ReportsContainer>
  );
};

export default Reports;
