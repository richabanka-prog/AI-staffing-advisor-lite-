import React, { useState, useEffect, useMemo } from 'react';
import * as XLSX from 'xlsx';

import { useSearchParams, Route, Routes, Outlet, Navigate, useLocation, useNavigate } from "react-router-dom";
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
  Button,
  Content,
  WidgetContainer,
  TabContainer,
  DownloadReport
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

import {
  PERFORMANCE_REPORTS_DIMENSION_OPTIONS,
  JOB_PERFORMANCE_REPORTS_DIMENSION_OPTIONS,
  CAMPAIGN_PERFORMANCE_GLOBAL_FILTERS,
  JOB_PERFORMANCE_GLOBAL_FILTERS,
  CAMPAIGN_PERFORMANCE_COLUMN_DEFAULTS,
  JOB_PERFORMANCE_COLUMN_DEFAULTS,
  JOB_SPONSORSHIP_GLOBAL_FILTERS,
  REPORT_TITLE,
  REPORT_TYPE,
  CAMPAIGN_REPORT_TYPE,
  JOB_PERFORMANCE_REPORT_TYPE,
  JOB_SPONSORSHIP_REPORT_TYPE,
  JOB_PERFORMANCE_REPORT_TITLE,
  CAMPAIGN_REPORT_TITLE,
  JOB_SPONSORSHIP_REPORT_TITLE,
  EXPANSIONS_REPORT_TYPE,
  EXPANSIONS_REPORT_TITLE,
  EXPANSIONS_GLOBAL_FILTERS,
  EXPANSIONS_REPORTS_DIMENSION_OPTIONS,
  EXPANSIONS_COLUMN_DEFAULTS,
  EVENT_REPORT_TYPE,
  EVENT_REPORT_TITLE,
  EVENT_REPORTS_DIMENSION_OPTIONS,
  EVENT_VIEW,
  EVENT_GLOBAL_FILTERS,
  EVENT_COLUMN_DEFAULTS,
} from "../../constants/ReportsConstants"

import {
  LOOKER_FILTER_KEYS,
  DATE_OPTIONS,
  PERFORMANCE_REPORT_ADVANCED_FILTERS,
  JOB_PERFORMANCE_REPORT_ADVANCED_FILTERS,
  formatDate,
  JOB_SPONSORSHIP_REPORT_ADVANCED_FILTERS,
  EXPANSIONS_REPORT_ADVANCED_FILTERS,
  EVENT_REPORT_ADVANCED_FILTERS
} from '../../constants/AppConstants';
import { parseFilterExpressions } from "../../utils/helpers"
import {
  JOB_PERFORMANCE_REPORT_ROUTE,
  JOB_PERFORMANCE_REPORT_ROUTE_IDENTIFIER,
  PERFORMANCE_REPORT_ROUTE,
  PERFORMANCE_REPORT_ROUTE_IDENTIFIER,
  JOB_SPONSORSHIP_REPORT_ROUTE,
  JOB_SPONSORSHIP_REPORT_ROUTE_IDENTIFIER,
  EXPANSIONS_REPORT_ROUTE_IDENTIFIER,
  EXPANSIONS_REPORT_ROUTE,
  EVENT_REPORT_ROUTE,
  EVENT_REPORT_ROUTE_IDENTIFIER
} from '../../constants/AppRoutes';
import { getReportsDownloadUsingRunInlineQuery } from '../../services/apis';
import {
  buildMetricPayload,
  parseMetrics,
  getCurrentFormattedDate,
  parseLookerFilters,
  buildPayloadForDownload,
  parseColumnSelected
} from './helpers';
import {
  useFetchCampaignPerformanceMetrics,
  useFetchJobPerformanceMetrics,
  useFetchExpansionsMetrics,
  useFetchCIFFields
} from "../../api/reports"

const JOB_PERFORMANCE_REPORT_DISABLED_TEXT = "Select the instance and client to enable the job performance report"
const EVENT_REPORT_DISABLED_TEXT = "Select the instance and client to enable the event report"

