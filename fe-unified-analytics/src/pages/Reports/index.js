import React, { useState, useEffect, useMemo, useCallback, useRef } from 'react';
import {
  useSearchParams,
  Route,
  Routes,
  Outlet,
  Navigate,
  useLocation,
  useNavigate,
  Link
} from "react-router-dom";
import {
  parse,
  startOfWeek,
  startOfMonth,
  endOfMonth,
  endOfWeek,
} from "date-fns";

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
  TabListContainer,
  TabList,
  TabListItem,
  InfoContainer,
  Arrow,
  TabListItemTitleContainer,
  IconContainer,
  ButtonContainer,
  FiltersContainer,
  ButtonsDropdownContainer,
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
import ColumnSelectionMobileView from '../../components/ColumnSelectionMobileView';
import Button from '../../components/common/Button';
import SaveFilters from '../../components/SaveFilter';
import ScheduleReport from '../../components/ScheduleReport';
import { alert } from '../../components/common/Toast';

import {
  JOB_PERFORMANCE_REPORT_TITLE,
  CAMPAIGN_REPORT_TITLE,
  JOB_SPONSORSHIP_REPORT_TITLE,
  EXPANSIONS_REPORT_TITLE,
  EVENT_REPORT_TITLE,
  EXPANSIONS_VIEW,
  REPORTS_TABS,
  REPORTS_CONFIG_MAP,
  CAMPAIGN_PERFORMANCE_VIEW,
  JOB_PERFORMANCE_VIEW,
  TOTAL_STATS_REPORT_TITLE,
  TOTAL_STATS_VIEW
} from "../../constants/ReportsConstants"

import {
  LOOKER_FILTER_KEYS,
  DATE_OPTIONS,
  formatDate,
  DEVICE_SIZES_PX,
  LOOKER_USER_ID_KEY,
  EXCHANGE_VISIBILITY,
  MIXPANEL_ATTRIBUTES_KEY,
} from '../../constants/AppConstants';
import { parseFilterExpressions, searchHierarchyData } from "../../utils/helpers"
import {
  JOB_PERFORMANCE_REPORT_ROUTE_IDENTIFIER,
  CAMPAIGN_PERFORMANCE_REPORT_ROUTE_IDENTIFIER,
  JOB_SPONSORSHIP_REPORT_ROUTE_IDENTIFIER,
  EXPANSIONS_REPORT_ROUTE_IDENTIFIER,
  EVENT_REPORT_ROUTE_IDENTIFIER,
  TOTAL_STATS_REPORT_ROUTE_IDENTIFIER
} from '../../constants/AppRoutes';
import { getReportsDownloadUsingRunInlineQuery } from '../../services/apis';
import {
  parseMetrics,
  parseColumnSelected,
  getBaseAdvancedFilterOptions,
  getLookerFiltersFromParams,
  downloadCSV,
  getDimensionFilters,
  parseUTMTags
} from './helpers';
import {
  useFetchCampaignPerformanceMetrics,
  useFetchJobPerformanceMetrics,
  useFetchExpansionsMetrics,
  useFetchCIFFields,
  useFetchTotalStatsMetrics,
  useFetchUtmTags,
  useCreateReportQuery
} from "../../api/reports"
import { useScheduleReport, useFetchSchedules } from "../../api/schedules"
import {
  buildMetricPayload,
  parseLookerFiltersForMetrics,
  buildPayloadForDownload,
  buildUTMPayload,
  parseUTMLookerFilters
} from "./apiHelpers"

import Mixpanel from '../../services/MixPanel';
import { useCreateFilter, useEditFilter } from '../../api/filters';

const EVENT_SUGGESTION_TYPES = ["Device Type", "Publisher Name"]

const SAVE_FILTER_TITLE = "Save as new"
const UPDATE_FILTER_TITLE = "Save view"

const SAVE_FILTER_OPTIONS = [
  { name: "Update filter", title: UPDATE_FILTER_TITLE },
  { name: "Save filter as new", title: SAVE_FILTER_TITLE }
]

const SCHEDULE_DOWNLOAD_OPTIONS = [
  { name: "Schedule" },
  { name: "Download now" }
]

