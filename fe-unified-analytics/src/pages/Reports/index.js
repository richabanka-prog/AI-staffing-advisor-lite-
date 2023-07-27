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

import {
  REPORTS_METRIC_GROUPS,
  REPORTS_DIMENSION_OPTIONS,
  REPORTS_ADVANCED_FILTERS,
  REPORTS_FILTERS,
  LOOKER_FILTER_KEYS,
  REPORTS_LOOKER_FILTER_KEYS
} from '../../constants/AppConstants';
import { fetchReportsMetrics } from '../../helpers/commonHelper';
import JobPerformanceReport from './JobPerformance';

const TABS = [
  // { id: 1, title: "Job performance analysis", route: "job-performance" },
  { id: 2, title: "Performance", route: "performance" },
]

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
  const filterKey = REPORTS_ADVANCED_FILTERS.find(item => item.key === key).filter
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
  currency,
  showPublisherFilter,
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
  const [showIframe, toggleShow] = useState(true)
  const [colSelections, setColSelections] = useState(null)

  async function getMetrics() {
    const metricsData = await fetchReportsMetrics({
      "model": "ui_client_dashboard_prod",
      "view": "reports_performance",
      "fields": ["reports_performance.attribute"],
      "filters": { "reports_performance.date_filter": selectedDate || "this month" },
      "total": false
    });
    console.log("metrics", metricsData)

    setMetricKeys(parseMetrics(metricsData))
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

    setLook(null)
    toggleShow(false)
    toggleLookSetup(false)
    setTimeout(() => {
      toggleShow(true)
    }, 100)
  }

  const handleFilterSelection = (filters) => {
    console.log("filter selection", { filters })
    setFilters(filters)
    if (!!filters?.length) {
      const combined = filters.reduce((acc, item) => ({ ...acc, ...parseFilterExpressions(item) }), {})
      console.log({ combined })
      setLookFilters(lf => ({
        ...lf,
        ...combined
      }))
    } else {
      setLookFilters(lf => {
        const final = {}
        for (let key in lf) {
          if (!REPORTS_ADVANCED_FILTERS.find(i => i.filter === key)) {
            final[key] = lf[key]
          }
        }
        return final
      })
    }
  }

  useEffect(() => {
    if (!!currency && !look && showIframe) {
      console.log("Initialising reports table look")
      let lookerUrl = window.__RUNTIME_CONFIG__ ? window.__RUNTIME_CONFIG__.LOOKER_URL : "";
      lookerUrl = lookerUrl.startsWith("https") ? lookerUrl : `https://${lookerUrl}`
      console.log("Applying filters", lookFilters)
      console.log("Columns selected", colSelections?.dimensions, colSelections?.metrics)
      console.time("perf::look:init")
      LookerEmbedSDK.init(lookerUrl);
      LookerEmbedSDK.createLookWithId("211")
        .withFilters({
          "reports_performance.currency_rate": currency,
          ...((!!colSelections?.metrics) && { ...colSelections.metrics }),
          // "reports_performance.attribute": "CPA,CPC,Spend,Applies,CTA",
          ...lookFilters
        })
        .withParams({
          show_title: false,
          ...((!!colSelections?.dimensions) && { ...colSelections.dimensions }),
          // "fields": "reports_performance.attribute_values,reports_performance.attribute,reports_performance.client",
          "pivots": "reports_performance.attribute"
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
        .on("look:filters:changed", () =>
          console.log("Look filters changed")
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
          console.log("init setup", l)
          setLook(l)
        })
        .catch((error) => {
          console.error("An unexpected error occurred", error);
        });
    }
  }, [currency, look, showIframe, colSelections, lookFilters])

  useEffect(() => {
    console.log("filters change effect", lookFilters)
    setLook(null)
    toggleShow(false)
    toggleLookSetup(false)
    setTimeout(() => {
      toggleShow(true)
    }, 100)
  }, [lookFilters]);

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
    const params = Object.fromEntries([...searchParams]);
    console.log("params in url", params)
    const {
      [LOOKER_FILTER_KEYS.AGENCY_ID]: agencyId = "",
      [LOOKER_FILTER_KEYS.CLIENT_ID]: clientId = "",
      [LOOKER_FILTER_KEYS.CAMPAIGN_ID]: campaignId = "",
      [LOOKER_FILTER_KEYS.JOB_GROUP_ID]: jobGroupId = "",
    } = params || {};
    setLookFilters(lf => ({
      ...lf,
      [REPORTS_LOOKER_FILTER_KEYS.AGENCY_ID]: agencyId,
      [REPORTS_LOOKER_FILTER_KEYS.CLIENT_ID]: clientId,
      [REPORTS_LOOKER_FILTER_KEYS.CAMPAIGN_ID]: campaignId,
      [REPORTS_LOOKER_FILTER_KEYS.JOB_GROUP_ID]: jobGroupId
    }));
  }, [searchParams]);

  useEffect(() => {
    const filterKey = REPORTS_FILTERS.find(item => item.key === "currency").filter
    setLookFilters(lf => ({ ...lf, [filterKey]: currency }))
  }, [currency])

  const  getDimensions = () => {
    if(showPublisherFilter){
      return REPORTS_DIMENSION_OPTIONS
    }
    return REPORTS_DIMENSION_OPTIONS.filter(dimensionOption => dimensionOption.title.toLowerCase() !== 'publisher')
  }

  return (
    <ReportsContainer>
      <Tab options={TABS} selected={selectedTab} onTabChange={setSelectedTab} />
      <Content>
        <FilterContainer>
          <LeftFilters>
            <AdvancedFilters onChange={handleFilterSelection} showPublisherFilter={showPublisherFilter} />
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
          {
            showIframe && (
              <ReportsTableContainer id="performance-reports-table-look" setupDone={isLookSetupDone}>
                <HeaderMask setupDone={isLookSetupDone} />
              </ReportsTableContainer>
            )
          }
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
              dimensions={getDimensions()}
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