const TABS = [
  { id: 2, title: REPORT_TITLE.CAMPAIGN, reportType: CAMPAIGN_REPORT_TYPE, redirect: PERFORMANCE_REPORT_ROUTE_IDENTIFIER, route: PERFORMANCE_REPORT_ROUTE, dimensions: PERFORMANCE_REPORTS_DIMENSION_OPTIONS, disabled: false },
  { id: 1, title: REPORT_TITLE.JOB_PERFORMANCE, reportType: JOB_PERFORMANCE_REPORT_TYPE, redirect: JOB_PERFORMANCE_REPORT_ROUTE_IDENTIFIER, route: JOB_PERFORMANCE_REPORT_ROUTE, dimensions: JOB_PERFORMANCE_REPORTS_DIMENSION_OPTIONS, disabledText: JOB_PERFORMANCE_REPORT_DISABLED_TEXT },
  { id: 3, title: REPORT_TITLE.JOB_SPONSORSHIP, reportType: JOB_SPONSORSHIP_REPORT_TYPE, redirect: JOB_SPONSORSHIP_REPORT_ROUTE_IDENTIFIER, route: JOB_SPONSORSHIP_REPORT_ROUTE},
  { id: 4, title: REPORT_TITLE.EXPANSIONS, reportType: EXPANSIONS_REPORT_TYPE, redirect: EXPANSIONS_REPORT_ROUTE_IDENTIFIER, route: EXPANSIONS_REPORT_ROUTE, dimensions: EXPANSIONS_REPORTS_DIMENSION_OPTIONS },
  { id: 5, title: REPORT_TITLE.EVENT, reportType: EVENT_REPORT_TYPE, redirect: EVENT_REPORT_ROUTE_IDENTIFIER, route: EVENT_REPORT_ROUTE,  dimensions: EVENT_REPORTS_DIMENSION_OPTIONS, disabledText: EVENT_REPORT_DISABLED_TEXT},
]

const getAdvancedFilterOptions = (showPublisherFilter, type = CAMPAIGN_REPORT_TYPE) => {
  if (type === CAMPAIGN_REPORT_TYPE) {
    return [
      { id: 1, name: "Campaign name", enabled: true, field: "campaign_info.campaign_name" },
      { id: 2, name: "Job group name", enabled: true, field: "jg_info.job_group_name" },
      { id: 3, name: "Publisher name", enabled: showPublisherFilter, field: "entity_performance.publisher_name" },
      { id: 4, name: "Publisher type", enabled: showPublisherFilter, field: "entity_performance.publisher_bid_type" },
    ]
  } else if (type === JOB_PERFORMANCE_REPORT_TYPE) {
    return [
      { id: 1, name: "Campaign name", enabled: true, field: "campaign_info.campaign_name" },
      { id: 2, name: "Job group name", enabled: true, field: "jg_info.job_group_name" },
      { id: 3, name: "Publisher name", enabled: showPublisherFilter, field: "job_performance.publisher_name" },
      { id: 4, name: "Publisher type", enabled: showPublisherFilter, field: "job_performance.publisher_bid_type" },
      { id: 5, name: "Expansions", enabled: showPublisherFilter, field: "job_performance.is_job_expanded" },
    ]
  } else if (type === JOB_SPONSORSHIP_REPORT_TYPE) {
    return [
      { id: 1, name: "Campaign name", enabled: true, field: "campaign_info.campaign_name" },
      { id: 2, name: "Job group name", enabled: true, field: "jg_info.job_group_name" },
    ]
  } else if (type === EXPANSIONS_REPORT_TYPE) {
    return [
      { id: 1, name: "Campaign name", enabled: true, field: "campaign_info.campaign_name" },
      { id: 2, name: "Job group name", enabled: true, field: "jg_info.job_group_name" },
      { id: 3, name: "Publisher name", enabled: showPublisherFilter, field: "expansion_report.publisher_name" },
      { id: 4, name: "Publisher type", enabled: showPublisherFilter, field: "expansion_report.publisher_bid_type" },
    ]
  } else if (type === EVENT_REPORT_TYPE) {
    return [
      { id: 1, name: "Campaign name", enabled: true, field: "campaign_info.campaign_name" },
      { id: 2, name: "Job group name", enabled: true, field: "jg_info.job_group_name" },
      { id: 3, name: "Publisher name", enabled: showPublisherFilter, field: `${EVENT_VIEW}.publisher_name` },
      { id: 4, name: "Publisher type", enabled: showPublisherFilter, field: `${EVENT_VIEW}.publisher_bid_type` },
    ]
  }
}

