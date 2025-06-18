import React, {
  useState,
  useMemo,
  useRef,
  useEffect
} from 'react';
import {
  useSearchParams,
  Route,
  Routes,
  Outlet,
  Navigate,
  useLocation,
  useNavigate,
  createSearchParams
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
import { useShallow } from 'zustand/react/shallow';

import {
  ReportsContainer,
  FilterContainer,
  LeftFilters,
  RightFilters,
  SelectColumnButton,
  Content,
  WidgetContainer,
  TabContainer,
  DownloadContainer,
  MobileFiltersContainer,
  TabDropdownContainer,
  TabDropdownButton,
  TabDropdownButtonText,
  ButtonContainer,
  FiltersContainer,
  ButtonsDropdownContainer,
  PaginationTextContainer,
  PaginationContainer,
  SelectMoreButtonContainer,
  SelectMoreButtonText,
  SelectMoreContainer,
} from './styles'

import CampaignPerformanceReport from './CampaignPerformance';
import Tab from '../../components/common/Tab'
import Datepicker from "../../components/common/Datepicker";
import Modal from '../../components/common/Modal';
import Icon from '../../components/common/Icon';
import ColumnSelection from '../../components/ColumnSelection';
import AdvancedFilters from '../../components/AdvancedFilters';
import JobPerformanceReport from './JobPerformance';
import JobSponsorshipReport from './JobSponsorship';
import Expansions from './Expansions';
import EventReport from './Event';
import TotalStatsReport from './TotalStats';
import BottomModal from '../../components/common/BottomModal';
import ColumnSelectionMobileView from '../../components/ColumnSelection/Mobile';
import Button from '../../components/common/Button';
import Pagination from '../../components/common/Pagination';
import ReportDownloadForm from './ReportDownloadForm';
import SaveOrSchedule from '../../components/common/SaveSchedule';
import CareerSiteReport from './CareerSite';
import Nav from './Nav';
import TabMobile from './TabMobile';
import MultiLevelDropdown from '../../components/common/MultiLevelDropdown';
import DisabledReportState from './DisabledReportState';
import CRMReport from './CRM';

import {
  CAMPAIGN_REPORT_TITLE,
  JOB_SPONSORSHIP_REPORT_TITLE,
  EVENT_REPORT_TITLE,
  REPORTS_TABS,
  REPORTS_CONFIG_MAP,
  TOTAL_STATS_REPORT_TITLE,
  TOTAL_STATS_VIEW,
  CAREER_SITE_REPORT_TITLE,
  TABS_IN_DISPLAY_MAX_LIMIT,
  TABS_IN_DISPLAY_MIN_LIMIT,
  CRM_REPORT_TITLE,
} from "../../constants/ReportsConstants"

import {
  LOOKER_FILTER_KEYS,
  DATE_OPTIONS,
  DEVICE_SIZES_PX,
  EXCHANGE_VISIBILITY,
  MIXPANEL_ATTRIBUTES_KEY,
  COMMON_GLOBAL_FILTERS,
  PROGRAMMATIC_IDENTIFIERS,
  CAREER_SITE_IDENTIFIERS,
  CRM_IDENTIFIERS,
} from '../../constants/AppConstants';
import { parseFilterExpressions, toFilterExpression } from "../../utils/helpers"
import { formatDate, parseDateToCurrentTimezone } from "../../utils/dateHelpers"
import { hasFiltersChangedInSavedFilter } from "../../components/MainApp/helpers"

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
} from '../../constants/AppRoutes';
import { downloadReport } from '../../services/apis';
import {
  parseMetrics,
  parseColumnSelected,
  getBaseAdvancedFilterOptions,
  openFile,
  getDimensionFilters,
  parseUTMTags,
  getColumnsFromFilters,
  checkMetricsLoadState,
  parseColumnOrder,
  constructTabsInReportsDropdown,
  searchBoxContainerStyle,
  multiLevelDropdownContainerStyle,
  sectionsContainerStyle,
  getColumnNamesFromReport
} from './helpers';
import {
  useFetchCIFFields,
  useFetchUtmTags,
  useFetchConversionMetrics,
} from "../../api/reports"
import {
  buildPayloadForDownload,
  buildUTMPayload,
  parseUTMLookerFilters,
  buildConversionMetricsPayload
} from "./apiHelpers"

import Mixpanel from '../../services/MixPanel';
import { getAdvancedFiltersFromFilters } from '../../pages/Programmatic/helpers';
import { useGlobalDataStore, useGlobalFiltersStore } from '../../stores/global';
import { onTrackMixPanelEvent } from '../../helpers/eventHandler';
import useInterval from '../../utils/useInterval';

const EVENT_SUGGESTION_TYPES = ["Device Type", "Publisher Name"]

const SCHEDULE_DOWNLOAD_OPTIONS = [
  // { name: "Schedule" },
  { name: "Download now" }
]

