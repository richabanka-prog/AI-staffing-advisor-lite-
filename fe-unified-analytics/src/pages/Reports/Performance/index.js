import React, { useState, useEffect } from 'react';
import { LookerEmbedSDK } from '@looker/embed-sdk';

import {
  LoaderContainer,
  ReportsTableContainer,
} from './styles'

import Loader from '../../../components/common/Loader'
import { CAMPAIGN_PERFORMANCE_COLUMN_DEFAULTS, CAMPAIGN_PERFORMANCE_REPORT_LOOKML_ID, UNIFIED_ANALYTICS_ORIGIN } from '../../../constants/AppConstants';
import { PERFORMANCE_REPORT_ROUTE_IDENTIFIER } from '../../../constants/AppRoutes';

const PerformanceReport = ({
  currency,
  lookFilters,
  columnSelections,
  pinnedColumns,
  onLookLoad
}) => {
  const [look, setLook] = useState(null)
  const [isLookSetupDone, toggleLookSetup] = useState(false)
  const [isLookLoading, toggleLoading] = useState(false)
  const [canShowIframe, toggleShow] = useState(false)

  useEffect(() => {
    // Push a page view event to the data layer
    window.dataLayer.push({ event: 'pageview', page: `reports/${PERFORMANCE_REPORT_ROUTE_IDENTIFIER}` });
  }, []);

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
      console.log("Initialising performance report")
      let lookerUrl = window.__RUNTIME_CONFIG__ ? window.__RUNTIME_CONFIG__.LOOKER_URL : "";
      lookerUrl = lookerUrl.startsWith("https") ? lookerUrl : `https://${lookerUrl}`
      console.log("Applying filters", lookFilters)
      const metrics = !!columnSelections?.metrics ? { ...columnSelections.metrics } : { ...CAMPAIGN_PERFORMANCE_COLUMN_DEFAULTS.metrics.looker }
      const dimensions = !!columnSelections?.dimensions ? { ...columnSelections.dimensions } : { ...CAMPAIGN_PERFORMANCE_COLUMN_DEFAULTS.dimensions.looker }
      console.log("Columns selected", { dimensions, metrics })
      console.log("Pinned columns", pinnedColumns)
      console.time("perf::look:init")
      toggleLoading(true)
      onLookLoad(true)
      const lookMlId = CAMPAIGN_PERFORMANCE_REPORT_LOOKML_ID[window.location.origin] || CAMPAIGN_PERFORMANCE_REPORT_LOOKML_ID[UNIFIED_ANALYTICS_ORIGIN.STAGING]
      console.log({ lookMlId })
      document.getElementById("performance-reports-table-look").innerHTML = ""
      LookerEmbedSDK.init(lookerUrl);
      LookerEmbedSDK.createLookWithId(lookMlId)
        .withFilters({
          "reports_performance.currency_rate": currency,
          ...lookFilters,
          ...metrics,
          // "reports_performance.attribute": "Spend",
        })
        .withParams({
          show_title: false,
          ...dimensions,
          ...(!!pinnedColumns?.length && { "pinnedColumns": JSON.stringify(pinnedColumns) }),
          // "fields": "reports_performance.campaign,reports_performance.attribute_values,reports_performance.attribute,reports_performance.currency",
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
        <ReportsTableContainer id="performance-reports-table-look" setupDone={isLookSetupDone} />
        // )
      }
    </>
  );
}

export default PerformanceReport;