const getJobFields = (options) => [
  ...options
    .slice(0, 3)
    .flatMap(item => item.options)
    .map(item => ({ id: JSON.stringify(item), name: item.name, enabled: true, field: item.key }))
]

const getEventFields = (options) => [
  ...options
    .flatMap(item => item.options)
    .map(item => ({ id: JSON.stringify(item), name: item.name, enabled: true, field: item.key }))
]

const Reports = ({
  embedUrl,
  hierarchyData,
  showPublisherFilter = true,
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
  const [parseType, setParseType] = useState(CAMPAIGN_REPORT_TYPE);

  const {
    data: { data: campaignMetrics = [] } = {},
    isLoading: isCampaignMetricsLoading,
  } = useFetchCampaignPerformanceMetrics(
    buildMetricPayload(lookFilters, CAMPAIGN_REPORT_TYPE, REPORT_TYPE[selectedTab]),
    parseLookerFilters(lookFilters, REPORT_TYPE[selectedTab])
  );

  const {
    data: { data: jobPerformanceMetrics = [] } = {},
    isLoading: isJobPerformanceMetricsLoading,
  } = useFetchJobPerformanceMetrics(
    buildMetricPayload(lookFilters, JOB_PERFORMANCE_REPORT_TYPE, parseType),
    parseLookerFilters(lookFilters, REPORT_TYPE[selectedTab])
  );

  const {
    data: { data: expansionMetrics = [] } = {},
    isLoading: isexpansionMetricsLoading,
  } = useFetchExpansionsMetrics(
    buildMetricPayload(lookFilters, EXPANSIONS_REPORT_TYPE, parseType),
    parseLookerFilters(lookFilters, REPORT_TYPE[selectedTab])
  );

  const {
    data: { data: { fields: cifFields } = {} } = {},
  } = useFetchCIFFields(Object.fromEntries([...searchParams])[LOOKER_FILTER_KEYS.CLIENT_ID]);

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
    console.log({ columns })
    setColumnSelections(columns)
    toggleColumnSelection(false)
  }

  const handleFilterSelection = (filters) => {
    console.log("filter selection", { filters })
    setAdvancedFilters(filters)
    let filterKeyMap = null
    switch (selectedTab) {
      case CAMPAIGN_REPORT_TITLE:
        filterKeyMap = PERFORMANCE_REPORT_ADVANCED_FILTERS
        break;

      case JOB_PERFORMANCE_REPORT_TITLE:
        filterKeyMap = [
          ...JOB_PERFORMANCE_REPORT_ADVANCED_FILTERS,
          ...getJobFields(JOB_PERFORMANCE_REPORTS_DIMENSION_OPTIONS).map(item => ({ key: item.name, filter: item.field })),
          ...dimensions?.[3]?.options?.map(item => ({ key: item.name, filter: item.key })),
        ]
        break

      case JOB_SPONSORSHIP_REPORT_ADVANCED_FILTERS:
        filterKeyMap = JOB_SPONSORSHIP_REPORT_ADVANCED_FILTERS
        break

      case EXPANSIONS_REPORT_TITLE:
        filterKeyMap = [
          ...EXPANSIONS_REPORT_ADVANCED_FILTERS,
          ...getJobFields(EXPANSIONS_REPORTS_DIMENSION_OPTIONS).map(item => ({ key: item.name, filter: item.field })),
          ...dimensions?.[3]?.options?.map(item => ({ key: item.name, filter: item.key })),
        ]
        break
      case EVENT_REPORT_TITLE:
        filterKeyMap = [
          ...EVENT_REPORT_ADVANCED_FILTERS,
          ...getEventFields(EVENT_REPORTS_DIMENSION_OPTIONS).map(item => ({ key: item.name, filter: item.field })),
          ...dimensions?.[3]?.options?.map(item => ({ key: item.name, filter: item.key })),
        ]
        break
      default:
        filterKeyMap = PERFORMANCE_REPORT_ADVANCED_FILTERS
    }
    const combined = filters?.reduce((acc, item) => ({ ...acc, ...parseFilterExpressions(item, filterKeyMap) }), {})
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

  const campaignMetricKeys = useMemo(() => {
    const parseKey = "entity_performance.conversion_type"
    const typeKey = "entity_performance.conversion"
    return parseMetrics(campaignMetrics, parseKey, typeKey, CAMPAIGN_REPORT_TYPE)
  }, [campaignMetrics])

  const jobPerformanceMetricKeys = useMemo(() => {
    const parseKey = "job_performance.conversion_type"
    const typeKey = "job_performance.conversion"
    return parseMetrics(jobPerformanceMetrics, parseKey, typeKey, JOB_PERFORMANCE_REPORT_TYPE)
  }, [jobPerformanceMetrics])

  const expansionsMetricKeys = useMemo(() => {
    const parseKey = "expansion_report.conversion_type"
    const typeKey = "expansion_report.conversion"
    return parseMetrics(expansionMetrics, parseKey, typeKey, EXPANSIONS_REPORT_TYPE)
  }, [expansionMetrics])

  const eventMetricKeys = useMemo(() => {
    return parseMetrics([], '', '', EVENT_REPORT_TYPE)
  }, [])

  const dimensions = useMemo(() => {
    const tab = TABS.find(item => item.route === location.pathname);

    if (tab?.title === JOB_SPONSORSHIP_REPORT_TITLE) {
      return null
    }

    let dimensions = null

    if (!!tab) {
      if (tab?.title === CAMPAIGN_REPORT_TITLE) {
        dimensions = tab?.dimensions || PERFORMANCE_REPORTS_DIMENSION_OPTIONS
      } else if (tab?.title === JOB_PERFORMANCE_REPORT_TITLE) {
        if (!!Object.entries(cifFields || {})?.length) {
          const cifs = Object.entries(cifFields).map(([key, value]) => ({ id: key, name: key, key: `job_performance.cif_${value.split("cif")[1]}`, filterKey: `job_performance.cif${value.split("cif")[1]}` }))
          const jobAdditonalFields = {
            title: "Job additional nodes",
            options: cifs
          }
          dimensions = [...tab.dimensions.slice(0, 3), jobAdditonalFields, ...tab.dimensions.slice(3)]
        }
        else if (tab?.title === EXPANSIONS_REPORT_TITLE) {
        } else {
          dimensions = JOB_PERFORMANCE_REPORTS_DIMENSION_OPTIONS
        }
      }
      else if (tab?.title === EXPANSIONS_REPORT_TITLE) {
        if (!!Object.entries(cifFields || {})?.length) {
          const prefix = tab?.title === JOB_PERFORMANCE_REPORT_TITLE ? "job_performance.cif" : "expansion_report.cif"
          const cifs = Object.entries(cifFields).map(([key, value]) => ({ id: key, name: key, key: `${prefix}_${value.split("cif")[1]}`, filterKey: `${prefix}${value.split("cif")[1]}` }))
          const jobAdditonalFields = {
            title: "Job additional nodes",
            options: cifs
          }
          dimensions = [...tab?.dimensions?.slice(0, 3), jobAdditonalFields, ...tab?.dimensions?.slice(3)]
        }
      }
      else if (tab?.title === EVENT_REPORT_TITLE) {
        if (!!Object.entries(cifFields || {})?.length) {
          const cifs = Object.entries(cifFields).map(([key, value]) => ({ id: key, name: key, key: `ip_report.cif_${value.split("cif")[1]}`, filterKey: `ip_report.cif${value.split("cif")[1]}` }))
          const jobAdditonalFields = {
            title: "Job additional nodes",
            options: cifs
          }
          dimensions = [...tab.dimensions.slice(0, 2), jobAdditonalFields, ...tab.dimensions.slice(2)]
        } else {
          dimensions = tab.dimensions
        }
      }
    }
    if (showPublisherFilter) {
      return dimensions
    }
    if (!tab || !dimensions) {
      return null;
    }
    return dimensions.filter(dimensionOption => dimensionOption.title.toLowerCase() !== 'publisher')
  }, [location.pathname, showPublisherFilter, cifFields])

  const columnsSelected = useMemo(() => {
    const metricKeys = (() => {
      if (selectedTab === CAMPAIGN_REPORT_TITLE) return campaignMetricKeys
      if (selectedTab === JOB_PERFORMANCE_REPORT_TITLE) return jobPerformanceMetricKeys
      if (selectedTab === EXPANSIONS_REPORT_TITLE) return expansionsMetricKeys
      if (selectedTab === EVENT_REPORT_TITLE ) return eventMetricKeys
      return null
    })()

    if (!metricKeys?.length) return columnSelections
    if (!dimensions?.length) return columnSelections
    const metrics = []
    const type = (() => {
      if (selectedTab === CAMPAIGN_REPORT_TITLE) return CAMPAIGN_PERFORMANCE_COLUMN_DEFAULTS.metrics
      if (selectedTab === JOB_PERFORMANCE_REPORT_TITLE) return JOB_PERFORMANCE_COLUMN_DEFAULTS.metrics
      if (selectedTab === EXPANSIONS_REPORT_TITLE) return EXPANSIONS_COLUMN_DEFAULTS.metrics
      if (selectedTab === EVENT_REPORT_TITLE) return EVENT_COLUMN_DEFAULTS.metrics
    })()

    if (!columnSelections) {
      metricKeys.forEach(item => {
        const section = type.some(metric => item.options.some(opt => opt.name === metric.name))
        if (section) {
          const options = item.options.filter(option => type.some(t => t.name === option.name))
          metrics.push({ ...item, options })
        }
      })
      const dims = (() => {
        if (selectedTab === CAMPAIGN_REPORT_TITLE) return CAMPAIGN_PERFORMANCE_COLUMN_DEFAULTS.dimensions
        if (selectedTab === JOB_PERFORMANCE_REPORT_TITLE) return JOB_PERFORMANCE_COLUMN_DEFAULTS.dimensions
        if (selectedTab === EXPANSIONS_REPORT_TITLE) return EXPANSIONS_COLUMN_DEFAULTS.dimensions
        if (selectedTab === EVENT_REPORT_TITLE) return EVENT_COLUMN_DEFAULTS.dimensions
      })()

      return {
        dimensions: dims,
        metrics
      }
    }
    const selectedDimensions = parseColumnSelected(dimensions, columnSelections, "dimensions")
    const selectedMetrics = parseColumnSelected(metricKeys, columnSelections, "metrics")
    return {
      dimensions: selectedDimensions,
      metrics: selectedMetrics
    }
  }, [columnSelections, selectedTab, campaignMetricKeys, jobPerformanceMetricKeys, expansionsMetricKeys, dimensions])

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
    const cifs = Object.entries(cifFields || {})

    if (selectedTab === JOB_PERFORMANCE_REPORT_TITLE) {
      let jobFilters = [
        ...getAdvancedFilterOptions(showPublisherFilter, JOB_PERFORMANCE_REPORT_TYPE),
        ...getJobFields(JOB_PERFORMANCE_REPORTS_DIMENSION_OPTIONS)
      ]
      if (!!cifs?.length) {
        jobFilters = [
          ...jobFilters,
          ...dimensions?.[3]?.options?.map(item => ({ ...item, enabled: true, field: item.key })),
        ]
      }
      return jobFilters
    } else if (selectedTab === JOB_SPONSORSHIP_REPORT_TITLE) {
      const jobFilters = [
        ...getAdvancedFilterOptions(showPublisherFilter, JOB_SPONSORSHIP_REPORT_TYPE),
      ]
      return jobFilters
    } else if (selectedTab === EXPANSIONS_REPORT_TITLE) {
      let jobFilters = [
        ...getAdvancedFilterOptions(showPublisherFilter, EXPANSIONS_REPORT_TYPE),
        ...getJobFields(EXPANSIONS_REPORTS_DIMENSION_OPTIONS)
      ]
      if (!!cifs?.length) {
        jobFilters = [
          ...jobFilters,
          ...dimensions?.[3]?.options?.map(item => ({ ...item, enabled: true, field: item.key })),
        ]
      }
      console.log({ jobFilters })
      return jobFilters
    } else if (selectedTab === EVENT_REPORT_TITLE) {
      const cifs = Object.entries(cifFields || {})

      let jobFilters = [
        ...getAdvancedFilterOptions(showPublisherFilter, EVENT_REPORT_TYPE),
        ...getEventFields(EVENT_REPORTS_DIMENSION_OPTIONS)
      ]
      if (!!cifs?.length) {
        jobFilters = [
          ...jobFilters,
          ...dimensions?.[3]?.options?.map(item => ({ ...item, enabled: true, field: item.key })),
        ]
      }
      return jobFilters
    }
    return getAdvancedFilterOptions(showPublisherFilter)
  }, [showPublisherFilter, dimensions, cifFields, selectedTab])

  useEffect(() => {
    const params = Object.fromEntries([...searchParams]);
    console.log("Search params in reports", params)
    const {
      [LOOKER_FILTER_KEYS.AGENCY_ID]: agencyId = "",
      [LOOKER_FILTER_KEYS.CLIENT_ID]: clientId = "",
      [LOOKER_FILTER_KEYS.CAMPAIGN_ID]: campaignId = "",
      [LOOKER_FILTER_KEYS.JOB_GROUP_ID]: jobGroupId = "",
      [LOOKER_FILTER_KEYS.CURRENCY_RATE]: currency = "",
      [LOOKER_FILTER_KEYS.DATE]: date = "",
    } = params || {};
    if (selectedTab === JOB_SPONSORSHIP_REPORT_TITLE) {
      setLookFilters(lf => ({
        [JOB_SPONSORSHIP_GLOBAL_FILTERS.AGENCY_ID]: agencyId,
        [JOB_SPONSORSHIP_GLOBAL_FILTERS.CLIENT_ID]: clientId,
        [JOB_SPONSORSHIP_GLOBAL_FILTERS.CAMPAIGN_ID]: campaignId,
        [JOB_SPONSORSHIP_GLOBAL_FILTERS.JOB_GROUP_ID]: jobGroupId,
        [JOB_SPONSORSHIP_GLOBAL_FILTERS.CURRENCY_RATE]: currency,
        [JOB_SPONSORSHIP_GLOBAL_FILTERS.DATE]: date || "this month",
      }));
    }
    else if (selectedTab === JOB_PERFORMANCE_REPORT_TITLE) {
      setLookFilters(lf => ({
        [JOB_PERFORMANCE_GLOBAL_FILTERS.AGENCY_ID]: agencyId,
        [JOB_PERFORMANCE_GLOBAL_FILTERS.CLIENT_ID]: clientId,
        [JOB_PERFORMANCE_GLOBAL_FILTERS.CAMPAIGN_ID]: campaignId,
        [JOB_PERFORMANCE_GLOBAL_FILTERS.JOB_GROUP_ID]: jobGroupId,
        [JOB_PERFORMANCE_GLOBAL_FILTERS.CURRENCY_RATE]: currency,
        [JOB_PERFORMANCE_GLOBAL_FILTERS.DATE]: date || "this month",
      }));
    } else if (selectedTab === EXPANSIONS_REPORT_TITLE) {
      setLookFilters(lf => ({
        [EXPANSIONS_GLOBAL_FILTERS.AGENCY_ID]: agencyId,
        [EXPANSIONS_GLOBAL_FILTERS.CLIENT_ID]: clientId,
        [EXPANSIONS_GLOBAL_FILTERS.CAMPAIGN_ID]: campaignId,
        [EXPANSIONS_GLOBAL_FILTERS.JOB_GROUP_ID]: jobGroupId,
        [EXPANSIONS_GLOBAL_FILTERS.CURRENCY_RATE]: currency,
        [EXPANSIONS_GLOBAL_FILTERS.DATE]: date || "this month",
      }));
    } else if (selectedTab === EVENT_REPORT_TITLE) {
        setLookFilters(lf => ({
          [EVENT_GLOBAL_FILTERS.AGENCY_ID]: agencyId,
          [EVENT_GLOBAL_FILTERS.CLIENT_ID]: clientId,
          [EVENT_GLOBAL_FILTERS.CAMPAIGN_ID]: campaignId,
          [EVENT_GLOBAL_FILTERS.JOB_GROUP_ID]: jobGroupId,
          [EVENT_GLOBAL_FILTERS.CURRENCY_RATE]: currency,
          [EVENT_GLOBAL_FILTERS.DATE]: date || "this month",
          // ...parseAdvancedFilters(lf)
        }));
      } else {
        setLookFilters(lf => ({
        [CAMPAIGN_PERFORMANCE_GLOBAL_FILTERS.AGENCY_ID]: agencyId,
        [CAMPAIGN_PERFORMANCE_GLOBAL_FILTERS.CLIENT_ID]: clientId,
        [CAMPAIGN_PERFORMANCE_GLOBAL_FILTERS.CAMPAIGN_ID]: campaignId,
        [CAMPAIGN_PERFORMANCE_GLOBAL_FILTERS.JOB_GROUP_ID]: jobGroupId,
        [CAMPAIGN_PERFORMANCE_GLOBAL_FILTERS.CURRENCY_RATE]: currency,
        [CAMPAIGN_PERFORMANCE_GLOBAL_FILTERS.DATE]: date || "this month",
      }));
    }
    setAdvancedFilters([])
    if (date) {
      if (selectedDate) return
      const [d1, d2] = date.split(" to ");
      const start = parse(d1?.split(" ")[0], "yyyy-MM-dd", new Date());
      const end = parse(d2?.split(" ")[0], "yyyy-MM-dd", new Date());
      setSelectedDate([start, end]);
    } else {
      setSelectedDate(null)
    }
  }, [searchParams, selectedTab, selectedDate, location.state]);

  useEffect(() => {
    const tab = TABS.find(item => item.route === location.pathname)
    const toSet = tab?.title || CAMPAIGN_REPORT_TITLE
    setSelectedTab(toSet)
    setParseType(REPORT_TYPE[toSet]);
    if (toSet === JOB_PERFORMANCE_REPORT_TITLE) {
      const params = Object.fromEntries([...searchParams]);
      const {
        [LOOKER_FILTER_KEYS.AGENCY_ID]: agencyId = "",
        [LOOKER_FILTER_KEYS.CLIENT_ID]: clientId = "",
      } = params || {};
      if (!(agencyId && clientId)) {
        navigate({
          pathname: `${PERFORMANCE_REPORT_ROUTE_IDENTIFIER}`,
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

  const parseCSVData = (data) => {
    let insideQuotes = false;
    let row = [];
    let cell = '';

    const rows = data.split('\n').map((line) => {
      row = [];
      cell = '';
      insideQuotes = false;
      for (let i = 0; i < line.length; i++) {
        if (line[i] === '"') {
          insideQuotes = !insideQuotes;
        } else if (line[i] === ',' && !insideQuotes) {
          row.push(cell.replace(/"/g, '')); // Remove double quotes
          cell = '';
        } else {
          cell += line[i];
        }
      }
      row.push(cell.replace(/"/g, '')); // Remove double quotes
      return row;
    });

    return rows;
  };

  const downloadCSV = (csvData) => {
    const rows = parseCSVData(csvData);

    // Create a new Excel workbook
    const workbook = XLSX.utils.book_new();
    const worksheet = XLSX.utils.aoa_to_sheet(rows);

    // Add the worksheet to the workbook
    XLSX.utils.book_append_sheet(workbook, worksheet, "Sheet1");

    // Generate an XLSX file
    const excelFileName =
      `${selectedTab} report ` + getCurrentFormattedDate() + ".xlsx";
    XLSX.writeFile(workbook, excelFileName);
  };

  const handleReportDownload = async () => {
    try {
      if (!selectedTab) {
        return;
      }
      setIsDownloadingReport(true);
      const type = REPORT_TYPE[selectedTab]
      const payload = buildPayloadForDownload(lookFilters, colselections, type, advancedFilterOptions)
      const response = await getReportsDownloadUsingRunInlineQuery(payload);
      downloadCSV(response.data);
      setIsDownloadingReport(false);
    } catch (error) {
      setIsDownloadingReport(false);
    }
  };

  const getDownloadButtonText = () => {
    if (isDownloadingReport) {
      return (
        <span className="buttonTextContainer">
          <Icon className="loading-svg" name="loading" />
          <span className="buttonText">Downloading</span>
        </span>
      );
    }
    return (
      <span className="buttonTextContainer">
        <Icon name="download" />{" "}
        <span className="buttonText">Download now</span>
      </span>
    );
  };

  if (!embedUrl) return null;

  const isJobPerformanceDisabled = (() => {
    const params = Object.fromEntries([...searchParams]);
    const {
      [LOOKER_FILTER_KEYS.AGENCY_ID]: agencyId = "",
      [LOOKER_FILTER_KEYS.CLIENT_ID]: clientId = "",
    } = params || {};
    return !(agencyId && clientId)
  })();

  const columnSelectionEnabled = selectedTab !== JOB_SPONSORSHIP_REPORT_TITLE

  const getColumnMetrics = () => {
    if (selectedTab === CAMPAIGN_REPORT_TITLE) return campaignMetricKeys;
    if (selectedTab === JOB_PERFORMANCE_REPORT_TITLE)
      return jobPerformanceMetricKeys;
    if (selectedTab === EXPANSIONS_REPORT_TITLE) return expansionsMetricKeys;
    if (selectedTab === EVENT_REPORT_TITLE) return eventMetricKeys;
    return campaignMetricKeys;
  };

  return (
    <ReportsContainer>
      <TabContainer>
        <Tab options={[TABS[0], { ...TABS[1], disabled: isJobPerformanceDisabled }, { ...TABS[2] },  { ...TABS[3]}, { ...TABS[4], disabled: isJobPerformanceDisabled }]} selected={selectedTab} onTabChange={setSelectedTab} />
      </TabContainer>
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
          </LeftFilters>
          <RightFilters>
            <Datepicker
              selected={selectedDate}
              onChange={onDateChange}
              disabled={isLoading}
            />
            {
              columnSelectionEnabled &&
              <Button onClick={() => {
                toggleColumnSelection(!isColumnSelectionOpen)
              }}
                disabled={isLoading}
              >
                <Icon name="column" />
                Select columns
              </Button>
            }
          </RightFilters>
        </FilterContainer>
        <WidgetContainer>
          <Routes>
            <Route path={PERFORMANCE_REPORT_ROUTE_IDENTIFIER} element={
              <CampaignPerformanceReport
                lookFilters={lookFilters}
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
                isDownloading={isDownloadingReport}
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
            <Route path="*" element={
              <Navigate
                to={{
                  pathname: `${PERFORMANCE_REPORT_ROUTE_IDENTIFIER}`,
                  search: new URLSearchParams(Object.fromEntries([...searchParams])).toString()
                }}
              />}
            />
          </Routes>
          {
            ((
              selectedTab === CAMPAIGN_REPORT_TITLE && !isCampaignMetricsLoading)
              || (selectedTab === JOB_PERFORMANCE_REPORT_TITLE && !isJobPerformanceMetricsLoading)
              || (selectedTab === EXPANSIONS_REPORT_TITLE && !isexpansionMetricsLoading)
            ) && (
              <Outlet />
            )
          }
        </WidgetContainer>
        {
          !isLoading && (
            <DownloadReport
              onClick={handleReportDownload}
              disabled={isLoading || isDownloadingReport}
            >
              {getDownloadButtonText()}
            </DownloadReport>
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
    </ReportsContainer >
  );
}

export default Reports;
