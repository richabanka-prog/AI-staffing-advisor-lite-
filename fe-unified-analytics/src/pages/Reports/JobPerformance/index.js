import React, { useState, useEffect } from 'react';
import { LookerEmbedSDK } from '@looker/embed-sdk';

import {
  LoaderContainer,
  ReportsTableContainer,
  HeaderMask
} from './styles'

import Loader from '../../../components/common/Loader'
import { JOB_PERFORMANCE_COLUMN_DEFAULTS } from '../../../constants/AppConstants';

const JobPerformanceReport = ({
  lookFilters,
  currency,
  columnSelections,
  onLookLoad
}) => {
  const [look, setLook] = useState(null)
  const [isLookSetupDone, toggleLookSetup] = useState(false)
  const [isLookLoading, toggleLoading] = useState(false)
  const [canShowIframe, toggleShow] = useState(false)

  useEffect(() => {
    setLook(null)
    toggleShow(false)
    toggleLookSetup(false)
    setTimeout(() => {
      toggleShow(true)
    }, 100)

  }, [lookFilters, columnSelections]);

  useEffect(() => {
    if (!!currency && !look && !isLookLoading && canShowIframe) {
      console.log("Initialising job performance report")
      let lookerUrl = window.__RUNTIME_CONFIG__ ? window.__RUNTIME_CONFIG__.LOOKER_URL : "";
      lookerUrl = lookerUrl.startsWith("https") ? lookerUrl : `https://${lookerUrl}`
      console.log("Applying filters", lookFilters)
      console.log("Columns selected", columnSelections?.dimensions, columnSelections?.metrics)
      console.time("perf::look:init")
      toggleLoading(true)
      onLookLoad(true)
      LookerEmbedSDK.init(lookerUrl);
      LookerEmbedSDK.createLookWithId("212")
        .withFilters({
          "job_ip_performance_report.currency_rate": currency,
          ...lookFilters,
          // "job_ip_performance_report.publisher_bid_type": "CPC",
          ...((!!columnSelections?.metrics) ? { ...columnSelections.metrics } : { ...JOB_PERFORMANCE_COLUMN_DEFAULTS.metrics.looker }),
          // "job_ip_performance_report.attribute": "CPA,CPC,CTA",
        })
        .withParams({
          show_title: false,
          ...((!!columnSelections?.dimensions) ? { ...columnSelections.dimensions } : { ...JOB_PERFORMANCE_COLUMN_DEFAULTS.dimensions.looker }),
          // "fields": "job_ip_performance_report.attribute_values,job_ip_performance_report.attribute,job_ip_performance_report.joveo_state,job_ip_performance_report.joveo_city",
          "pivots": "job_ip_performance_report.attribute"
        })
        .appendTo(document.getElementById("job-performance-reports-table-look"))
        .withClassName("job-performance-reports-table-iframe")
        .on("look:run:start", () => {
          console.log("look run started")
          console.time("perf::look:run")
        })
        .on("look:run:complete", () => {
          console.log('look run complete')
          console.timeEnd("perf::look:run")
          toggleLookSetup(true)
          toggleLoading(false)
          onLookLoad(false)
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
  }, [currency, look, lookFilters, columnSelections, isLookLoading, canShowIframe])

  useEffect(() => {
    function listener(event) {
      console.log("Job performance table event", event)
      if (event.data?.type === "reportLoaded") {
        console.log("Job performance report loaded", event.data)
        // toggleLookSetup(true)
      }
    }
    window.addEventListener("message", listener);
    return () => {
      window.removeEventListener("message", listener);
    }
  }, []);

  return (
    <>
      {
        (!isLookSetupDone) && (
          <LoaderContainer>
            <Loader size='medium' />
          </LoaderContainer>
        )
      }
      {
        canShowIframe && (
          <ReportsTableContainer id="job-performance-reports-table-look" setupDone={isLookSetupDone}>
            {/* <HeaderMask setupDone={setupDone} /> */}
          </ReportsTableContainer>
        )
      }
    </>
  );
}

export default JobPerformanceReport;