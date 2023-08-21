import React, { useState, useEffect, useMemo } from 'react';
import { useSearchParams, Route, Routes, Outlet, Navigate, useLocation } from "react-router-dom";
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
  ReportsTableContainer,
  HeaderMask,
  LoaderContainer,
  TabContainer,
  DownloadReport
} from './styles'

import { column, download, loading } from '../../assets/icons';

import PerformanceReport from './Performance';
import Tab from '../../components/common/Tab'
import Datepicker from "../../components/common/Datepicker";
import Modal from '../../components/common/Modal';
import Loader from "../../components/common/Loader";
import ColumnSelection from '../../components/ColumnSelection';
import AdvancedFilters from '../../components/AdvancedFilters';
import ReportsTableWidget from '../../widgets/ReportsTableWidget';
import JobPerformanceReport from './JobPerformance';

import {
  REPORTS_METRIC_GROUPS,
  PERFORMANCE_REPORTS_DIMENSION_OPTIONS,
  PERFORMANCE_REPORT_ADVANCED_FILTERS,
  PERFORMANCE_REPORT_FILTERS,
  JOB_PERFORMANCE_REPORT_FILTERS,
  LOOKER_FILTER_KEYS,
  REPORTS_LOOKER_FILTER_KEYS,
  JOB_PERFORMANCE_REPORTS_DIMENSION_OPTIONS,
  JOB_PERFORMANCE_REPORT_ADVANCED_FILTERS,
  PERFORMANCE_REPORT_LOOKER_FILTER_KEYS,
  JOB_PERFORMANCE_REPORT_LOOKER_FILTER_KEYS,
  UNIFIED_ANALYTICS_REPORT_MODEL,
  UNIFIED_ANALYTICS_ORIGIN,
  CAMPAIGN_PERFORMANCE_COLUMN_DEFAULTS,
  JOB_PERFORMANCE_COLUMN_DEFAULTS,
  DATE_OPTIONS,
  formatDate
} from '../../constants/AppConstants';
import { fetchReportsMetrics, fetchLookerAccessToken } from '../../helpers/commonHelper';
import { saveLookerAccessToken } from "../../helpers/authHelper";
import { parseFilterExpressions } from "../../utils/helpers"
import { JOB_PERFORMANCE_REPORT_ROUTE, JOB_PERFORMANCE_REPORT_ROUTE_IDENTIFIER, PERFORMANCE_REPORT_ROUTE, PERFORMANCE_REPORT_ROUTE_IDENTIFIER } from '../../constants/AppRoutes';
import { getReportsDownloadUsingRunInlineQuery } from '../../services/apis';

const TABS = [
  { id: 2, title: "Campaign Performance", lookId: "211", redirect: PERFORMANCE_REPORT_ROUTE_IDENTIFIER, route: PERFORMANCE_REPORT_ROUTE, dimensions: PERFORMANCE_REPORTS_DIMENSION_OPTIONS },
  { id: 1, title: "Job performance analysis", lookId: "212", redirect: JOB_PERFORMANCE_REPORT_ROUTE_IDENTIFIER, route: JOB_PERFORMANCE_REPORT_ROUTE, dimensions: JOB_PERFORMANCE_REPORTS_DIMENSION_OPTIONS },
]

const JOB_PERFORMANCE_ANALYSIS_VIEW = 'job_ip_performance_report';
const PERFORMANCE_VIEW = 'reports_performance';

const JOB_PERFORMANCE_ANALYSIS_PIVOTS = ["job_ip_performance_report.attribute"];
const PERFORMANCE_PIVOTS = ["reports_performance.attribute"];

const JOB_PERFORMANCE_ANALYSIS_DEFAULT_FIELDS = ["job_ip_performance_report.attribute_values", "job_ip_performance_report.attribute", "job_ip_performance_report.currency"]
const PERFORMANCE_DEFAULT_FIELDS = ["reports_performance.attribute_values", "reports_performance.attribute", "reports_performance.currency"]