const Reports = ({
  embedUrl,
  hierarchyData,
  showPublisherFilter = true,
  viewMode,
  views,
  exchangeVisibility,
  lookerFilter,
}) => {
  let [searchParams, setSearchParams] = useSearchParams();
  let location = useLocation()
  const navigate = useNavigate();
  const [selectedTab, setSelectedTab] = useState("")
  const [selectedDate, setSelectedDate] = useState(null);
  const [isColumnSelectionOpen, toggleColumnSelection] = useState(false)
  const [columnSelections, setColumnSelections] = useState(null)
  const [advancedFilters, setAdvancedFilters] = useState([])
  const [lookFilters, setLookFilters] = useState(null)
  const [isLoading, toggleLoading] = useState(false);
  const [isDownloadingReport, setIsDownloadingReport] = useState(false)
  const [pinnedColumns, setPinnedColumns] = useState([])
  const [isTabDropdownOpen, setIsTabDropdownOpen] = useState(false);
  const [isColumnSelectionBottomModalOpen, setIsColumnSelectionBottomModalOpen] = useState(false);
  const [isInfoHovering, toggleHovering] = useState(false);
  const [hoverId, setHoverId] = useState("")
  const [isSaveFiltersModalOpen, toggleSaveFiltersModal] = useState(false)
  const [isScheduleModalOpen, toggleScheduleModal] = useState(false)
  const [isSaveOptionsOpen, toggleSaveOptions] = useState(false)
  const [saveFilterOption, setSaveFilterOption] = useState(SAVE_FILTER_OPTIONS[0])
  const [isScheduleDownloadOptionsOpen, toggleScheduleDownloadOptions] = useState(false)
  const [scheduleDownloadOption, setScheduleDownloadOption] = useState(SCHEDULE_DOWNLOAD_OPTIONS[0])
  const [filterToEdit, setFilterToEdit] = useState(null)
  const prevFilters = useRef(null);

  const { mutateAsync: createFilter, isLoading: isCreateFilterLoading } = useCreateFilter();
  const { mutateAsync: updateFilter, isLoading: isUpdateFilterLoading } = useEditFilter();
  const { mutateAsync: createQuery, isLoading: isCreateQueryLoading } = useCreateReportQuery();
  const { mutateAsync: scheduleReport, isLoading: isScheduleLoading } = useScheduleReport();

  const params = Object.fromEntries([...searchParams]);

  const {
    data: { data: schedules = [] } = {},
  } = useFetchSchedules({ user_id: localStorage.getItem(LOOKER_USER_ID_KEY) })

  const {
    data: { data: campaignMetrics = [] } = {},
    isLoading: isCampaignMetricsLoading,
  } = useFetchCampaignPerformanceMetrics(
    buildMetricPayload(lookFilters, CAMPAIGN_REPORT_TITLE),
    parseLookerFiltersForMetrics(lookFilters, CAMPAIGN_REPORT_TITLE)
  );

  const {
    data: { data: jobPerformanceMetrics = [] } = {},
    isLoading: isJobPerformanceMetricsLoading,
  } = useFetchJobPerformanceMetrics(
    buildMetricPayload(lookFilters, JOB_PERFORMANCE_REPORT_TITLE),
    parseLookerFiltersForMetrics(lookFilters, JOB_PERFORMANCE_REPORT_TITLE)
  );

  const {
    data: { data: expansionMetrics = [] } = {},
    isLoading: isexpansionMetricsLoading,
  } = useFetchExpansionsMetrics(
    buildMetricPayload(lookFilters, EXPANSIONS_REPORT_TITLE),
    parseLookerFiltersForMetrics(lookFilters, EXPANSIONS_REPORT_TITLE)
  );

  const {
    data: { data: totalStatsMetrics = [] } = {},
    isLoading: isTotalStatsMetricsLoading,
  } = useFetchTotalStatsMetrics(
    buildMetricPayload(lookFilters, TOTAL_STATS_REPORT_TITLE),
    parseLookerFiltersForMetrics(lookFilters, TOTAL_STATS_REPORT_TITLE)
  );

  const {
    data: utms,
  } = useFetchUtmTags(
    buildUTMPayload(lookFilters, selectedTab),
    parseUTMLookerFilters(lookFilters, selectedTab)
  );

  const {
    data: { data: { fields: cifFields } = {} } = {},
  } = useFetchCIFFields(Object.fromEntries([...searchParams])[LOOKER_FILTER_KEYS.CLIENT_ID]);

  const handleSaveFilter = async (payload) => {
    try {
      if (saveFilterOption.name === SAVE_FILTER_OPTIONS[0].name) {
        await updateFilter({
          payload: {
            ...filterToEdit,
            ...payload
          },
          filterId: filterToEdit?.filterId
        });
        alert("View updated successfully");
        toggleSaveFiltersModal(false);
      } else {
        const { data } = await createFilter({
          ...payload,
          dashboardId: selectedTab
        });
        alert("View created successfully");
        toggleSaveFiltersModal(false);
        setSearchParams({
          ...Object.fromEntries([...searchParams]),
          [LOOKER_FILTER_KEYS.FILTER_ID]: data?.filterId,
        });
      }
    } catch (error) {
      const { message } = error;
      console.error("Error when creating filter", message);
      alert("Error in creating view", "error");
    }
  }

  const onDateChange = (date, option) => {
    console.log("In date change reports", date);
    let toEndDate = date;
    if (option.key === "this week" || option.key === "this month") {
      const start =
        option.key === "this week"
          ? startOfWeek(new Date(), { weekStartsOn: 1 })
          : startOfMonth(new Date());
      const end =
        option.key === "this week"
          ? endOfWeek(new Date(), { weekStartsOn: 1 })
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
  };

  const handleColumnSelection = (columns) => {
    setColumnSelections(columns)
    toggleColumnSelection(false)
  }

  const handleFilterSelection = (filters) => {
    console.log("filter selection", { filters, advancedFilterOptions })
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
      console.log({ advancedFilters: final })
      return final
    })
  }

  useEffect(() => {
    if (hierarchyData) {
      if (
        (hierarchyData?.length === 1 ||
          exchangeVisibility === EXCHANGE_VISIBILITY.OPEN) &&
        hierarchyData?.[0]?.clients?.length === 1 &&
        lookerFilter?.[LOOKER_FILTER_KEYS.AGENCY_ID] === "" &&
        lookerFilter?.[LOOKER_FILTER_KEYS.CLIENT_ID] === ""
      ) {
        Mixpanel.trackEvent("Analytics Screen Opened", {
          [MIXPANEL_ATTRIBUTES_KEY.INSTANCE_NAME]: hierarchyData?.[0]?.name,
          [MIXPANEL_ATTRIBUTES_KEY.CLIENT_NAME]: hierarchyData?.[0]?.clients?.[0]?.name,
        });

        return;
      } else if (
        (hierarchyData?.length === 1 ||
          exchangeVisibility === EXCHANGE_VISIBILITY.OPEN) &&
        lookerFilter?.[LOOKER_FILTER_KEYS.AGENCY_ID] === ""
      ) {
        Mixpanel.trackEvent("Analytics Screen Opened", {
          [MIXPANEL_ATTRIBUTES_KEY.INSTANCE_NAME]: hierarchyData?.[0]?.name,
        });

        return;
      } else if (
        hierarchyData.length > 1 &&
        exchangeVisibility === EXCHANGE_VISIBILITY.NA
      ) {
        Mixpanel.trackEvent("Analytics Screen Opened", {});
        return;
      }
    }
  }, [
   hierarchyData
  ]);

  const UTMTags = useMemo(() => {
    if (!utms?.data?.length) return []
    return parseUTMTags(utms.data)
  }, [utms])

  const campaignMetricKeys = useMemo(() => {
    const parseKey = `${CAMPAIGN_PERFORMANCE_VIEW}.conversion_type`
    const typeKey = `${CAMPAIGN_PERFORMANCE_VIEW}.conversion`
    return parseMetrics(campaignMetrics, parseKey, typeKey, CAMPAIGN_REPORT_TITLE)
  }, [campaignMetrics])

  const jobPerformanceMetricKeys = useMemo(() => {
    const parseKey = `${JOB_PERFORMANCE_VIEW}.conversion_type`
    const typeKey = `${JOB_PERFORMANCE_VIEW}.conversion`
    return parseMetrics(jobPerformanceMetrics, parseKey, typeKey, JOB_PERFORMANCE_REPORT_TITLE)
  }, [jobPerformanceMetrics])

  const jobSponsorshipMetricKeys = useMemo(() => {
    return parseMetrics([], '', '', JOB_SPONSORSHIP_REPORT_TITLE)
  }, [])

  const expansionsMetricKeys = useMemo(() => {
    const parseKey = `${EXPANSIONS_VIEW}.conversion_type`
    const typeKey = `${EXPANSIONS_VIEW}.conversion`
    return parseMetrics(expansionMetrics, parseKey, typeKey, EXPANSIONS_REPORT_TITLE)
  }, [expansionMetrics])

  const eventMetricKeys = useMemo(() => {
    return parseMetrics([], '', '', EVENT_REPORT_TITLE)
  }, [])

  const totalStatsMetricKeys = useMemo(() => {
    const parseKey = `${TOTAL_STATS_VIEW}.conversion_type`
    const typeKey = `${TOTAL_STATS_VIEW}.conversion`
    return parseMetrics(totalStatsMetrics, parseKey, typeKey, TOTAL_STATS_REPORT_TITLE)
  }, [totalStatsMetrics])

  const getColumnMetrics = useCallback(() => {
    if (selectedTab === CAMPAIGN_REPORT_TITLE) return campaignMetricKeys;
    if (selectedTab === JOB_PERFORMANCE_REPORT_TITLE) return jobPerformanceMetricKeys;
    if (selectedTab === JOB_SPONSORSHIP_REPORT_TITLE) return jobSponsorshipMetricKeys;
    if (selectedTab === EXPANSIONS_REPORT_TITLE) return expansionsMetricKeys;
    if (selectedTab === EVENT_REPORT_TITLE) return eventMetricKeys;
    if (selectedTab === TOTAL_STATS_REPORT_TITLE) return totalStatsMetricKeys
    return campaignMetricKeys;
  }, [selectedTab, campaignMetricKeys, jobPerformanceMetricKeys, jobSponsorshipMetricKeys, expansionsMetricKeys, eventMetricKeys, totalStatsMetricKeys])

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
    if (showPublisherFilter) {
      return dimensions
    }
    return dimensions.filter(dimensionOption => dimensionOption.title.toLowerCase() !== 'publisher')
  }, [selectedTab, showPublisherFilter, cifFields, UTMTags])

  const columnsSelected = useMemo(() => {
    const metricKeys = getColumnMetrics()

    if (!metricKeys?.length) return columnSelections
    if (!dimensions?.length) return columnSelections
    const metrics = []
    const defaultMetrics = REPORTS_CONFIG_MAP[selectedTab].DEFAULT_COLUMNS.metrics

    if (!columnSelections) {
      metricKeys.forEach(item => {
        const section = defaultMetrics.some(metric => item.options.some(opt => opt.name === metric.name))
        if (section) {
          const options = item.options.filter(option => defaultMetrics.some(t => t.name === option.name))
          metrics.push({ ...item, options })
        }
      })
      const defaultDimensions = REPORTS_CONFIG_MAP[selectedTab].DEFAULT_COLUMNS.dimensions
        .filter(item => item.title.toLocaleLowerCase().startsWith("publisher") ? showPublisherFilter : true)

      return {
        dimensions: defaultDimensions,
        metrics
      }
    }
    const selectedDimensions = parseColumnSelected(dimensions, columnSelections, "dimensions")
    const selectedMetrics = parseColumnSelected(metricKeys, columnSelections, "metrics")
    return {
      dimensions: selectedDimensions,
      metrics: selectedMetrics
    }
  }, [columnSelections, selectedTab, dimensions, getColumnMetrics, showPublisherFilter])

  const colselections = useMemo(() => {
    if (!columnsSelected) return null
    const selectedDimensions = columnsSelected?.dimensions
    const selectedMetrics = columnsSelected.metrics.flatMap(item => item.options.map(i => ({ ...i })))
    return {
      dimensions: selectedDimensions,
      metrics: selectedMetrics
    }
  }, [columnsSelected])

  const advancedFilterOptions = useMemo(() => {
    if (!selectedTab) return []

    const cifs = Object.entries(cifFields || {})
    let jobFilters = [
      ...getBaseAdvancedFilterOptions(showPublisherFilter, selectedTab).map(item => ({ ...item, key: item.name, filter: item.field, parseKey: item.name }))
    ]
    const config = REPORTS_CONFIG_MAP[selectedTab]
    if (!config.ADDITIONAL_ADVANCED_FILTERS || !dimensions?.length) {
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
        ...getDimensionFilters(config.DIMENSIONS, selectedTab === EVENT_REPORT_TITLE ? 0 : 3, showPublisherFilter).filter(item => item.field !== 'ip_report.expanded_job_ref_number').map(item => ({
          ...item,
          key: item.name,
          filter: item.field,
          parseKey: item.name,
          suggestionsEnabled: selectedTab === EVENT_REPORT_TITLE ? EVENT_SUGGESTION_TYPES.includes(item.name) : true
        }))
      ]
    }
    if (!!cifs?.length) {
      jobFilters = [
        ...jobFilters,
        ...dimensions[config.JOB_ADDITIONAL_NODE_INDEX]?.options?.map(item => ({
          ...item,
          enabled: true,
          field: item.key,
          filter: item.key,
          parseKey: item.name,
          suggestionsEnabled: true
        })) || [],
      ]
      jobFilters = jobFilters.filter(
        (jobFilter) => jobFilter.field !== "ip_report.event_timestamp_time"
      );
    }

    return jobFilters
  }, [showPublisherFilter, dimensions, cifFields, selectedTab, UTMTags])

  useEffect(() => {
    const params = Object.fromEntries([...searchParams]);
    console.log("Search params in reports", params)
    const filters = getLookerFiltersFromParams({ filters: params, type: selectedTab })
    const {
      [LOOKER_FILTER_KEYS.AGENCY_ID]: agencyId,
      [LOOKER_FILTER_KEYS.CLIENT_ID]: clientId,
      [LOOKER_FILTER_KEYS.CAMPAIGN_ID]: campaignId,
      [LOOKER_FILTER_KEYS.JOB_GROUP_ID]: jobGroupId,
      [LOOKER_FILTER_KEYS.DATE]: date,
    } = params || {};
    const prev = prevFilters.current;
    const shouldClear =
      agencyId !== prev?.[LOOKER_FILTER_KEYS.AGENCY_ID] ||
      clientId !== prev?.[LOOKER_FILTER_KEYS.CLIENT_ID] ||
      campaignId !== prev?.[LOOKER_FILTER_KEYS.CAMPAIGN_ID] ||
      jobGroupId !== prev?.[LOOKER_FILTER_KEYS.JOB_GROUP_ID] ||
      selectedTab !== prev?.selectedTab;
    if (shouldClear) {
      setAdvancedFilters([]);
      setLookFilters(filters)
    } else {
      setLookFilters(lf => ({ ...lf, ...filters }))
    }
    prevFilters.current = { ...params, selectedTab };
    if (date) {
      if (selectedDate) return
      const [d1, d2] = date.split(" to ");
      const start = parse(d1?.split(" ")[0], "yyyy-MM-dd", new Date());
      const end = parse(d2?.split(" ")[0], "yyyy-MM-dd", new Date());
      setSelectedDate([start, end]);
    } else {
      setSelectedDate(null)
    }
  }, [searchParams, selectedTab, selectedDate]);

  useEffect(() => {
    const tab = REPORTS_TABS.find(item => item.route === location.pathname)
    const toSet = tab?.title || CAMPAIGN_REPORT_TITLE
    setSelectedTab(toSet)
    if (
      toSet === JOB_PERFORMANCE_REPORT_TITLE
      || toSet === EXPANSIONS_REPORT_TITLE
      || toSet === EVENT_REPORT_TITLE
      || toSet === TOTAL_STATS_REPORT_TITLE
    ) {
      const params = Object.fromEntries([...searchParams]);
      const {
        [LOOKER_FILTER_KEYS.AGENCY_ID]: agencyId = "",
        [LOOKER_FILTER_KEYS.CLIENT_ID]: clientId = "",
      } = params || {};
      if (!(agencyId && clientId)) {
        navigate({
          pathname: `${CAMPAIGN_PERFORMANCE_REPORT_ROUTE_IDENTIFIER}`,
          search: new URLSearchParams(Object.fromEntries([...searchParams])).toString()
        });
      }
    }
  }, [location.pathname, searchParams, navigate])

  useEffect(() => {
    setColumnSelections(null)
  }, [selectedTab])

  useEffect(() => {
    if (location?.state && !!advancedFilterOptions) {
      const opt = advancedFilterOptions.find(item => item.name === location.state.key)
      if (!!opt) {
        setLookFilters(lf => ({
          ...lf,
          ...{ [opt.field]: location.state.value }
        }))
        setAdvancedFilters(af => [
          ...af,
          ...[location.state]
        ])
      }
    }
  }, [location?.state, advancedFilterOptions])

  const getColumnNamesList = (columns) => {
    const dimensions = [...columns.dimensions].flatMap(item => item.options.map(opt => opt.name))
    const metrics = [...columns.metrics].map(item => item.name)
    const combined = [...dimensions, ...metrics]
    return combined
  }

  const getColumnNamesFromReport = (colselections, selectedTab) => {
    const config = REPORTS_CONFIG_MAP[selectedTab]
    const columnNamesList = getColumnNamesList(colselections, [...config.ADDITIONAL_FIELDS_IN_API, ...config.ADDITIONAL_FIELDS_IN_DOWNLOAD])
    return columnNamesList;
  }

  const handleReportDownload = async () => {
    try {
      if (!selectedTab) {
        return;
      }
      setIsDownloadingReport(true);
      console.log('Detailed Report Downloaded', selectedTab, advancedFilters, getColumnNamesFromReport(colselections, selectedTab))
      const payload = buildPayloadForDownload(lookFilters, colselections, selectedTab, advancedFilterOptions)
      const response = await getReportsDownloadUsingRunInlineQuery(payload);
      downloadCSV(response.data, selectedTab);
      setIsDownloadingReport(false);
      Mixpanel.trackEvent("Detailed Report Downloaded", {
        "Report Type": selectedTab,
        Filters: advancedFilters,
        Columns: getColumnNamesFromReport(colselections, selectedTab),
      });
    } catch (error) {
      setIsDownloadingReport(false);
    }
  };

  const handleSchedule = async (payload) => {
    try {
      if (!!payload) {
        let { once, filters_string, ...body } = payload
        const downloadPayload = buildPayloadForDownload(lookFilters, colselections, selectedTab, advancedFilterOptions)
        const queryRes = await createQuery(downloadPayload)
        if (!!queryRes?.data) {
          body = { ...body, query_id: queryRes?.data?.id }
          await scheduleReport({ payload: body, type: once ? "once" : "" })
        }
        alert("Report scheduled successfully")
        toggleScheduleModal(false)
      }
    } catch (e) {
      console.log("Error when scheduling", e)
      alert("Report schedule failed", "error")
    }
  }

  const isClientReportsDisabled = (() => {
    const params = Object.fromEntries([...searchParams]);
    const {
      [LOOKER_FILTER_KEYS.AGENCY_ID]: agencyId = "",
      [LOOKER_FILTER_KEYS.CLIENT_ID]: clientId = "",
    } = params || {};
    return !(agencyId && clientId)
  })();

  const columnSelectionEnabled = selectedTab !== JOB_SPONSORSHIP_REPORT_TITLE;

  const tabOptions = REPORTS_TABS
    .filter(item => ((item.title === TOTAL_STATS_REPORT_TITLE) && (showPublisherFilter === false)) ? false : true)
    .map(item => !!item.disabledText ? { ...item, disabled: isClientReportsDisabled } : item)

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

  const checkFilterUniqueness = (name) => {
    return views?.some(item => item.name === name)
  }

  const checkScheduleUniqueness = (name) => {
    return schedules?.some(item => item.name === name)
  }

  const selection = searchHierarchyData(hierarchyData, Object.fromEntries([...searchParams]))

  const isMobile = window.innerWidth <= DEVICE_SIZES_PX.MOBILE

  if (!embedUrl) return null;

  return (
    <ReportsContainer>
      <TabContainer>
        <Tab
          options={
            tabOptions
          }
          selected={selectedTab}
          onTabChange={setSelectedTab}
        />
      </TabContainer>
      <TabDropdownContainer>
        <TabDropdownButton onClick={handleTabDropdownOpen}>
          <TabDropdownButtonText>{selectedTab}</TabDropdownButtonText> <Icon name="chevron-down" />{" "}
        </TabDropdownButton>
      </TabDropdownContainer>
      <Content>
        <FilterContainer>
          <LeftFilters>
            <AdvancedFilters
              filters={advancedFilterOptions}
              hierarchyData={hierarchyData}
              onChange={handleFilterSelection}
              showPublisherFilter={showPublisherFilter}
              value={advancedFilters}
              disabled={isLoading}
              className="AdvancedFilters_Reports"
            />
            <MobileFiltersContainer viewMode={viewMode}>
              {
                !!viewMode && (
                  <ButtonContainer>
                    {
                      viewMode === "new" && (
                        <Button
                          text={SAVE_FILTER_OPTIONS[1].name}
                          className="Report__button"
                          onClick={() => {
                            setSaveFilterOption(SAVE_FILTER_OPTIONS[1])
                            toggleSaveFiltersModal(true);
                          }}
                        />
                      )
                    }
                    {
                      viewMode === "update" && (
                        <>
                          <Button
                            text="Save filter"
                            className="Report__button"
                            onClick={() => {
                              toggleSaveFiltersModal(true);
                              if (saveFilterOption?.title === SAVE_FILTER_OPTIONS[0].title) {
                                const toEdit = views?.find(item => item.filterId === Object.fromEntries([...searchParams])[LOOKER_FILTER_KEYS.FILTER_ID])
                                setFilterToEdit(toEdit)
                              } else {
                                setFilterToEdit(null)
                              }
                            }}
                          />
                          <Button
                            icon="arrow-down-solid"
                            className="Report__button"
                            onClick={() => {
                              toggleSaveOptions(!isSaveOptionsOpen);
                            }}
                          />
                          {
                            isSaveOptionsOpen && (
                              <ButtonsDropdownContainer>
                                {
                                  SAVE_FILTER_OPTIONS.map(opt => (
                                    <Button
                                      text={opt.name}
                                      className="Report__button"
                                      onClick={() => {
                                        setSaveFilterOption(opt)
                                        toggleSaveOptions(false)
                                        toggleSaveFiltersModal(true);
                                        if (opt?.title === SAVE_FILTER_OPTIONS[0].title) {
                                          const toEdit = views?.find(item => item.filterId === Object.fromEntries([...searchParams])[LOOKER_FILTER_KEYS.FILTER_ID])
                                          setFilterToEdit(toEdit)
                                        } else {
                                          setFilterToEdit(null)
                                        }
                                      }}
                                    />
                                  ))
                                }
                              </ButtonsDropdownContainer>
                            )
                          }
                        </>
                      )
                    }
                  </ButtonContainer>
                )
              }
              <ButtonContainer>
                <Button
                  text="Download and schedule"
                  icon={scheduleDownloadOption?.name === SCHEDULE_DOWNLOAD_OPTIONS[1].name ? (isDownloadingReport ? "loading" : "download") : ""}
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
                            text={opt.name}
                            type="submit"
                            className="Report__button"
                            onClick={() => {
                              if (opt.name === SCHEDULE_DOWNLOAD_OPTIONS[0].name) {
                                toggleScheduleModal(true)
                              } else {
                                handleReportDownload()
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
              {
                !!viewMode && (
                  <ButtonContainer>
                    {
                      viewMode === "new" && (
                        <Button
                          text={SAVE_FILTER_OPTIONS[1].name}
                          className="Report__button"
                          onClick={() => {
                            setSaveFilterOption(SAVE_FILTER_OPTIONS[1])
                            toggleSaveFiltersModal(true);
                          }}
                        />
                      )
                    }
                    {
                      viewMode === "update" && (
                        <>
                          <Button
                            text="Save filter"
                            className="Report__button"
                            onClick={() => {
                              toggleSaveOptions(!isSaveOptionsOpen)
                            }}
                          />
                          <Button
                            icon="arrow-down-solid"
                            className="Report__button Report__button_dropdown"
                            onClick={() => {
                              toggleSaveOptions(!isSaveOptionsOpen);
                            }}
                          />
                          {
                            isSaveOptionsOpen && (
                              <ButtonsDropdownContainer>
                                {
                                  SAVE_FILTER_OPTIONS.map(opt => (
                                    <Button
                                      text={opt.name}
                                      className="Report__button"
                                      onClick={() => {
                                        setSaveFilterOption(opt)
                                        toggleSaveOptions(false)
                                        toggleSaveFiltersModal(true);
                                        if (opt?.title === SAVE_FILTER_OPTIONS[0].title) {
                                          const toEdit = views?.find(item => item.filterId === Object.fromEntries([...searchParams])[LOOKER_FILTER_KEYS.FILTER_ID])
                                          setFilterToEdit(toEdit)
                                        } else {
                                          setFilterToEdit(null)
                                        }
                                      }}
                                    />
                                  ))
                                }
                              </ButtonsDropdownContainer>
                            )
                          }
                        </>
                      )
                    }
                  </ButtonContainer>
                )
              }
              <Button
                text="Schedule"
                type="submit"
                className="Report__button"
                onClick={() => {
                  toggleScheduleModal(true)
                }}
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
                window.innerWidth <= DEVICE_SIZES_PX.MOBILE ? handleColumnSelectionBottomModalOpen() : toggleColumnSelection(!isColumnSelectionOpen)
              }}
                disabled={isLoading}
              >
                <Icon name="column" />
                <span>Select columns</span>
              </SelectColumnButton>
            }
          </RightFilters>
        </FilterContainer>
        <WidgetContainer>
          <Routes>
            <Route path={CAMPAIGN_PERFORMANCE_REPORT_ROUTE_IDENTIFIER} element={
              <CampaignPerformanceReport
                lookFilters={lookFilters}
                advancedFilters={advancedFilterOptions}
                columnSelections={colselections}
                pinnedColumns={pinnedColumns}
                isDownloading={isDownloadingReport}
                onPinnedColumnsChange={setPinnedColumns}
                onLoad={toggleLoading}
                onDownload={handleReportDownload}
              />
            } />
            <Route path={JOB_PERFORMANCE_REPORT_ROUTE_IDENTIFIER} element={
              <JobPerformanceReport
                lookFilters={lookFilters}
                advancedFilters={advancedFilterOptions}
                columnSelections={colselections}
                pinnedColumns={pinnedColumns}
                isDownloading={isDownloadingReport}
                onPinnedColumnsChange={setPinnedColumns}
                onLoad={toggleLoading}
                onDownload={handleReportDownload}
              />
            } />
            <Route path={JOB_SPONSORSHIP_REPORT_ROUTE_IDENTIFIER} element={
              <JobSponsorshipReport
                lookFilters={lookFilters}
                advancedFilters={advancedFilterOptions}
                columnSelections={colselections}
                pinnedColumns={pinnedColumns}
                isDownloading={isDownloadingReport}
                onPinnedColumnsChange={setPinnedColumns}
                onLoad={toggleLoading}
                onDownload={handleReportDownload}
              />
            } />
            <Route path={EXPANSIONS_REPORT_ROUTE_IDENTIFIER} element={
              <Expansions
                lookFilters={lookFilters}
                advancedFilters={advancedFilterOptions}
                columnSelections={colselections}
                pinnedColumns={pinnedColumns}
                isDownloading={isDownloadingReport}
                onPinnedColumnsChange={setPinnedColumns}
                onLoad={toggleLoading}
                onDownload={handleReportDownload}
              />
            } />
            <Route path={EVENT_REPORT_ROUTE_IDENTIFIER} element={
              <EventReport
                lookFilters={lookFilters}
                advancedFilters={advancedFilterOptions}
                columnSelections={colselections}
                pinnedColumns={pinnedColumns}
                isDownloading={isDownloadingReport}
                onPinnedColumnsChange={setPinnedColumns}
                onLoad={toggleLoading}
                onDownload={handleReportDownload}
              />
            } />
            <Route path={TOTAL_STATS_REPORT_ROUTE_IDENTIFIER} element={
              <TotalStatsReport
                lookFilters={lookFilters}
                advancedFilters={advancedFilterOptions}
                columnSelections={colselections}
                pinnedColumns={pinnedColumns}
                isDownloading={isDownloadingReport}
                onPinnedColumnsChange={setPinnedColumns}
                onLoad={toggleLoading}
                onDownload={handleReportDownload}
              />
            } />
            <Route
              path="/"
              exact
              element={
                <Navigate
                  to={{
                    pathname: `${CAMPAIGN_PERFORMANCE_REPORT_ROUTE_IDENTIFIER}`,
                    search: new URLSearchParams(
                      Object.fromEntries([...searchParams])
                    ).toString(),
                  }}
                />
              }
            />
            <Route path="*" element={<Navigate to="/404" />}
            />
          </Routes>
          {
            ((
              selectedTab === CAMPAIGN_REPORT_TITLE && !isCampaignMetricsLoading)
              || (selectedTab === JOB_PERFORMANCE_REPORT_TITLE && !isJobPerformanceMetricsLoading)
              || (selectedTab === EXPANSIONS_REPORT_TITLE && !isexpansionMetricsLoading)
              || (selectedTab === TOTAL_STATS_REPORT_TITLE && !isTotalStatsMetricsLoading)
            ) && (
              <Outlet />
            )
          }
        </WidgetContainer>
        {
          !isLoading && (
            <DownloadContainer>
              <Button
                text={`${isDownloadingReport ? "Downloading" : "Download now"}`}
                icon={isDownloadingReport ? "loading" : "download"}
                type="submit"
                className={`Report__button ${isDownloadingReport ? "loading-svg" : ""}`}
                onClick={handleReportDownload}
              />
            </DownloadContainer>
          )
        }
      </Content>
      {
        isColumnSelectionOpen && (
          <Modal position="center" className="ColumnSelectionModal" onClose={toggleColumnSelection}>
            <ColumnSelection
              dimensions={dimensions}
              metrics={getColumnMetrics()}
              selections={columnsSelected}
              onSubmit={handleColumnSelection}
              onClose={() => {
                toggleColumnSelection(false)
              }} />
          </Modal>
        )
      }
      {isTabDropdownOpen && (
        <BottomModal
          isOpen={isTabDropdownOpen}
          onClose={handleTabDropdownModalClose}
          style={{ height: "auto" }}
        >
          <TabListContainer>
            <TabList>
              {tabOptions.map((tabOption) => (
                <Link
                  to={{
                    pathname: tabOption.redirect,
                    search: new URLSearchParams(
                      Object.fromEntries([...searchParams])
                    ).toString(),
                  }}
                  key={JSON.stringify(tabOption)}
                  onClick={(e) => {
                    if (tabOption?.disabled) {
                      e.preventDefault();
                    }
                  }}
                  style={{ textDecoration: "none" }}
                >
                  <TabListItem
                    isSelected={selectedTab === tabOption.title}
                    isDisabled={!!tabOption.disabled}
                    onClick={() => {
                      setSelectedTab(tabOption.title);
                      setIsTabDropdownOpen(false);
                    }}
                  >
                    <TabListItemTitleContainer>
                      <span>{tabOption.title}</span>
                      {!!tabOption.disabled && (
                        <IconContainer
                          onClick={() => {
                            toggleHovering(true);
                            setHoverId(tabOption.title);
                          }}
                          onMouseLeave={() => {
                            setHoverId(tabOption.title);
                            toggleHovering(false);
                          }}
                        >
                          <Icon name="info" style={{ marginLeft: "0.25rem" }} />
                          {isInfoHovering && hoverId === tabOption.title && (
                            <>
                              <InfoContainer>
                                {tabOption.disabledText}
                              </InfoContainer>
                              <Arrow />
                            </>
                          )}
                        </IconContainer>
                      )}
                    </TabListItemTitleContainer>
                    {selectedTab === tabOption.title && (
                      <Icon name="checked-blue" />
                    )}
                  </TabListItem>
                </Link>
              ))}
            </TabList>
          </TabListContainer>
        </BottomModal>
      )}
      {isColumnSelectionBottomModalOpen && (
        <BottomModal
          isOpen={isColumnSelectionBottomModalOpen}
          onClose={handleColumnSelectionBottomModalClose}
        >
          <ColumnSelectionMobileView
            dimensions={dimensions}
            metrics={getColumnMetrics()}
            selections={columnsSelected}
            onSubmit={handleColumnSelection}
            onClose={() => {
              handleColumnSelectionBottomModalClose();
            }}
          />
        </BottomModal>
      )}
      {
        isSaveFiltersModalOpen && (
          isMobile ? <BottomModal isOpen onClose={() => toggleSaveFiltersModal(false)} style={{ height: "auto" }}>
            <SaveFilters
              type="reports"
              title={saveFilterOption?.title}
              selection={selection}
              filter={filterToEdit}
              checkUniqueness={checkFilterUniqueness}
              isLoading={isCreateFilterLoading || isUpdateFilterLoading}
              onSubmit={handleSaveFilter}
              onClose={() => toggleSaveFiltersModal(false)}
            />
          </BottomModal> :
            <Modal position="center" className="SaveFilterModal" onClose={() => toggleSaveFiltersModal(false)}>
              <SaveFilters
                type="reports"
                title={saveFilterOption?.title}
                selection={selection}
                filter={filterToEdit}
                checkUniqueness={checkFilterUniqueness}
                isLoading={isCreateFilterLoading || isUpdateFilterLoading}
                onSubmit={handleSaveFilter}
                onClose={() => toggleSaveFiltersModal(false)}
              />
            </Modal>
        )
      }
      {
        isScheduleModalOpen && (
          isMobile ? <BottomModal isOpen onClose={() => toggleScheduleModal(false)} style={{ height: "auto" }}>
            <ScheduleReport
              type="report"
              selection={selection}
              checkUniqueness={checkScheduleUniqueness}
              isLoading={isScheduleLoading || isCreateQueryLoading}
              onClose={() => toggleScheduleModal(false)}
              onSubmit={handleSchedule}
            />
          </BottomModal> :
            <Modal position="center" className="SaveFilterModal" onClose={() => toggleScheduleModal(false)}>
              <ScheduleReport
                type="report"
                selection={selection}
                checkUniqueness={checkScheduleUniqueness}
                isLoading={isScheduleLoading || isCreateQueryLoading}
                onClose={() => toggleScheduleModal(false)}
                onSubmit={handleSchedule}
              />
            </Modal>
        )
      }
    </ReportsContainer >
  );
}

export default Reports;