const getReportAllowedFilters = (productKey) => {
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

const Reports = ({
  onAdvancedFilterChange
}) => {
  let [searchParams, setSearchParams] = useSearchParams();
  let location = useLocation()
  const navigate = useNavigate();

  const {
    views,
    publisherFilter,
    models,
  } =
    useGlobalDataStore(
      useShallow((state) => ({
        products: state.products,
        hierarchy: state.hierarchy,
        views: state.views,
        publisherFilter: state.publisherFilter,
        exchangeVisibility: state.exchangeVisibility,
        models: state.models,
      }))
    );

  const {
    globalFilters,
    viewMode,
    setViewMode,
  } = useGlobalFiltersStore(
    useShallow((state) => ({
      globalFilters: state.globalFilters,
      viewMode: state.viewMode,
      setViewMode: state.setViewMode,
    }))
  );

  const [selectedTab, setSelectedTab] = useState("")
  const [advancedFilters, setAdvancedFilters] = useState([])
  const [selectedDate, setSelectedDate] = useState(null);
  const [isColumnSelectionOpen, toggleColumnSelection] = useState(false)
  const [columnSelections, setColumnSelections] = useState(null)
  const [isLoading, toggleLoading] = useState(false);
  const [isDownloadingReport, setIsDownloadingReport] = useState(false)
  const [isTabDropdownOpen, setIsTabDropdownOpen] = useState(false);
  const [isColumnSelectionBottomModalOpen, setIsColumnSelectionBottomModalOpen] = useState(false);
  const [isScheduleDownloadOptionsOpen, toggleScheduleDownloadOptions] = useState(false)
  const [scheduleDownloadOption, setScheduleDownloadOption] = useState(SCHEDULE_DOWNLOAD_OPTIONS[0])
  const [isInitialColumnsSet, toggleInitialColumnsSet] = useState(false)
  const [page, setPage] = useState(1)
  const [pageCount, setPageCount] = useState(1)
  const [isReportDownloadFormOpen, toggleReportDownloadForm] = useState(false)
  const [isDownloadInQueue, toggleDownloadInQueue] = useState(false)
  const [downloadFormat, setDownloadFormat] = useState("")
  const [locationState, setLocationState] = useState(null)

  const prevFilters = useRef(null);
  const [isSelectMoreOpen, toggleSelectMore] = useState(false);
  const [tabsInDisplay, setTabsInDisplay] = useState([]);
  const [tabsInReportsDropdown, setTabsInReportsDropdown] = useState([]);

  const {
    data: utms,
  } = useFetchUtmTags(
    buildUTMPayload(globalFilters, selectedTab, models),
    parseUTMLookerFilters(globalFilters, selectedTab)
  );

  const {
    data: { data: { fields: cifFields } = {} } = {},
  } = useFetchCIFFields(Object.fromEntries([...searchParams])[LOOKER_FILTER_KEYS.CLIENT_ID]);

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
      Date: date,
      dateProjectedSpend: toEndDate,
    });
    onTrackMixPanelEvent(
      "Date filter selected",
      {
        "Screen name": "Reports",
        "Date Selected": date
      }
    );
  };

  const handleColumnSelection = (columns) => {
    if (selectedTab === CAREER_SITE_REPORT_TITLE) {
      let selectedDimensions = columns.dimensions;
      let selectedOrder = columns.order;

      const hasDSP = selectedDimensions.flatMap((item) => item.options).some((item) => item.name === "DSP");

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
      setColumnSelections(columns)
    }
    toggleColumnSelection(false)
    if (globalFilters?.[LOOKER_FILTER_KEYS.FILTER_ID]) {
      setViewMode("update")
    }

    onTrackMixPanelEvent(
      "Selecting columns",
      {
        "Screen name": "Reports",
        "Columns Selected": columns
      }
    );
  }

  const handleFilterSelection = (filters) => {
    setAdvancedFilters(filters)
    let filterKeyMap = advancedFilterOptions
    const combined = filters?.reduce((acc, item) => ({ ...acc, ...parseFilterExpressions(item, filterKeyMap, "parseKey") }), {})
    setLookFilters(lf => {
      const final = { ...combined }
      for (let key in lf) {
        if (!filterKeyMap.find(i => i.filter === key)) {
          final[key] = lf[key]
        }
      }
      return final
    })
    onTrackMixPanelEvent(
      "Advance filter change",
      {
        "Screen name": "Reports",
        "Filters Selected": filters
      }
    );
  }

  useEffect(() => {
    if (hierarchy) {
      if (
        (hierarchy?.length === 1 ||
          exchangeVisibility === EXCHANGE_VISIBILITY.OPEN) &&
        hierarchy?.[0]?.clients?.length === 1 &&
        globalFilters?.[LOOKER_FILTER_KEYS.ACCOUNT_ID] === "" &&
        globalFilters?.[LOOKER_FILTER_KEYS.SUB_ACCOUNT_ID] === "" &&
        globalFilters?.[LOOKER_FILTER_KEYS.CLIENT_ID] === ""
      ) {
        Mixpanel.trackEvent("Reports Screen Opened", {
          [MIXPANEL_ATTRIBUTES_KEY.INSTANCE_NAME]: hierarchy?.[0]?.name,
          [MIXPANEL_ATTRIBUTES_KEY.CLIENT_NAME]: hierarchy?.[0]?.clients?.[0]?.name,
        });

        return;
      } else if (
        (hierarchy?.length === 1 ||
          exchangeVisibility === EXCHANGE_VISIBILITY.OPEN) &&
        globalFilters?.[LOOKER_FILTER_KEYS.ACCOUNT_ID] === "" &&
        globalFilters?.[LOOKER_FILTER_KEYS.SUB_ACCOUNT_ID] === ""
      ) {
        Mixpanel.trackEvent("Reports Screen Opened", {
          [MIXPANEL_ATTRIBUTES_KEY.INSTANCE_NAME]: hierarchy?.[0]?.name,
        });

        return;
      } else {
        Mixpanel.trackEvent("Reports Screen Opened", {});
        return;
      }
    }
  }, [
    hierarchy, globalFilters, exchangeVisibility
  ]);

  const UTMTags = useMemo(() => {
    if (!utms?.data?.length) return []
    return parseUTMTags(utms.data)
  }, [utms])

  const advancedFilterOptions = useMemo(() => {
    if (!selectedTab) return []

    const cifs = Object.entries(cifFields || {})
    let jobFilters = [
      ...getBaseAdvancedFilterOptions(publisherFilter, selectedTab).map(item => ({ ...item, key: item.name, filter: item.field, parseKey: item.name }))
    ]
    const config = REPORTS_CONFIG_MAP[selectedTab]
    if (!config.ADDITIONAL_ADVANCED_FILTERS) {
      return jobFilters
    }
    if (config.UTM_TAGS_LOCATION && UTMTags?.length) {
      jobFilters = [
        ...jobFilters,
        ...UTMTags.map(item => ({
          key: item.filterKey,
          name: item.name,
          enabled: true,
          field: item.filterKey,
          filter: item.filterKey,
          parseKey: item.name,
          suggestionsEnabled: false
        }))
      ]
    }
    if (config.DIMENSIONS) {
      jobFilters = [
        ...jobFilters,
        ...getDimensionFilters(config.DIMENSIONS, selectedTab === EVENT_REPORT_TITLE ? 0 : 3, publisherFilter).filter(item => item.field !== 'ip_report.expanded_job_ref_number').map(item => ({
          ...item,
          key: item.name,
          filter: item.field,
          parseKey: item.name,
          suggestionsEnabled: selectedTab === EVENT_REPORT_TITLE ? EVENT_SUGGESTION_TYPES.includes(item.name) : true
        }))
      ]
    }
    if (!!cifs?.length) {
      const cifs = Object.entries(cifFields).map(([key, value]) => ({
        name: key,
        key: `${config.PREFIX}_${value.split("cif")[1]}`,
        columnFilterKey: `${config.PREFIX}${value.split("cif")[1]}`,
        enabled: true,
        field: `${config.PREFIX}_${value.split("cif")[1]}`,
        filter: `${config.PREFIX}_${value.split("cif")[1]}`,
        parseKey: key,
        suggestionsEnabled: true
      }))
      const jobAdditonalFields = {
        title: "Job additional nodes",
        options: cifs
      }
      jobFilters = [
        ...jobFilters,
        jobAdditonalFields,
      ]
      jobFilters = jobFilters.filter(
        (jobFilter) => jobFilter.field !== "ip_report.event_timestamp_time"
      );
    }

    return jobFilters
  }, [publisherFilter, cifFields, selectedTab, UTMTags])

  const combinedFilters = useMemo(() => {
    let useOldNewTable = "OLD"
    const date = globalFilters[LOOKER_FILTER_KEYS.DATE]
    const startDate = parseDateToCurrentTimezone(date?.split(" ")?.[0] || "")
    if (!!startDate) {
      const threeMonthsAgo = startOfMonth(subMonths(new Date(), 3))
      if (isSameDay(startDate, threeMonthsAgo) || isAfter(startDate, threeMonthsAgo)) {
        useOldNewTable = "NEW"
      }
    }
    const {
      [LOOKER_FILTER_KEYS.DATE]: dateGlobal,
      [LOOKER_FILTER_KEYS.DASHBOARD_ID]: dashboardId,
      [LOOKER_FILTER_KEYS.FILTER_ID]: filterId,
      ...filters
    } = globalFilters

    let combined = {
      ...filters,
      date: dateGlobal,
      useOldNewTable,
    }

    if (!advancedFilters.length) return combined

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
  }, [
    globalFilters,
    advancedFilters,
    advancedFilterOptions,
  ]);

  const {
    data: { data: { data: conversionMetricKeys = [] } = {} } = {},
    isLoading: isConversionMetricsLoading,
    status: conversionMetricsStatus
  } = useFetchConversionMetrics(
    buildConversionMetricsPayload({ filters: combinedFilters }),
  );

  const conversionMetrics = useMemo(() => {
    if (!conversionMetricKeys?.length || !selectedTab) return []
    const keys = parseMetrics({ metrics: conversionMetricKeys, type: selectedTab })

    return keys
      .filter(item => item.title !== "Goals")
      .map(item => item.title === "Spend" ? ({ ...item, options: item.options.filter(opt => opt.name !== "Media Spend") }) : item)
  }, [
    selectedTab,
    conversionMetricKeys
  ])

  const dimensions = useMemo(() => {
    if (!selectedTab) return null

    const config = REPORTS_CONFIG_MAP[selectedTab]
    let dimensions = config.DIMENSIONS
    if (!!config.PREFIX) {
      if (!!Object.entries(cifFields || {})?.length) {
        const cifs = Object.entries(cifFields).map(([key, value]) => ({
          name: key,
          key: `${config.PREFIX}_${value.split("cif")[1]}`,
          columnFilterKey: `${config.PREFIX}${value.split("cif")[1]}`
        }))
        const jobAdditonalFields = {
          title: "Job additional nodes",
          options: cifs
        }
        dimensions = [...dimensions.slice(0, config.JOB_NODES_LOCATION), jobAdditonalFields, ...dimensions.slice(config.JOB_NODES_LOCATION)]
      }
    }
    if (config.UTM_TAGS_LOCATION && UTMTags?.length) {
      const utmTags = UTMTags.map(item => ({
        name: item.name,
        key: item.filterKey,
        columnFilterKey: item.columnFilterKey
      }))
      const utms = {
        title: "UTM tags",
        options: utmTags
      }
      dimensions = [...dimensions.slice(0, config.UTM_TAGS_LOCATION), utms, ...dimensions.slice(config.UTM_TAGS_LOCATION)]
    }
    if (publisherFilter) {
      return dimensions
    }
    return dimensions.filter(dimensionOption => dimensionOption.title.toLowerCase() !== 'publisher')
  }, [selectedTab, publisherFilter, cifFields, UTMTags])

  const columnsSelected = useMemo(() => {
    if (!conversionMetrics?.length || !dimensions?.length || !columnSelections) return null

    const selectedDimensions = parseColumnSelected(dimensions, columnSelections, "dimensions")
    const selectedMetrics = parseColumnSelected(conversionMetrics, columnSelections, "metrics")
    const order = parseColumnOrder({ dimensions: selectedDimensions, metrics: selectedMetrics, order: columnSelections?.order })

    return {
      dimensions: selectedDimensions,
      metrics: selectedMetrics,
      order
    }
  }, [
    columnSelections,
    dimensions,
    conversionMetrics
  ])

  // const onDateChange = (date, option) => {
  //   let toEndDate = date;
  //   const weekStartsOn = 1;
  //   if (option.key === "this week" || option.key === "this month") {
  //     const start =
  //       option.key === "this week"
  //         ? startOfWeek(new Date(), { weekStartsOn })
  //         : startOfMonth(new Date());
  //     const end =
  //       option.key === "this week"
  //         ? endOfWeek(new Date(), { weekStartsOn })
  //         : endOfMonth(new Date());
  //     toEndDate = `${formatDate(start, "start")} to ${formatDate(end, "end")}`;
  //   }
  //   if (option.key === "custom") {
  //     const dateOption = DATE_OPTIONS.find((item) => item.key === "this month");
  //     if (date === dateOption.getDateFilterString()) {
  //       toEndDate = dateOption.getDateFilterStringTillEnd();
  //     }
  //   }
  //   setSearchParams(prev => {
  //     return {
  //       ...Object.fromEntries([...prev]),
  //       Date: date,
  //       dateProjectedSpend: toEndDate,
  //     }
  //   })
  //   onTrackMixPanelEvent(
  //     "Date filter selected",
  //     {
  //       "Screen name": "Reports",
  //       "Date Selected": date
  //     }
  //   );
  // };

  // const handleColumnSelection = (columns) => {
  //   setColumnSelections(columns)
  //   toggleColumnSelection(false)
  //   if (globalFilters?.[LOOKER_FILTER_KEYS.FILTER_ID]) {
  //     setViewMode("update")
  //   }

  //   onTrackMixPanelEvent(
  //     "Selecting columns",
  //     {
  //       "Screen name": "Reports",
  //       "Columns Selected": columns
  //     }
  //   );
  // }

  // const handleFilterSelection = (filters) => {
  //   setAdvancedFilters(filters)
  // }

  const handleReportDownload = async (format, isDownloadInQueue = false) => {
    try {
      if (!selectedTab) {
        return;
      }
      setIsDownloadingReport(true);
      toggleReportDownloadForm(false)
      if (conversionMetricsStatus !== "success") {
        console.log("conversionMetricsStatus !== success")
        toggleDownloadInQueue(true)
        setDownloadFormat(format)
        return
      }
      const params = { format }
      const { payload, apiIdentifier } = buildPayloadForDownload({ filters: combinedFilters, columns: columnsSelected, advancedFilterOptions, type: selectedTab })
      const response = await downloadReport({ payload, apiIdentifier, params });
      openFile(response, selectedTab, format);
      setIsDownloadingReport(false);
      toggleDownloadInQueue(false)
      Mixpanel.trackEvent("Detailed Report Downloaded", {
        "Report Type": selectedTab,
        Filters: advancedFilters,
        Columns: getColumnNamesFromReport(columnsSelected, selectedTab),
      })
    } catch (error) {
      setIsDownloadingReport(false);
      toggleDownloadInQueue(false)
    }
  };

  useEffect(() => {
    if (!selectedTab) return
    console.log("Search params in reports", globalFilters)

    // const filters = getLookerFiltersFromParams({ filters: params, type: selectedTab })
    const {
      [LOOKER_FILTER_KEYS.ACCOUNT_ID]: accountId,
      [LOOKER_FILTER_KEYS.SUB_ACCOUNT_ID]: subAccountId,
      [LOOKER_FILTER_KEYS.CLIENT_ID]: clientId,
      [LOOKER_FILTER_KEYS.CAMPAIGN_ID]: campaignId,
      [LOOKER_FILTER_KEYS.JOB_GROUP_ID]: jobGroupId,
      [LOOKER_FILTER_KEYS.DATE]: date,
    } = globalFilters || {};

    const prev = prevFilters.current;
    const shouldClear = (
      accountId !== prev?.[LOOKER_FILTER_KEYS.ACCOUNT_ID] ||
      subAccountId !== prev?.[LOOKER_FILTER_KEYS.SUB_ACCOUNT_ID] ||
      clientId !== prev?.[LOOKER_FILTER_KEYS.CLIENT_ID] ||
      campaignId !== prev?.[LOOKER_FILTER_KEYS.CAMPAIGN_ID] ||
      jobGroupId !== prev?.[LOOKER_FILTER_KEYS.JOB_GROUP_ID] ||
      selectedTab !== prev?.selectedTab
    )
    if (shouldClear) {
      // setLookFilters(filters)
      setAdvancedFilters([])
    }
    if (date) {
      if (selectedDate) return
      const [d1, d2] = date.split(" to ");
      const start = parse(d1?.split(" ")[0], "yyyy-MM-dd", new Date());
      const end = parse(d2?.split(" ")[0], "yyyy-MM-dd", new Date());
      setSelectedDate([start, end]);
    } else {
      setSelectedDate(null)
    }
  }, [globalFilters, selectedTab, selectedDate]);

  useEffect(() => {
    const tab = REPORTS_TABS.find(item => item.route === location.pathname)
    const toSet = tab?.title || CAMPAIGN_REPORT_TITLE
    setSelectedTab(toSet)
  }, [location.pathname])

  useEffect(() => {
    if (!selectedTab) return
    const hasSelectedTabBeenUpdated = (() => {
      const tab = REPORTS_TABS.find(item => item.title === selectedTab)
      if (!window.location.href.includes(tab.redirect)) return false
      return true
    })()
    if (!hasSelectedTabBeenUpdated) {
      return
    }
    const prev = prevFilters.current;
    if (!!prev?.selectedTab && (selectedTab !== prev?.selectedTab && !globalFilters[LOOKER_FILTER_KEYS.FILTER_ID])) {
      setAdvancedFilters([])
      // const globalFilters = getLookerFiltersFromParams({ filters: params, type: selectedTab })
      // setLookFilters(globalFilters)
    }
    const hasGlobalFiltersChanged = hasFiltersChangedInSavedFilter(globalFilters[LOOKER_FILTER_KEYS.FILTER_ID], views, globalFilters)
    if (hasGlobalFiltersChanged) {
      setAdvancedFilters([])
    } else if (!!views?.length) {
      const filterId = globalFilters[LOOKER_FILTER_KEYS.FILTER_ID]
      if (!!filterId && !!views?.length) {
        const advancedFilters = getAdvancedFiltersFromFilters(filterId, views)
        if (!!advancedFilters?.length) {
          const parsed = advancedFilters.map(item => toFilterExpression(item, advancedFilterOptions)).filter(Boolean)
          setAdvancedFilters(parsed)
          // const globalFilters = getLookerFiltersFromParams({ filters: params, type: selectedTab })
          // const advancedFiltersMap = advancedFilters.reduce((acc, item) => {
          //   const [key, value] = Object.entries(item)[0]
          //   return {
          //     ...acc,
          //     [key]: value
          //   }
          // }, {})
          // setLookFilters({ ...globalFilters, ...advancedFiltersMap })
        }
      }
    }
    if (hasSelectedTabBeenUpdated) {
      prevFilters.current = { ...globalFilters, selectedTab }
    }
  }, [selectedTab, views, globalFilters, advancedFilterOptions])

  useEffect(() => {
    setColumnSelections(null)
    setPage(1)
  }, [selectedTab])

  useEffect(() => {
    console.log({ selectedTab, isInitialColumnsSet })
    if (!selectedTab || !!isInitialColumnsSet) return
    const hasSelectedTabBeenUpdated = (() => {
      const tab = REPORTS_TABS.find(item => item.title === selectedTab)
      if (!window.location.href.includes(tab.redirect)) return false
      return true
    })()
    if (!hasSelectedTabBeenUpdated) {
      return
    }

    if (conversionMetricsStatus !== "success") return

    const filterId = globalFilters[LOOKER_FILTER_KEYS.FILTER_ID]
    if (!!filterId) {
      const columnsFromView = getColumnsFromFilters({ filterId, views, dimensions, metrics: conversionMetrics })
      if (columnsFromView?.dimensions?.length && columnsFromView?.metrics?.length) {
        setColumnSelections(columnsFromView)
        toggleInitialColumnsSet(true)
      }
    } else {
      const config = REPORTS_CONFIG_MAP[selectedTab]
      const defaultDimensions = config.DEFAULT_COLUMNS.dimensions
        .filter(item => item.title.toLocaleLowerCase().startsWith("publisher") ? publisherFilter : true)
      const defaultMetrics = config.DEFAULT_COLUMNS.metrics
      const order = parseColumnOrder({ dimensions: defaultDimensions, metrics: defaultMetrics })

      setColumnSelections({
        dimensions: defaultDimensions,
        metrics: defaultMetrics,
        order
      })
    }
  }, [
    selectedTab,
    views,
    globalFilters,
    isInitialColumnsSet,
    dimensions,
    conversionMetricsStatus,
    conversionMetrics,
    publisherFilter
  ])

  useEffect(() => {
    if (!!location.state) {
      setLocationState(location.state)
    }
  }, [advancedFilterOptions, location.state])

  useEffect(() => {
    if (locationState && !!advancedFilterOptions) {
      const opt = advancedFilterOptions.find(item => item.name === locationState.key)
      if (!!opt) {
        // setLookFilters(lf => ({
        //   ...lf,
        //   ...{ [opt.field]: locationState.value }
        // }))
        setAdvancedFilters(af => [
          ...af,
          ...[locationState]
        ])
      }
      setLocationState(null)
    }
  }, [locationState, advancedFilterOptions, setLocationState])

  useEffect(() => {
    onAdvancedFilterChange(advancedFilters, advancedFilterOptions)
  }, [advancedFilterOptions, advancedFilters, onAdvancedFilterChange])

  useEffect(() => {
    Mixpanel.trackEvent("Reports Screen Opened", {});
  }, []);

  useInterval(() => {
    if (conversionMetricsStatus === "success" && isDownloadInQueue && !!downloadFormat) {
      toggleDownloadInQueue(false)
      handleReportDownload(downloadFormat)
    }
  }, isDownloadInQueue ? 1000 : null);

  const isClientReportsDisabled = (() => {
    const { [LOOKER_FILTER_KEYS.CLIENT_ID]: clientId = "" } = globalFilters || {};
    return !clientId
  })();

  const columnSelectionEnabled = selectedTab !== JOB_SPONSORSHIP_REPORT_TITLE;


  const handleTabDropdownModalClose = () => {
    setIsTabDropdownOpen(false);
  };

  const handleTabDropdownOpen = () => {
    setIsTabDropdownOpen(true);
  }

  const handleColumnSelectionBottomModalClose = () => {
    setIsColumnSelectionBottomModalOpen(false);
  };

  const handleColumnSelectionBottomModalOpen = () => {
    setIsColumnSelectionBottomModalOpen(true);
  }

  const handleTabRemoval = (tabToRemove) => {
    // remove the tab from the tabsInDisplay
    const updatedTabsInDisplay = tabsInDisplay.filter(tab => tab.title !== tabToRemove.title);
    setTabsInDisplay(updatedTabsInDisplay);
    localStorage.setItem('tabsInDisplay', JSON.stringify(updatedTabsInDisplay));

    // add the tab in the tabsInReportsDropdown
    const tabToAdd = tabs.find(tab => tab.title === tabToRemove.title);
    const updatedTabsInReportsDropdown = [...tabsInReportsDropdown, { ...tabToAdd, disabled: tabToAdd?.disabledText && isClientReportsDisabled }];
    setTabsInReportsDropdown(updatedTabsInReportsDropdown);
    localStorage.setItem('tabsInReportsDropdown', JSON.stringify(updatedTabsInReportsDropdown));
    if (tabToRemove.title === selectedTab) {
      // set the selected tab to the first tab in the tabsInDisplay
      const firstTabInDisplay = tabsInDisplay?.filter(tab => tab.title !== tabToRemove.title)[0];
      setSelectedTab(firstTabInDisplay.title)
      toggleInitialColumnsSet(false)
      const params = Object.fromEntries([...searchParams]);
      if (!!params[LOOKER_FILTER_KEYS.FILTER_ID]) {
        delete params[LOOKER_FILTER_KEYS.FILTER_ID]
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
    const tabToAdd = tabs.find(t => t.title === tab.display);
    setTabsInDisplay(prev => [...prev, tabToAdd]);
    localStorage.setItem('tabsInDisplay', JSON.stringify([...tabsInDisplay, tabToAdd]));
    // remove the tab from the tabsInReportsDropdown
    const filteredTabs = tabsInReportsDropdown.filter(t => t.title !== tab.display).map(t => ({ ...t, disabled: t?.disabledText && isClientReportsDisabled }));
    setTabsInReportsDropdown(filteredTabs);
    localStorage.setItem('tabsInReportsDropdown', JSON.stringify(filteredTabs));
    setSelectedTab(tab.display);
    toggleInitialColumnsSet(false)
    toggleSelectMore(false)
    const params = Object.fromEntries([...searchParams]);
    if (!!params[LOOKER_FILTER_KEYS.FILTER_ID]) {
      delete params[LOOKER_FILTER_KEYS.FILTER_ID]
    }
    const urlSearchParams = "?" + new URLSearchParams(params).toString();
    navigate({
      pathname: tab.redirect,
      search: urlSearchParams,
    });
  }

  useEffect(() => {
    onAdvancedFilterChange(advancedFilters, advancedFilterOptions)
  }, [advancedFilterOptions, advancedFilters, onAdvancedFilterChange])

  useEffect(() => {
    const savedTabsInDisplay = localStorage.getItem('tabsInDisplay');
    const savedTabsInReportsDropdown = localStorage.getItem('tabsInReportsDropdown');

    const tabsCountInLocalStorage = JSON.parse(savedTabsInDisplay)?.length + JSON.parse(savedTabsInReportsDropdown)?.length;
    if (!!savedTabsInDisplay && !!savedTabsInReportsDropdown && savedTabsInDisplay.length > 0 && tabsCountInLocalStorage === tabs.length) {
      setTabsInDisplay(JSON.parse(savedTabsInDisplay));
      setTabsInReportsDropdown(JSON.parse(savedTabsInReportsDropdown));
    } else {
      // Default fallback logic if no saved state exists
      const defaultTabsInDisplay = tabs.slice(0, TABS_IN_DISPLAY_MAX_LIMIT);
      const defaultTabsInReportsDropdown = tabs
        .slice(TABS_IN_DISPLAY_MAX_LIMIT)
        .map(t => ({
          ...t,
          disabled: t?.disabledText && isClientReportsDisabled,
        }));

      setTabsInDisplay(defaultTabsInDisplay);
      localStorage.setItem('tabsInDisplay', JSON.stringify(defaultTabsInDisplay));
      setTabsInReportsDropdown(defaultTabsInReportsDropdown);
      localStorage.setItem('tabsInReportsDropdown', JSON.stringify(defaultTabsInReportsDropdown));
    }
  }, [REPORTS_TABS, tabs]);

  return (
    <ReportsContainer>
      <TabContainer>
        <Tab
          options={
            tabsInDisplay
          }
          selected={selectedTab}
          onTabChange={(tab) => {
            setSelectedTab(tab.title)
            toggleInitialColumnsSet(false)
            const params = Object.fromEntries([...searchParams]);
            if (!!params[LOOKER_FILTER_KEYS.FILTER_ID]) {
              delete params[LOOKER_FILTER_KEYS.FILTER_ID]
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
          }}
          enableTabRemoval={tabsInDisplay.length > TABS_IN_DISPLAY_MIN_LIMIT}
          onTabRemoval={(tab) => {
            handleTabRemoval(tab)
          }}
        />
        <SelectMoreContainer>
          {tabsInReportsDropdown.length > 0 && <SelectMoreButtonContainer onClick={() => toggleSelectMore(!isSelectMoreOpen)}>
            <Icon name="plus" height={16} width={16} style={{ filter: "brightness(0) saturate(100%) invert(20%) sepia(58%) saturate(2555%) hue-rotate(215deg) brightness(90%) contrast(90%)" }} />
            <SelectMoreButtonText>Select more</SelectMoreButtonText>
          </SelectMoreButtonContainer>}
          {isSelectMoreOpen && (
            <MultiLevelDropdown
              placeholder="Search report name"
              className="ReportsDropdown"
              selectedSection={selectedTab}
              selected={selectedTab}
              sections={constructTabsInReportsDropdown(tabsInReportsDropdown)}
              onClose={() => { toggleSelectMore(false) }}
              onSelect={(tab) => handleReportAddition(tab)}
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
          <TabDropdownButtonText>{selectedTab}</TabDropdownButtonText> <Icon name="chevron-down" />{" "}
        </TabDropdownButton>
      </TabDropdownContainer>
      {isClientReportsDisabled && tabsInDisplay.find(item => item.title === selectedTab)?.disabledText ?
        (<DisabledReportState
          selectedTab={selectedTab}
          disabledReportContainerStyles={{
            width: "100%",
            height: "100%",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
          }}
        />)
        :
        (<Content>
          <FilterContainer>
            <LeftFilters>
              <AdvancedFilters
                filters={advancedFilterOptions}
                onChange={handleFilterSelection}
                value={advancedFilters}
                disabled={isLoading}
                className="AdvancedFilters_Reports"
              />
              <MobileFiltersContainer viewMode={viewMode}>
                <ButtonContainer>
                  <Button
                    text="Download and schedule"
                    icon={scheduleDownloadOption?.name === SCHEDULE_DOWNLOAD_OPTIONS[0].name ? (isDownloadingReport ? "loading" : "download") : ""}
                    type="submit"
                    className={`Report__button ${isDownloadingReport ? " loading-svg" : ""}`}
                    onClick={() => {
                      toggleScheduleDownloadOptions(!isScheduleDownloadOptionsOpen);
                    }}
                  />
                  <Button
                    icon="arrow-down-solid"
                    className="Report__button Report__button_dropdown-arrow"
                    type="submit"
                    onClick={() => {
                      toggleScheduleDownloadOptions(!isScheduleDownloadOptionsOpen);
                    }}
                  />
                  {
                    isScheduleDownloadOptionsOpen && (
                      <ButtonsDropdownContainer>
                        {
                          SCHEDULE_DOWNLOAD_OPTIONS.map(opt => (
                            <Button
                              key={opt.name}
                              text={opt.name}
                              type="submit"
                              className="Report__button"
                              onClick={() => {
                                if (opt.name === SCHEDULE_DOWNLOAD_OPTIONS[0].name) {
                                  toggleReportDownloadForm(true)
                                }
                                setScheduleDownloadOption(opt)
                                toggleScheduleDownloadOptions(false)
                              }}
                            />
                          ))
                        }
                      </ButtonsDropdownContainer>
                    )
                  }
                </ButtonContainer>
              </MobileFiltersContainer>
            </LeftFilters>
            <RightFilters>
              <FiltersContainer>
                <SaveOrSchedule
                  type="reports"
                  filters={combinedFilters}
                  columnSelections={columnsSelected}
                  selectedTab={selectedTab}
                  advancedFilters={advancedFilters}
                  advancedFilterOptions={advancedFilterOptions}
                  showAdvancedFiltersInForm={true}
                />
              </FiltersContainer>
              <Datepicker
                selected={selectedDate}
                onChange={onDateChange}
                disabled={isLoading}
              />
              {
                columnSelectionEnabled &&
                <SelectColumnButton onClick={() => {
                  window.innerWidth <= DEVICE_SIZES_PX.MOBILE ? setIsColumnSelectionBottomModalOpen(true) : toggleColumnSelection(!isColumnSelectionOpen)
                }}
                  disabled={isLoading}
                >
                  <Icon name="column" />
                  <span>Manage columns</span>
                </SelectColumnButton>
              }
            </RightFilters>
          </FilterContainer>
          <WidgetContainer>
            <Routes>
              <Route path={CAMPAIGN_PERFORMANCE_REPORT_ROUTE_IDENTIFIER} element={
                <CampaignPerformanceReport
                  filters={combinedFilters}
                  advancedFilterOptions={advancedFilterOptions}
                  columnSelections={columnsSelected}
                  isDownloading={isDownloadingReport}
                  page={page}
                  onPageCountChange={(count) => {
                    setPageCount(count)
                    setPage(1)
                  }}
                  onLoad={toggleLoading}
                  onDownload={() => toggleReportDownloadForm(true)}
                />
              } />
              <Route path={JOB_PERFORMANCE_REPORT_ROUTE_IDENTIFIER} element={
                <JobPerformanceReport
                  filters={combinedFilters}
                  advancedFilters={advancedFilterOptions}
                  columnSelections={columnsSelected}
                  page={page}
                  onPageCountChange={(count) => {
                    setPageCount(count)
                    setPage(1)
                  }}
                  isDownloading={isDownloadingReport}
                  onLoad={toggleLoading}
                  onDownload={() => toggleReportDownloadForm(true)}
                />
              } />
              <Route path={JOB_SPONSORSHIP_REPORT_ROUTE_IDENTIFIER} element={
                <JobSponsorshipReport
                  filters={combinedFilters}
                  advancedFilters={advancedFilterOptions}
                  columnSelections={columnsSelected}
                  page={page}
                  onPageCountChange={(count) => {
                    setPageCount(count)
                    setPage(1)
                  }}
                  isDownloading={isDownloadingReport}
                  onLoad={toggleLoading}
                  onDownload={() => toggleReportDownloadForm(true)}
                />
              } />
              <Route path={EXPANSIONS_REPORT_ROUTE_IDENTIFIER} element={
                <Expansions
                  filters={combinedFilters}
                  advancedFilters={advancedFilterOptions}
                  columnSelections={columnsSelected}
                  page={page}
                  onPageCountChange={(count) => {
                    setPageCount(count)
                    setPage(1)
                  }}
                  isDownloading={isDownloadingReport}
                  onLoad={toggleLoading}
                  onDownload={() => toggleReportDownloadForm(true)}
                />
              } />
              <Route path={EVENT_REPORT_ROUTE_IDENTIFIER} element={
                <EventReport
                  filters={combinedFilters}
                  advancedFilters={advancedFilterOptions}
                  columnSelections={columnsSelected}
                  page={page}
                  onPageCountChange={(count) => {
                    setPageCount(count)
                    setPage(1)
                  }}
                  isDownloading={isDownloadingReport}
                  onLoad={toggleLoading}
                  onDownload={() => toggleReportDownloadForm(true)}
                />
              } />
              <Route path={TOTAL_STATS_REPORT_ROUTE_IDENTIFIER} element={
                <TotalStatsReport
                  filters={combinedFilters}
                  advancedFilters={advancedFilterOptions}
                  columnSelections={columnsSelected}
                  page={page}
                  onPageCountChange={(count) => {
                    setPageCount(count)
                    setPage(1)
                  }}
                  isDownloading={isDownloadingReport}
                  onLoad={toggleLoading}
                  onDownload={() => toggleReportDownloadForm(true)}
                />
              } />
              <Route path={CAREER_SITE_REPORT_ROUTE_IDENTIFIER} element={
                <CareerSiteReport
                  lookFilters={lookFilters}
                  advancedFilters={advancedFilterOptions}
                  columnSelections={columnsSelected}
                  pinnedColumns={pinnedColumns}
                  page={page}
                  onPageCountChange={(count) => {
                    setPageCount(count)
                    setPage(1)
                  }}
                  isDownloading={isDownloadingReport}
                  onPinnedColumnsChange={setPinnedColumns}
                  onLoad={toggleLoading}
                  onDownload={() => toggleReportDownloadForm(true)}
                />
              } />
              <Route path={CRM_REPORT_ROUTE_IDENTIFIER} element={
                <CRMReport
                  lookFilters={lookFilters}
                  advancedFilters={advancedFilterOptions}
                  columnSelections={columnsSelected}
                  pinnedColumns={pinnedColumns}
                  page={page}
                  onPageCountChange={(count) => {
                    setPageCount(count)
                    setPage(1)
                  }}
                  isDownloading={isDownloadingReport}
                  onPinnedColumnsChange={setPinnedColumns}
                  onLoad={toggleLoading}
                  onDownload={() => toggleReportDownloadForm(true)}
                />
              } />
              <Route
                path={""}
                element={
                  <Nav to={`${CAMPAIGN_PERFORMANCE_REPORT_ROUTE}?${createSearchParams(Object.fromEntries([...searchParams])).toString()}`} />
                }
              />
              <Route path="*" element={<Navigate to="/404" />} />
            </Routes>
            {
              (!!selectedTab && !isConversionMetricsLoading) && (
                <Outlet />
              )
            }
          </WidgetContainer>
          {
            !isLoading && (
              <DownloadContainer>
                <PaginationTextContainer>
                  <p><strong>Note:&nbsp;</strong>Showing first 5000 records</p>
                </PaginationTextContainer>
                <PaginationContainer>
                  {
                    pageCount > 1 && (
                      <Pagination
                        currentPage={page}
                        pageCount={pageCount}
                        itemsPerPage={25}
                        onPageChange={setPage}
                      />
                    )
                  }
                  <Button
                    text={`${isDownloadingReport ? "Downloading" : "Download now"}`}
                    icon={isDownloadingReport ? "loading" : "download"}
                    type="submit"
                    className={`Report__button ${isDownloadingReport ? "loading-svg" : ""}`}
                    onClick={() => toggleReportDownloadForm(true)}
                  />
                </PaginationContainer>
              </DownloadContainer>
            )
          }
        </Content>)}
      {
        isColumnSelectionOpen && (
          <Modal position="center" className="ColumnSelectionModal" onClose={toggleColumnSelection}>
            <ColumnSelection
              dimensions={dimensions}
              metrics={conversionMetrics}
              selections={columnsSelected}
              onSubmit={handleColumnSelection}
              onClose={() => {
                toggleColumnSelection(false)
              }} />
          </Modal>
        )
      }
      {
        isReportDownloadFormOpen && (
          <Modal position="center" className="ColumnSelectionModal" onClose={toggleReportDownloadForm}>
            <ReportDownloadForm
              onSubmit={handleReportDownload}
              onClose={() => {
                toggleReportDownloadForm(false)
              }} />
          </Modal>
        )
      }
      {
        isTabDropdownOpen && (
          <TabMobile
            isOpen={isTabDropdownOpen}
            onClose={() => setIsTabDropdownOpen(false)}
          />
        )
      }
      {
        isColumnSelectionBottomModalOpen && (
          <BottomModal
            isOpen={isColumnSelectionBottomModalOpen}
            onClose={() => setIsColumnSelectionBottomModalOpen(false)}
          >
            <ColumnSelectionMobileView
              dimensions={dimensions}
              metrics={conversionMetrics}
              selections={columnsSelected}
              onSubmit={handleColumnSelection}
              onClose={() => setIsColumnSelectionBottomModalOpen(false)}
            />
          </BottomModal>
        )
      }
    </ReportsContainer >
  );
}

export default Reports;
