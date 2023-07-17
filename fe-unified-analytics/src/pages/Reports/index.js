import React, { useState, useEffect } from 'react';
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
  HeaderMask
} from './styles'

import column from '../../assets/icons/column.svg'

import Tab from '../../components/common/Tab'
import Datepicker from "../../components/common/Datepicker";
import Modal from '../../components/common/Modal';
import ColumnSelection from '../../components/ColumnSelection';
import ReportsFilters from '../../components/ReportsFilters';
import ReportsTableWidget from '../../widgets/ReportsTableWidget';
import { REPORTS_TABLE } from '../../constants/SampleData';
import { REPORTS_TABLE_CONFIG } from '../../constants/AppConstants';

const TABS = [
  { id: 1, title: "Job performance analysis" },
  { id: 2, title: "Performance" }
]

const Reports = () => {
  const [selectedTab, setSelectedTab] = useState("Job performance analysis")
  const [selectedDate, setSelectedDate] = useState(null);
  const [isColumnSelectionOpen, toggleColumnSelection] = useState(false)
  const [columnSelections, setColumnSelections] = useState(null)
  const [isLookSetupDone, toggleLookSetup] = useState(false)

  const onDateChange = (date) => {
    console.log({ date })
    setSelectedDate(date)
  }

  const handleColumnSelection = (columns) => {
    console.log({ columns })
    setColumnSelections(columns)
    toggleColumnSelection(false)
  }

  useEffect(() => {
    console.log("Initialising reports table look")
    let lookerUrl = window.__RUNTIME_CONFIG__ ? window.__RUNTIME_CONFIG__.LOOKER_URL : "";
    lookerUrl = lookerUrl.startsWith("https") ? lookerUrl : `https://${lookerUrl}`
    console.log("initialising view more reports table dashboard")
    console.time("perf::look:init")
    setTimeout(() => {
      LookerEmbedSDK.init(lookerUrl);
      LookerEmbedSDK.createLookWithId("211")
        // .withFilters(initFilters)
        .withParams({
          show_title: false,
          "f[filter_data.view_more_filter]": "hiringfunnel",
          // "f[filter_data.agency_id]": "ripple",
          // ...finalFilters
        })
        .appendTo(document.getElementById("reports-table-look"))
        .withClassName("reports-table-iframe")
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
        .then(() => { })
        .catch((error) => {
          console.error("An unexpected error occurred", error);
        });
    }, 100)
  }, [])

  return (
    <ReportsContainer>
      <Tab options={TABS} selected={selectedTab} onTabChange={setSelectedTab} />
      <Content>
        <FilterContainer>
          <LeftFilters>
            <ReportsFilters />
          </LeftFilters>
          <RightFilters>
            <Datepicker selected={selectedDate} onChange={onDateChange} />
            <Button onClick={() => {
              toggleColumnSelection(!isColumnSelectionOpen)
            }}>
              <img src={column} alt="column" />
              Select columns
            </Button>
          </RightFilters>
        </FilterContainer>
        <WidgetContainer>

          <ReportsTableContainer id="reports-table-look" setupDone={isLookSetupDone}>
            <HeaderMask setupDone={isLookSetupDone} />
          </ReportsTableContainer>
          {/* <ReportsTableWidget
            data={REPORTS_TABLE}
            config={REPORTS_TABLE_CONFIG}
            dimensions={[
              {
                label: "Client",
                dataTargetKey: "reports_performance.agency_id",
                dataValueKey: "value"
              },
              {
                label: "Campaign",
                dataTargetKey: "reports_performance.campaign",
                dataValueKey: "value"
              },
              {
                label: "Date",
                dataTargetKey: "reports_performance.date",
                dataValueKey: "value"
              }
            ]}
            metrics={[
              {
                label: "Applies",
                dataTargetKey: "Applies",
                dataValueKey: "value"
              },
              {
                label: "Clicks",
                dataTargetKey: "Clicks",
                dataValueKey: "value"
              },
              {
                label: "Spend",
                dataTargetKey: "Spend",
                dataValueKey: "value"
              }
            ]}
          /> */}
        </WidgetContainer>
      </Content>
      {
        isColumnSelectionOpen && (
          <Modal position="center" className="ColumnSelectionModal">
            <ColumnSelection
              selections={columnSelections}
              onSubmit={handleColumnSelection}
              onClose={() => {
                toggleColumnSelection(false)
              }} />
          </Modal>
        )
      }
    </ReportsContainer>
  );
}

export default Reports;
