import React, { useState, useEffect, useMemo } from 'react';
import * as XLSX from 'xlsx';
import {
  useSearchParams,
  Route,
  Routes,
  Outlet,
  Navigate,
  useLocation,
  useNavigate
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
  EXPANSIONS_VIEW,
  REPORTS_TABS,
  REPORTS_CONFIG_MAP,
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
  parseColumnSelected,
  getBaseAdvancedFilterOptions,
  getLookerFiltersFromParams,
  parseCSVData,
  downloadCSV
} from './helpers';
import {
  useFetchCampaignPerformanceMetrics,
  useFetchJobPerformanceMetrics,
  useFetchExpansionsMetrics,
  useFetchCIFFields
} from "../../api/reports"

// const getJobFields = (options) => [
//   ...options
//     .slice(0, 3)
//     .flatMap(item => item.options)
//     .map(item => ({ id: JSON.stringify(item), name: item.name, enabled: true, field: item.key }))
// ]

// const getEventFields = (options) => [
//   ...options
//     .flatMap(item => item.options)
//     .map(item => ({ id: JSON.stringify(item), name: item.name, enabled: true, field: item.key }))
// ]

const getDimensionFilters = (options, slice = 0) => {
  const filters = slice ? options.slice(0, slice) : options
  return filters
    .flatMap(item => item.options)
    .map(item => ({ id: JSON.stringify(item), name: item.name, enabled: true, field: item.key }))
}

const getDownloadButtonText = (isDownloadingReport) => {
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
  // const [parseType, setParseType] = useState(CAMPAIGN_REPORT_TYPE);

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
    let filterKeyMap = advancedFilterOptions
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

  const getColumnMetrics = () => {
    if (selectedTab === CAMPAIGN_REPORT_TITLE) return campaignMetricKeys;
    if (selectedTab === JOB_PERFORMANCE_REPORT_TITLE) return jobPerformanceMetricKeys;
    if (selectedTab === EXPANSIONS_REPORT_TITLE) return expansionsMetricKeys;
    if (selectedTab === EVENT_REPORT_TITLE) return eventMetricKeys;
    return campaignMetricKeys;
  };

  const campaignMetricKeys = useMemo(() => {
    const parseKey = `${CAMPAIGN_PERFORMANCE_VIEW}.conversion_type`
    const typeKey = `${CAMPAIGN_PERFORMANCE_VIEW}.conversion`
    return parseMetrics(campaignMetrics, parseKey, typeKey, CAMPAIGN_REPORT_TYPE)
  }, [campaignMetrics])

  const jobPerformanceMetricKeys = useMemo(() => {
    const parseKey = `${JOB_PERFORMANCE_VIEW}.conversion_type`
    const typeKey = `${JOB_PERFORMANCE_VIEW}.conversion`
    return parseMetrics(jobPerformanceMetrics, parseKey, typeKey, JOB_PERFORMANCE_REPORT_TYPE)
  }, [jobPerformanceMetrics])

  const expansionsMetricKeys = useMemo(() => {
    const parseKey = `${EXPANSIONS_VIEW}.conversion_type`
    const typeKey = `${EXPANSIONS_VIEW}.conversion`
    return parseMetrics(expansionMetrics, parseKey, typeKey, EXPANSIONS_REPORT_TYPE)
  }, [expansionMetrics])

  const eventMetricKeys = useMemo(() => {
    return parseMetrics([], '', '', EVENT_REPORT_TYPE)
  }, [])

  const dimensions = useMemo(() => {
    if (!selectedTab) return null

    if (selectedTab === JOB_SPONSORSHIP_REPORT_TITLE) {
      return null
    }

    const config = REPORTS_CONFIG_MAP[selectedTab]
    let dimensions = config.DIMENSIONS
    if (!!config.PREFIX) {
      if (!!Object.entries(cifFields || {})?.length) {
        const cifs = Object.entries(cifFields).map(([key, value]) => ({ id: key, name: key, key: `${config.PREFIX}_${value.split("cif")[1]}`, filterKey: `${config.PREFIX}${value.split("cif")[1]}` }))
        const jobAdditonalFields = {
          title: "Job additional nodes",
          options: cifs
        }
        dimensions = [dimensions.slice(0, config.SLICE_COUNT), jobAdditonalFields, ...dimensions.slice(config.SLICE_COUNT)]
      }
    }
    if (showPublisherFilter) {
      return dimensions
    }
    return dimensions.filter(dimensionOption => dimensionOption.title.toLowerCase() !== 'publisher')
  }, [selectedTab, showPublisherFilter, cifFields])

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

    let jobFilters = [
      ...getBaseAdvancedFilterOptions(showPublisherFilter, selectedTab).map(item => ({ ...item, key: item.name, filter: item.field }))
    ]
    const config = REPORTS_CONFIG_MAP[selectedTab]
    if (config.DIMENSIONS) {
      jobFilters = [
        ...jobFilters,
        ...getDimensionFilters(config.DIMENSIONS, selectedTab === EVENT_REPORT_TITLE ? 0 : 3).map(item => ({ ...item, key: item.name, filter: item.field }))
      ]
    }

    if (!!cifs?.length) {
      jobFilters = [
        ...jobFilters,
        ...dimensions?.[3]?.options?.map(item => ({ ...item, enabled: true, field: item.key })),
      ]
    }

    return jobFilters
  }, [showPublisherFilter, dimensions, cifFields, selectedTab])

  useEffect(() => {
    const params = Object.fromEntries([...searchParams]);
    console.log("Search params in reports", params)
    const filters = getLookerFiltersFromParams({ filters: params, selectedTab })
    setLookFilters(filters)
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

  return (
    <ReportsContainer>
      <TabContainer>
        <Tab
          options={[
            REPORTS_TABS[0],
            { ...REPORTS_TABS[1], disabled: isJobPerformanceDisabled },
            { ...REPORTS_TABS[2] },
            { ...REPORTS_TABS[3] },
            { ...REPORTS_TABS[4], disabled: isJobPerformanceDisabled }
          ]}
          selected={selectedTab}
          onTabChange={setSelectedTab}
        />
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
              {getDownloadButtonText(isDownloadingReport)}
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
