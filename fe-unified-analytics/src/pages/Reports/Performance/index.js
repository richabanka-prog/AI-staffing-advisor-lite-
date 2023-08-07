import React, { useState, useEffect } from 'react';
import { LookerEmbedSDK } from '@looker/embed-sdk';

import {
  LoaderContainer,
  ReportsTableContainer,
  HeaderMask
} from './styles'

import Loader from '../../../components/common/Loader'
import { useSearchParams } from 'react-router-dom';

const getLookFilters = (filters) => {
  const finalFilters = {}
  for (let [key, value] of Object.entries(filters)) {
    finalFilters[`f[${key}]`] = value
  }
  return finalFilters
}

const PerformanceReport = ({
  currency,
  lookFilters,
  columnSelections
}) => {
  let [searchParams] = useSearchParams()
  const [look, setLook] = useState(null)
  const [isLookSetupDone, toggleLookSetup] = useState(false)

  useEffect(() => {
    const params = Object.fromEntries([...searchParams]);
    console.log("Search params in job peformance", params)
  }, [searchParams])

  useEffect(() => {
    console.log("in effect 1", currency, look)
    if (!!currency && !look) {
      console.log("Initialising performance report")
      let lookerUrl = window.__RUNTIME_CONFIG__ ? window.__RUNTIME_CONFIG__.LOOKER_URL : "";
      lookerUrl = lookerUrl.startsWith("https") ? lookerUrl : `https://${lookerUrl}`
      const parsedLookFilters = getLookFilters(lookFilters)
      console.log("Applying filters", parsedLookFilters)
      console.log("Columns selected", columnSelections?.dimensions, columnSelections?.metrics)
      console.time("perf::look:init")
      // toggleLoading(true)
      LookerEmbedSDK.init(lookerUrl);
      LookerEmbedSDK.createLookWithId("211")
        .withFilters({
          "reports_performance.currency_rate": currency,
          "reports_performance.campaign_filter": "USA - Tier 1"
          // ...((!!columnSelections?.metrics) && { ...columnSelections.metrics }),
          // "reports_performance.attribute": "CPA,CPC,Spend,Applies,CTA",
          // "reports_performance.campaign_filter": "USA - Tier 1"
        })
        .withParams({
          show_title: false,
          ...parsedLookFilters,
          // "f[reports_performance.campaign_filter]": "USA - Tier 1",
          ...((!!columnSelections?.dimensions) && { ...columnSelections.dimensions }),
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
          // toggleLoading(false)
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
  }, [currency, look, lookFilters, columnSelections])

  useEffect(() => {
    console.log("in effect 2")
    // console.log("filters change effect", lookFilters)
    setLook(null)
    // toggleShow(false)
    toggleLookSetup(false)
    // setTimeout(() => {
    //   toggleShow(true)
    // }, 100)
  }, [lookFilters, columnSelections]);

  return (
    <>
      {
        (!isLookSetupDone) && (
          <LoaderContainer>
            <Loader size='medium' />
          </LoaderContainer>
        )
      }
      <ReportsTableContainer id="performance-reports-table-look" setupDone={isLookSetupDone}>
        {/* <HeaderMask setupDone={setupDone} /> */}
      </ReportsTableContainer>
    </>
  );
}

export default PerformanceReport;