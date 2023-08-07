import React, { useState, useEffect } from 'react';
import { LookerEmbedSDK } from '@looker/embed-sdk';

import {
  LoaderContainer,
  ReportsTableContainer,
} from './styles'

import Loader from '../../../components/common/Loader'
import { JOB_IP_PERFORMANCE_REPORT_LOOKML_ID, JOB_PERFORMANCE_COLUMN_DEFAULTS, UNIFIED_ANALYTICS_ORIGIN } from '../../../constants/AppConstants';
import { JOB_PERFORMANCE_REPORT_ROUTE_IDENTIFIER } from '../../../constants/AppRoutes';

const JobPerformanceReport = ({
  lookFilters,
  currency,
  columnSelections,
  pinnedColumns,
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
    toggleLoading(false)
    setTimeout(() => {
      toggleShow(true)
    }, 100)

  }, [lookFilters, columnSelections]);

  useEffect(() => {
    if (!!currency && !look && !isLookLoading && canShowIframe && !!columnSelections) {
      console.log("Initialising job performance report")
      let lookerUrl = window.__RUNTIME_CONFIG__ ? window.__RUNTIME_CONFIG__.LOOKER_URL : "";
      lookerUrl = lookerUrl.startsWith("https") ? lookerUrl : `https://${lookerUrl}`
      console.log("Applying filters", lookFilters)
      const metrics = !!columnSelections?.metrics ? { ...columnSelections.metrics } : { ...JOB_PERFORMANCE_COLUMN_DEFAULTS.metrics.looker }
      const dimensions = !!columnSelections?.dimensions ? { ...columnSelections.dimensions } : { ...JOB_PERFORMANCE_COLUMN_DEFAULTS.dimensions.looker }
      console.log("Columns selected", { dimensions, metrics })
      console.log("Pinned columns", pinnedColumns)
      console.time("perf::look:init")
      toggleLoading(true)
      onLookLoad(true)
      const lookMlId = JOB_IP_PERFORMANCE_REPORT_LOOKML_ID[window.location.origin] || JOB_IP_PERFORMANCE_REPORT_LOOKML_ID[UNIFIED_ANALYTICS_ORIGIN.STAGING]
      console.log({ lookMlId })
      document.getElementById("job-performance-reports-table-look").innerHTML = ""
      LookerEmbedSDK.init(lookerUrl);
      LookerEmbedSDK.createLookWithId(lookMlId)
        .withFilters({
          "job_ip_performance_report.currency_rate": currency,
          ...lookFilters,
          ...metrics,
          // "job_ip_performance_report.attribute": "Spend,Clicks",
        })
        .withParams({
          show_title: false,
          ...dimensions,
          ...(!!pinnedColumns?.length && { "pinnedColumns": JSON.stringify(pinnedColumns) }),
          // "fields": "job_ip_performance_report.job_title,job_ip_performance_report.job_ref_number,job_ip_performance_report.device_type,job_ip_performance_report.attribute_values,job_ip_performance_report.attribute,job_ip_performance_report.currency",
          // "fields": "job_ip_performance_report.attribute_values,job_ip_performance_report.attribute,job_ip_performance_report.currency,job_ip_performance_report.joveo_state,job_ip_performance_report.joveo_city,job_ip_performance_report.client",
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
  }, [currency, look, lookFilters, columnSelections, isLookLoading, canShowIframe, pinnedColumns])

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
        // canShowIframe && (
        <ReportsTableContainer id="job-performance-reports-table-look" setupDone={isLookSetupDone} />
        // )
      }
    </>
  );
}

export default JobPerformanceReport;