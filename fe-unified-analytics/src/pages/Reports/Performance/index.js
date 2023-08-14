import React, { useState, useEffect } from 'react';
import { LookerEmbedSDK } from '@looker/embed-sdk';

import {
  LoaderContainer,
  ReportsTableContainer,
  HeaderMask
} from './styles'

import Loader from '../../../components/common/Loader'
import { CAMPAIGN_PERFORMANCE_COLUMN_DEFAULTS } from '../../../constants/AppConstants';

const PerformanceReport = ({
  currency,
  lookFilters,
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
      console.log("Initialising performance report")
      let lookerUrl = window.__RUNTIME_CONFIG__ ? window.__RUNTIME_CONFIG__.LOOKER_URL : "";
      lookerUrl = lookerUrl.startsWith("https") ? lookerUrl : `https://${lookerUrl}`
      console.log("Applying filters", lookFilters)
      console.log("Columns selected", columnSelections, columnSelections)
      console.time("perf::look:init")
      toggleLoading(true)
      onLookLoad(true)
      LookerEmbedSDK.init(lookerUrl);
      LookerEmbedSDK.createLookWithId("211")
        .withFilters({
          "reports_performance.currency_rate": currency,
          ...lookFilters,
          ...((!!columnSelections?.metrics) ? { ...columnSelections.metrics } : { ...CAMPAIGN_PERFORMANCE_COLUMN_DEFAULTS.metrics.looker }),
          // "reports_performance.attribute": "CPA,CPC,Spend,Applies,CTA",
        })
        .withParams({
          show_title: false,
          ...((!!columnSelections?.dimensions) ? { ...columnSelections.dimensions } : { ...CAMPAIGN_PERFORMANCE_COLUMN_DEFAULTS.dimensions.looker }),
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
          <ReportsTableContainer id="performance-reports-table-look" setupDone={isLookSetupDone}>
            {/* <HeaderMask setupDone={setupDone} /> */}
          </ReportsTableContainer>
        )
      }
    </>
  );
}

export default PerformanceReport;