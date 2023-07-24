import React, { useState, useEffect } from 'react';
import { useSearchParams, Route, Routes, Outlet, Navigate } from "react-router-dom";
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

import { REPORTS_TABLE } from '../../constants/SampleData';
import { REPORTS_TABLE_CONFIG, REPORTS_METRIC_GROUPS, REPORTS_DIMENSION_OPTIONS, ADVANCED_FILTER_MAP } from '../../constants/AppConstants';
import { fetchReportsMetrics } from '../../helpers/commonHelper';
import JobPerformanceReport from './JobPerformance';

const TABS = [
  // { id: 1, title: "Job performance analysis", route: "job-performance" },
  { id: 2, title: "Performance", route: "performance" },
]

const LOOKER_KEYS_CONV = {
  "agencyId": "agency_id",
  "clientId": "client_id",
  "campaignId": "campaign_id",
  "jobgroupId": "job_group_id",
  "Date": "event_publisher_date"
}

const getLookFilters = (filters) => {
  const finalFilters = {}
  for (let [key, value] of Object.entries(filters)) {
    if (!!LOOKER_KEYS_CONV[key]) {
      finalFilters[`f[reports_performance.${LOOKER_KEYS_CONV[key]}]`] = value
    }
  }
  return finalFilters
}

const parseMetrics = (metrics) => {
  const keys = metrics.map((item, i) => ({ id: `${JSON.stringify(item)}-${i}`, name: item["reports_performance.attribute"] }))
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

const parseFilterExpressions = ({ key, matcher, value }) => {
  const filterKey = ADVANCED_FILTER_MAP.find(item => item.key === key).filter
  const split = value.split(",")
  switch (matcher) {
    case "is":
      return { [filterKey]: value }
      break
    case "is not":
      return { [filterKey]: `-${value}` }
      break
    case "contains":
      return { [filterKey]: split.map(item => `%${item}%`).join(",") }
      break
    case `doesn't contain`:
      return { [filterKey]: split.map(item => `-%${item}%`).join(",") }
      break
    case "starts with":
      return { [filterKey]: split.map(item => `${item}%`).join(",") }
      break
    case "ends with":
      return { [filterKey]: split.map(item => `%${item}`).join(",") }
      break
    default:
      return value

  }
}

const Reports = ({
  currency
}) => {
  let [searchParams, setSearchParams] = useSearchParams();
  const [look, setLook] = useState(null)
  const [metricKeys, setMetricKeys] = useState([])
  const [selectedTab, setSelectedTab] = useState("Performance")
  const [selectedDate, setSelectedDate] = useState(null);
  const [isColumnSelectionOpen, toggleColumnSelection] = useState(false)
  const [columnSelections, setColumnSelections] = useState(null)
  const [filters, setFilters] = useState(null)
  const [isLookSetupDone, toggleLookSetup] = useState(false)
  const [lookFilters, setLookFilters] = useState(null)

  async function getMetrics() {
    const metricsData = await fetchReportsMetrics({
      "model": "ui_client_dashboard_prod",
      "view": "reports_performance",
      "fields": ["reports_performance.attribute"],
      "filters": {
        "reports_performance.date": "this week"
      }
    });
    console.log("metrics", metricsData)

    setMetricKeys(parseMetrics(metricsData))
  }

  const onDateChange = (date) => {
    console.log("in date change look", date);
    setSelectedDate(date)
    const filterKey = ADVANCED_FILTER_MAP.find(item => item.key === "date").filter
    setLookFilters(lf => ({ ...lf, [filterKey]: date }))
  };

  const handleColumnSelection = (columns) => {
    console.log({ columns })
    setColumnSelections(columns)
    toggleColumnSelection(false)
    const m = columns.metrics.flatMap(item => item.options.map(i => i.name))
    const d = columns.dimensions.flatMap(item => item.options.map(i => i.name))
    console.log({ m, d })
    const combined = {
      [ADVANCED_FILTER_MAP.find(item => item.key === "metrics").filter]: "Clicks,Applies,Apply Starts,Spend"
      // DO it for dimensions
    }
    setLookFilters(lf => ({
      ...lf,
      ...combined
    })
    )
  }

  const handleFilterSelection = (filters) => {
    setFilters(filters)
    const combined = filters.reduce((acc, item) => ({ ...acc, ...parseFilterExpressions(item) }), {})
    setLookFilters(lf => ({
      ...lf,
      ...combined
    }))
  }

  useEffect(() => {
    if (!!currency && !look) {
      console.log("Initialising reports table look")
      let lookerUrl = window.__RUNTIME_CONFIG__ ? window.__RUNTIME_CONFIG__.LOOKER_URL : "";
      lookerUrl = lookerUrl.startsWith("https") ? lookerUrl : `https://${lookerUrl}`
      console.log("initialising view more reports table dashboard")
      console.log("currency", currency)
      console.time("perf::look:init")
      LookerEmbedSDK.init(lookerUrl);
      LookerEmbedSDK.createLookWithId("211")
        .withFilters({
          "reports_performance.currency_rate": currency
          // "reports_performance.publisher_name_filter": "%Snag%",
          // "reports_performance.attribute": "Clicks,Applies,Apply Starts,Spend",
          // "reports_performance.fields": "Campaign",
          // "fields": "reports_performance.agency_id,reports_performance.attribute_values,reports_performance.attribute",
          // "pivots": "reports_performance.attribute"
        })
        .withParams({
          show_title: false,
          // "f[reports_performance.fields]": "reports_performance.agency_id,reports_performance.campaign_id",
          // "fields": ["reports_performance.client_id"]
          // ...lookFilters
          // "f[reports_performance.agency_id]": "%ade%",
          // "f[reports_performance.agency_id_filter]": "%uber%"
          // "f[fields]": "reports_performance.agency_id,reports_performance.attribute_values,reports_performance.attribute",
          // "f[pivots]": "reports_performance.attribute"
          // ...finalFilters
        })
        .appendTo(document.getElementById("performance-reports-table-look"))
        .withClassName("performance-reports-table-iframe")
        .on("look:run:start", () => {
          console.log("look run started")
          console.time("perf::look:run")
        })
        .on("look:run:complete", () => {
          console.log('look run complete')
          console.timeEnd("perf::look:run")
          toggleLookSetup(true)
        })
        .on("look:edit:start", () => {
          console.log("look edit started")
        })
        .on("look:edit:cancel", () =>
          console.log("look edit cancel")
        )
        .on("look:save:complete", () => {
          console.log("look save complete")
        })
        .on("look:delete:complete", () =>
          console.log("look delete complete")
        )
        .build()
        .connect()
        .then((l) => {
          setLook(l)
        })
        .catch((error) => {
          console.error("An unexpected error occurred", error);
        });
    }
  }, [currency, look])

  useEffect(() => {
    console.log("filters change effect", lookFilters)
    if (!!look) {
      console.log("look filters", look, lookFilters)
      look.updateFilters({
        ...lookFilters,
      })
      look.run()
    }
  }, [lookFilters, look]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        await getMetrics();
      } catch (error) {
        console.log(error);
      } finally {
      }
    };
    fetchData();
  }, [])

  useEffect(() => {
    const filterKey = ADVANCED_FILTER_MAP.find(item => item.key === "currency").filter
    setLookFilters(lf => ({ ...lf, [filterKey]: currency }))
  }, [currency])

  return (
    <ReportsContainer>
      <Tab options={TABS} selected={selectedTab} onTabChange={setSelectedTab} />
      <Content>
        <FilterContainer>
          <LeftFilters>
            <AdvancedFilters onChange={handleFilterSelection} />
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
          {
            (!isLookSetupDone || metricKeys === null) && (
              <LoaderContainer>
                <Loader size='medium' />
              </LoaderContainer>
            )
          }
          <ReportsTableContainer id="performance-reports-table-look" setupDone={isLookSetupDone}>
            <HeaderMask setupDone={isLookSetupDone} />
          </ReportsTableContainer>
          {/* <Routes>
            <Route path="performance" element={<PerformanceReport setupDone={isLookSetupDone} metricKeys={metricKeys} />} />
            <Route path="job-performance" element={<JobPerformanceReport />} />
            <Route path="*" element={<PerformanceReport setupDone={isLookSetupDone} metricKeys={metricKeys} />} />
          <Route path="*" element={<Navigate replace to="performance" />} />
        </Routes>
        <Outlet /> */}
        </WidgetContainer>
      </Content>
      {
        isColumnSelectionOpen && (
          <Modal position="center" className="ColumnSelectionModal">
            <ColumnSelection
              dimensions={REPORTS_DIMENSION_OPTIONS}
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
