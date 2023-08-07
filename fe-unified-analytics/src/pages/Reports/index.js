import React, { useState, useEffect, useMemo } from 'react';
import { useSearchParams, Route, Routes, Outlet, Navigate, useLocation } from "react-router-dom";
import { LookerEmbedSDK } from '@looker/embed-sdk';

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
  LoaderContainer
} from './styles'

import column from '../../assets/icons/column.svg'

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
  REPORTS_FILTERS,
  LOOKER_FILTER_KEYS,
  REPORTS_LOOKER_FILTER_KEYS,
  JOB_PERFORMANCE_REPORTS_DIMENSION_OPTIONS
} from '../../constants/AppConstants';
import { fetchReportsMetrics } from '../../helpers/commonHelper';
import { parseFilterExpressions } from "../../utils/helpers"
import { JOB_PERFORMANCE_REPORT_ROUTE, JOB_PERFORMANCE_REPORT_ROUTE_IDENTIFIER, PERFORMANCE_REPORT_ROUTE, PERFORMANCE_REPORT_ROUTE_IDENTIFIER } from '../../constants/AppRoutes';

const TABS = [
  { id: 1, title: "Job performance analysis", redirect: JOB_PERFORMANCE_REPORT_ROUTE_IDENTIFIER, route: JOB_PERFORMANCE_REPORT_ROUTE, dimensions: JOB_PERFORMANCE_REPORTS_DIMENSION_OPTIONS },
  { id: 2, title: "Performance", redirect: PERFORMANCE_REPORT_ROUTE_IDENTIFIER, route: PERFORMANCE_REPORT_ROUTE, dimensions: PERFORMANCE_REPORTS_DIMENSION_OPTIONS },
]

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