const parseMetrics = (metrics, key) => {
  const keys = metrics.map((item, i) => ({ id: `${JSON.stringify(item)}-${i}`, name: item[key] }))
  const finalMetrics = keys.reduce((acc, item) => {
    const group = REPORTS_METRIC_GROUPS.find(mg => mg.options.includes(item.name))
    if (!!group) {
      const doesExist = acc.find(a => a.title === group.title)
      if (!!doesExist) {
        doesExist.options.push(item)
        return [...acc.filter(a => a.title !== group.title), doesExist]
      }
      return [...acc, { title: group.title, options: [item] }]
    } else {
      const hires = REPORTS_METRIC_GROUPS.find(mg => mg.title === "Hires")
      const doesExist = acc.find(a => a.title === hires.title)
      if (!!doesExist) {
        doesExist.options.push(item)
        return [...acc.filter(a => a.title !== hires.title), doesExist]
      }
      return [...acc, { title: "Hires", options: [item] }]
    }
  }, [])
  console.log({ finalMetrics })
  return finalMetrics
}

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
}

const Reports = ({
  embedUrl,
  currency,
  showPublisherFilter,
  pinnedColumns,
  setPinnedColumns
}) => {
  let [searchParams, setSearchParams] = useSearchParams();
  let location = useLocation()
  const [metricKeys, setMetricKeys] = useState([])
  const [selectedTab, setSelectedTab] = useState("")
  const [selectedDate, setSelectedDate] = useState(null);
  const [isColumnSelectionOpen, toggleColumnSelection] = useState(false)
  const [columnSelections, setColumnSelections] = useState(null)
  const [advancedFilters, setAdvancedFilters] = useState([])
  const [lookFilters, setLookFilters] = useState(null)
  const [colSelections, setColSelections] = useState(null)
  const [isLoading, toggleLoading] = useState(false);
  const [isDownloadingReport, setIsDownloadingReport] = useState(false)
  const [isTokenValid, toggleTokenValid] = useState(false)

  async function getLookerAccessToken() {
    const lookerAccessToken = await fetchLookerAccessToken()
    if (!!lookerAccessToken?.authToken) {
      saveLookerAccessToken(lookerAccessToken.authToken)
      toggleTokenValid(true)
    }
  }

  async function getMetrics() {
    let payload = null
    let parseKey = ""
    let defaultSelections = null
    const params = Object.fromEntries([...searchParams]);
    const {
      [LOOKER_FILTER_KEYS.DATE]: date = "this month",
      [LOOKER_FILTER_KEYS.AGENCY_ID]: agencyId = "",
      [LOOKER_FILTER_KEYS.CLIENT_ID]: clientId = "",
      [LOOKER_FILTER_KEYS.CAMPAIGN_ID]: campaignId = "",
      [LOOKER_FILTER_KEYS.JOB_GROUP_ID]: jobGroupId = "",
    } = params || {};
    console.log("Params when getting metrics", params)
    if (location.pathname === TABS[1].route) {
      payload = {
        "model": getModel(),
        "view": "job_ip_performance_report_2",
        "fields": ["job_ip_performance_report_2.attribute"],
        "filters": {
          "job_ip_performance_report_2.agency_id": agencyId,
          "job_ip_performance_report_2.campaign_id": campaignId,
          "job_ip_performance_report_2.client_id": clientId,
          "job_ip_performance_report_2.jg_id": jobGroupId,
          "job_ip_performance_report_2.date_filter": date
        },
        "total": false,
        cache: true
      }
      parseKey = "job_ip_performance_report_2.attribute"
      defaultSelections = {
        metrics: { ...JOB_PERFORMANCE_COLUMN_DEFAULTS.metrics.looker },
        dimensions: { ...JOB_PERFORMANCE_COLUMN_DEFAULTS.dimensions.looker }
      }
    } else {
      payload = {
        "model": "ui_client_dashboard_prod",
        "view": "reports_performance_2",
        "fields": ["reports_performance_2.attribute"],
        "filters": {
          "reports_performance_2.agency_id": agencyId,
          "reports_performance_2.campaign_id": campaignId,
          "reports_performance_2.client_id": clientId,
          "reports_performance_2.jg_id": jobGroupId,
          "reports_performance_2.date_filter": date,
        },
        "total": false,
        cache: true
      }
      parseKey = "reports_performance_2.attribute"
      defaultSelections = {
        metrics: { ...CAMPAIGN_PERFORMANCE_COLUMN_DEFAULTS.metrics.looker },
        dimensions: { ...CAMPAIGN_PERFORMANCE_COLUMN_DEFAULTS.dimensions.looker }
      }
    }
    setColSelections(defaultSelections)
    const metricsData = await fetchReportsMetrics(payload);
    console.log("metrics", metricsData)
    if (metricsData?.code === 401) {
      toggleTokenValid(false)
    } else {
      setMetricKeys(parseMetrics(metricsData, parseKey))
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
    console.log({ columns })
    setColumnSelections(columns)
    toggleColumnSelection(false)
    const m = columns.metrics.flatMap(item => item.options.map(i => i.name))
    const d = columns.dimensions.flatMap(item => item.options.map(i => i.key))
    let combined = null
    if (selectedTab === TABS[1].title) {
      combined = {
        "metrics": {
          [JOB_PERFORMANCE_REPORT_FILTERS.find(item => item.key === "metrics").filter]: m.join(",")
        },
        "dimensions": {
          [JOB_PERFORMANCE_REPORT_FILTERS.find(item => item.key === "dimensions").filter]: [...d, "job_ip_performance_report.attribute_values", "job_ip_performance_report.attribute", "job_ip_performance_report.currency"].join(",")
        }
      }
    } else {
      combined = {
        "metrics": {
          [PERFORMANCE_REPORT_FILTERS.find(item => item.key === "metrics").filter]: m.join(",")
        },
        "dimensions": {
          [PERFORMANCE_REPORT_FILTERS.find(item => item.key === "dimensions").filter]: [...d, "reports_performance.attribute_values", "reports_performance.attribute", "reports_performance.currency"].join(",")
        }
      }
    }
    console.log({ combined })
    setColSelections(combined)
  }

  const handleFilterSelection = (filters) => {
    console.log("filter selection", { filters })
    setAdvancedFilters(filters)
    if (selectedTab === TABS[1].title) {
      if (!!filters?.length) {
        const combined = filters.reduce((acc, item) => ({ ...acc, ...parseFilterExpressions(item, JOB_PERFORMANCE_REPORT_ADVANCED_FILTERS) }), {})
        console.log({ combined })
        setLookFilters(lf => ({
          ...lf,
          ...combined
        }))
      } else {
        setLookFilters(lf => {
          const final = {}
          for (let key in lf) {
            if (!JOB_PERFORMANCE_REPORT_ADVANCED_FILTERS.find(i => i.filter === key)) {
              final[key] = lf[key]
            }
          }
          return final
        })
      }
    } else {
      if (!!filters?.length) {
        const combined = filters.reduce((acc, item) => ({ ...acc, ...parseFilterExpressions(item, PERFORMANCE_REPORT_ADVANCED_FILTERS) }), {})
        console.log({ combined })
        setLookFilters(lf => ({
          ...lf,
          ...combined
        }))
      } else {
        setLookFilters(lf => {
          const final = {}
          for (let key in lf) {
            if (!PERFORMANCE_REPORT_ADVANCED_FILTERS.find(i => i.filter === key)) {
              final[key] = lf[key]
            }
          }
          return final
        })
      }
    }
  }

  const dimensions = useMemo(() => {
    const tab = TABS.find(item => item.route === location.pathname)
    const dimensions = tab?.dimensions || PERFORMANCE_REPORTS_DIMENSION_OPTIONS
    if (showPublisherFilter) {
      return dimensions
    }
    return dimensions.filter(dimensionOption => dimensionOption.title.toLowerCase() !== 'publisher')
  }, [location, showPublisherFilter])

  const columnsSelected = useMemo(() => {
    if (!!columnSelections?.dimensions?.length && !!columnSelections?.metrics?.length) return columnSelections
    if (!metricKeys?.length) return columnSelections
    const metrics = []
    const type = selectedTab === TABS[0].title ? CAMPAIGN_PERFORMANCE_COLUMN_DEFAULTS.metrics.ui : JOB_PERFORMANCE_COLUMN_DEFAULTS.metrics.ui
    metricKeys.forEach(item => {
      const section = type.some(metric => item.options.some(opt => opt.name === metric))
      if (section) {
        const options = item.options.filter(option => type.includes(option.name))
        metrics.push({ ...item, options })
      }
    })
    return {
      dimensions: selectedTab === TABS[0].title ? CAMPAIGN_PERFORMANCE_COLUMN_DEFAULTS.dimensions.ui : JOB_PERFORMANCE_COLUMN_DEFAULTS.dimensions.ui,
      metrics
    }
  }, [columnSelections, selectedTab, dimensions, metricKeys])

  useEffect(() => {
    const fetchData = async () => {
      try {
        await getLookerAccessToken()
      } catch (error) {
        console.log(error);
      } finally {
      }
    };
    if (!isTokenValid) {
      fetchData();
    }
  }, [isTokenValid]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        await getMetrics();
      } catch (error) {
        console.log(error);
      } finally {
      }
    };
    if (!!selectedTab && isTokenValid) {
      setMetricKeys([])
      setColSelections(null)
      setColumnSelections(null)
      setPinnedColumns([])
      fetchData();
    }
  }, [selectedTab, isTokenValid])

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
    if (selectedTab === TABS[1].title) {
      setLookFilters(lf => ({
        // ...lf,
        [JOB_PERFORMANCE_REPORT_LOOKER_FILTER_KEYS.AGENCY_ID]: agencyId,
        [JOB_PERFORMANCE_REPORT_LOOKER_FILTER_KEYS.CLIENT_ID]: clientId,
        [JOB_PERFORMANCE_REPORT_LOOKER_FILTER_KEYS.CAMPAIGN_ID]: campaignId,
        [JOB_PERFORMANCE_REPORT_LOOKER_FILTER_KEYS.JOB_GROUP_ID]: jobGroupId,
        [JOB_PERFORMANCE_REPORT_LOOKER_FILTER_KEYS.CURRENCY_RATE]: currency,
        [JOB_PERFORMANCE_REPORT_LOOKER_FILTER_KEYS.DATE]: date || "this month"
      }));
    } else {
      setLookFilters(lf => ({
        // ...lf,
        [PERFORMANCE_REPORT_LOOKER_FILTER_KEYS.AGENCY_ID]: agencyId,
        [PERFORMANCE_REPORT_LOOKER_FILTER_KEYS.CLIENT_ID]: clientId,
        [PERFORMANCE_REPORT_LOOKER_FILTER_KEYS.CAMPAIGN_ID]: campaignId,
        [PERFORMANCE_REPORT_LOOKER_FILTER_KEYS.JOB_GROUP_ID]: jobGroupId,
        [PERFORMANCE_REPORT_LOOKER_FILTER_KEYS.CURRENCY_RATE]: currency,
        [PERFORMANCE_REPORT_LOOKER_FILTER_KEYS.DATE]: date || "this month"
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
  }, [searchParams, selectedTab]);

  useEffect(() => {
    const tab = TABS.find(item => item.route === location.pathname)
    setSelectedTab(tab?.title || TABS[0].title)
  }, [location])

  const downloadCSV = (csvText) => {
    const blob = new Blob([csvText], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${selectedTab} report ` + getCurrentFormattedDate() + ".csv";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  };

  const getModel = () => {
    const model =
      UNIFIED_ANALYTICS_REPORT_MODEL[window.location.origin] ||
      UNIFIED_ANALYTICS_REPORT_MODEL[UNIFIED_ANALYTICS_ORIGIN.PRE_PROD];
    return model;
  };

  const getView = () => {
    const view =
      selectedTab === TABS[0].title
        ? PERFORMANCE_VIEW
        : JOB_PERFORMANCE_ANALYSIS_VIEW;
    return view;
  };

  const getPivots = () => {
    const pivots =
      selectedTab === TABS[0].title
        ? PERFORMANCE_PIVOTS
        : JOB_PERFORMANCE_ANALYSIS_PIVOTS;
    return pivots;
  };

  const getDateFilter = () => {
    const params = Object.fromEntries([...searchParams]);
    const {
      [LOOKER_FILTER_KEYS.DATE]: date = "this month",
    } = params || {};
    console.log("date when getting date filter", date)
    if (selectedTab === TABS[0].title) {
      return {
        "reports_performance.date_filter": date,
      };
    }
    return {
      "job_ip_performance_report.date_filter": date,
    };
  };

  const handleReportDownload = async () => {
    try {
      if (!selectedTab) {
        return;
      }
      setIsDownloadingReport(true);

      const fields = (() => {
        if (!!colSelections?.dimensions) {
          return colSelections.dimensions.fields.split(",");
        }
        return selectedTab === TABS[0].title
          ? PERFORMANCE_DEFAULT_FIELDS
          : JOB_PERFORMANCE_ANALYSIS_DEFAULT_FIELDS;
      })();

      const payload = {
        model: getModel(),
        view: getView(),
        pivots: getPivots(),
        filters: {
          ...lookFilters,
          ...(!!colSelections?.metrics && { ...colSelections.metrics }),
          ...getDateFilter()
        },
        total: false,
        limit: -1,
        fields,
        cache: true
      };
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
          <img className="loading-svg" src={loading} alt="loading" />
          <span className="buttonText">Downloading</span>
        </span>
      );
    }
    return (
      <span className="buttonTextContainer">
        <img src={download} alt="download" />{" "}
        <span className="buttonText">Download</span>
      </span>
    );
  };

  if (!embedUrl) return null;

  return (
    <ReportsContainer>
      <TabContainer>
        <Tab options={TABS} selected={selectedTab} onTabChange={setSelectedTab} />
        <DownloadReport
          onClick={handleReportDownload}
          disabled={isLoading}
        >
          {getDownloadButtonText()}
        </DownloadReport>
      </TabContainer>
      <Content>
        <FilterContainer>
          <LeftFilters>
            <AdvancedFilters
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
            <Button onClick={() => {
              toggleColumnSelection(!isColumnSelectionOpen)
            }}
              disabled={isLoading}
            >
              <img src={column} alt="column" />
              Select columns
            </Button>
          </RightFilters>
        </FilterContainer>
        <WidgetContainer>
          <Routes>
            <Route path={PERFORMANCE_REPORT_ROUTE_IDENTIFIER} element={
              <PerformanceReport
                lookFilters={lookFilters}
                currency={currency}
                columnSelections={colSelections}
                pinnedColumns={pinnedColumns}
                onLookLoad={toggleLoading}
              />
            } />
            <Route path={JOB_PERFORMANCE_REPORT_ROUTE_IDENTIFIER} element={
              <JobPerformanceReport
                lookFilters={lookFilters}
                currency={currency}
                columnSelections={colSelections}
                pinnedColumns={pinnedColumns}
                onLookLoad={toggleLoading}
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
          <Outlet />
        </WidgetContainer>
      </Content>
      {
        isColumnSelectionOpen && (
          <Modal position="center" className="ColumnSelectionModal" onClose={toggleColumnSelection}>
            <ColumnSelection
              dimensions={dimensions}
              metrics={metricKeys}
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