const Reports = ({
  embedUrl,
  currency,
  showPublisherFilter,
}) => {
  let [searchParams] = useSearchParams();
  let location = useLocation()
  const [metricKeys, setMetricKeys] = useState([])
  const [selectedTab, setSelectedTab] = useState("")
  const [selectedDate, setSelectedDate] = useState(null);
  const [isColumnSelectionOpen, toggleColumnSelection] = useState(false)
  const [columnSelections, setColumnSelections] = useState(null)
  const [filters, setFilters] = useState(null)
  const [lookFilters, setLookFilters] = useState(null)
  const [colSelections, setColSelections] = useState(null)
  const [isLoading, toggleLoading] = useState(false)

  async function getMetrics() {
    let payload = null
    let parseKey = ""
    if (location.pathname === TABS[0].route) {
      payload = {
        "model": "ui_client_dashboard_prod",
        "view": "job_ip_performance_report_2",
        "fields": ["job_ip_performance_report_2.attribute"],
        "filters": { "job_ip_performance_report_2.date_filter": selectedDate || "this month" },
        "total": false
      }
      parseKey = "job_ip_performance_report_2.attribute"
    } else {
      payload = {
        "model": "ui_client_dashboard_prod",
        "view": "reports_performance_2",
        "fields": ["reports_performance_2.attribute"],
        "filters": { "reports_performance_2.date_filter": selectedDate || "this month" },
        "total": false
      }
      parseKey = "reports_performance_2.attribute"
    }
    const metricsData = await fetchReportsMetrics(payload);
    console.log("metrics", metricsData)

    setMetricKeys(parseMetrics(metricsData, parseKey))
  }

  const onDateChange = (date) => {
    console.log("in date change look", date);
    setSelectedDate(date)
    const filterKey = REPORTS_FILTERS.find(item => item.key === "date").filter
    setLookFilters(lf => ({ ...lf, [filterKey]: date }))
  };

  const handleColumnSelection = (columns) => {
    console.log({ columns })
    setColumnSelections(columns)
    toggleColumnSelection(false)
    const m = columns.metrics.flatMap(item => item.options.map(i => i.name))
    const d = columns.dimensions.flatMap(item => item.options.map(i => i.key))
    console.log({ m, d })
    const combined = {
      "metrics": {
        [REPORTS_FILTERS.find(item => item.key === "metrics").filter]: m.join(",")
      },
      "dimensions": {
        [REPORTS_FILTERS.find(item => item.key === "dimensions").filter]: [...d, "reports_performance.attribute_values", "reports_performance.attribute", "reports_performance.currency"].join(",")
      }
    }
    console.log({ combined })
    setColSelections(combined)
  }

  const handleFilterSelection = (filters) => {
    console.log("filter selection", { filters })
    setFilters(filters)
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

  const dimensions = useMemo(() => {
    const tab = TABS.find(item => item.route === location.pathname)
    const dimensions = tab?.dimensions || PERFORMANCE_REPORTS_DIMENSION_OPTIONS
    if (showPublisherFilter) {
      return dimensions
    }
    return dimensions.filter(dimensionOption => dimensionOption.title.toLowerCase() !== 'publisher')
  }, [location, showPublisherFilter])

  useEffect(() => {
    const fetchData = async () => {
      try {
        await getMetrics();
      } catch (error) {
        console.log(error);
      } finally {
      }
    };
    setMetricKeys([])
    fetchData();
  }, [selectedTab])

  useEffect(() => {
    const params = Object.fromEntries([...searchParams]);
    console.log("Search params in reports", params)
    const {
      [LOOKER_FILTER_KEYS.AGENCY_ID]: agencyId = "",
      [LOOKER_FILTER_KEYS.CLIENT_ID]: clientId = "",
      [LOOKER_FILTER_KEYS.CAMPAIGN_ID]: campaignId = "",
      [LOOKER_FILTER_KEYS.JOB_GROUP_ID]: jobGroupId = "",
      [LOOKER_FILTER_KEYS.CURRENCY_RATE]: currency = "",
    } = params || {};
    setLookFilters(lf => ({
      ...lf,
      [REPORTS_LOOKER_FILTER_KEYS.AGENCY_ID]: agencyId,
      [REPORTS_LOOKER_FILTER_KEYS.CLIENT_ID]: clientId,
      [REPORTS_LOOKER_FILTER_KEYS.CAMPAIGN_ID]: campaignId,
      [REPORTS_LOOKER_FILTER_KEYS.JOB_GROUP_ID]: jobGroupId,
      [REPORTS_LOOKER_FILTER_KEYS.CURRENCY_RATE]: currency
    }));
  }, [searchParams]);

  useEffect(() => {
    const tab = TABS.find(item => item.route === location.pathname)
    setSelectedTab(tab?.title || TABS[1].title)
  }, [location])

  if (!embedUrl) return null

  return (
    <ReportsContainer>
      <Tab options={TABS} selected={selectedTab} onTabChange={setSelectedTab} />
      <Content>
        <FilterContainer>
          <LeftFilters>
            <AdvancedFilters
              onChange={handleFilterSelection}
              showPublisherFilter={showPublisherFilter}
              disabled={isLoading}
              className="AdvancedFilters_Reports"
            />
          </LeftFilters>
          <RightFilters>
            <Datepicker onChange={onDateChange} />
            <Button onClick={() => {
              toggleColumnSelection(!isColumnSelectionOpen)
            }}>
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
              />
            } />
            <Route path={JOB_PERFORMANCE_REPORT_ROUTE_IDENTIFIER} element={
              <JobPerformanceReport
                lookFilters={lookFilters}
                currency={currency}
                columnSelections={colSelections}
              />
            } />
            <Route path="*" element={<Navigate to={{ pathname: `${PERFORMANCE_REPORT_ROUTE_IDENTIFIER}`, search: new URLSearchParams(Object.fromEntries([...searchParams])).toString() }} />} />
          </Routes>
          <Outlet />
        </WidgetContainer>
      </Content>
      {
        isColumnSelectionOpen && (
          <Modal position="center" className="ColumnSelectionModal">
            <ColumnSelection
              dimensions={dimensions}
              metrics={metricKeys}
              selections={columnSelections}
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
