import React, { useState, useEffect } from 'react';
import { LookerEmbedSDK } from '@looker/embed-sdk';

import {
  LoaderContainer,
  ReportsTableContainer,
} from './styles'

import Loader from '../../../components/common/Loader'
import { CAMPAIGN_PERFORMANCE_COLUMN_DEFAULTS, CAMPAIGN_PERFORMANCE_REPORT_LOOKML_ID, UNIFIED_ANALYTICS_ORIGIN, LOOKER_FILTER_KEYS, PERFORMANCE_REPORT_ADVANCED_FILTERS, PERFORMANCE_REPORT_LOOKER_FILTER_KEYS } from '../../../constants/AppConstants';
import { PERFORMANCE_REPORT_ROUTE_IDENTIFIER } from '../../../constants/AppRoutes';
import { useFetchCampaignPerformanceData } from '../../../api/reports';
import ReportsTableWidget from '../../../widgets/ReportsTableWidget';

const parseAdvancedFilters = (filters) => {
  // console.log("looker filter in perf", filters)
  const payload = {}
  PERFORMANCE_REPORT_ADVANCED_FILTERS.forEach(item => {
    if (!!filters[item.filter]) {
      payload[item.filter] = filters[item.filter]
    }
  })
  console.log("ad payload", payload)
  return payload
}

const parseLookerFilters = (filters) => {
  const payload = {
    [LOOKER_FILTER_KEYS.AGENCY_ID]: filters?.[PERFORMANCE_REPORT_LOOKER_FILTER_KEYS.AGENCY_ID] || "",
    [LOOKER_FILTER_KEYS.CLIENT_ID]: filters?.[PERFORMANCE_REPORT_LOOKER_FILTER_KEYS.CLIENT_ID] || "",
    [LOOKER_FILTER_KEYS.CAMPAIGN_ID]: filters?.[PERFORMANCE_REPORT_LOOKER_FILTER_KEYS.CAMPAIGN_ID] || "",
    [LOOKER_FILTER_KEYS.JOB_GROUP_ID]: filters?.[PERFORMANCE_REPORT_LOOKER_FILTER_KEYS.JOB_GROUP_ID] || "",
    [LOOKER_FILTER_KEYS.CURRENCY_RATE]: filters?.[PERFORMANCE_REPORT_LOOKER_FILTER_KEYS.CURRENCY_RATE] || "",
    [LOOKER_FILTER_KEYS.DATE]: filters?.[PERFORMANCE_REPORT_LOOKER_FILTER_KEYS.DATE] || "this month",
    // advanced filters
    ...parseAdvancedFilters(filters)
  }
  console.log("looker filter in perf", payload)
  return payload
}

const CampaignPerformanceReport = ({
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

  const {
    data: { data = [] } = {},
    isLoading,
    isFetching
  } = useFetchCampaignPerformanceData({
    "model": "ui_client_dashboard_stage",
    "view": "reports_performance",
    "pivots": [
      "reports_performance.attribute"
    ],
    "filters": {
      "reports_performance.agency_id_filter": lookFilters?.[PERFORMANCE_REPORT_LOOKER_FILTER_KEYS.AGENCY_ID] || "",
      "reports_performance.client_id_filter": lookFilters?.[PERFORMANCE_REPORT_LOOKER_FILTER_KEYS.CLIENT_ID] || "",
      "reports_performance.campaign_id_filter": lookFilters?.[PERFORMANCE_REPORT_LOOKER_FILTER_KEYS.CAMPAIGN_ID] || "",
      "reports_performance.jg_id_filter": lookFilters?.[PERFORMANCE_REPORT_LOOKER_FILTER_KEYS.JOB_GROUP_ID] || "",
      "reports_performance.currency_rate": lookFilters?.[PERFORMANCE_REPORT_LOOKER_FILTER_KEYS.CURRENCY_RATE] || "",
      "reports_performance.date_filter": lookFilters?.[PERFORMANCE_REPORT_LOOKER_FILTER_KEYS.DATE] || "this month",
      // "reports_performance.attribute": "Spend,Clicks,CPC"
      // advanced filters
      ...(!!Object.entries(parseAdvancedFilters(lookFilters)).length && { ...parseAdvancedFilters(lookFilters) }),
    },
    "total": false,
    "limit": 100,
    "fields": [
      "reports_performance.client",
      "reports_performance.campaign",
      "reports_performance.jg",
      "reports_performance.attribute_values",
      "reports_performance.attribute",
      "reports_performance.currency"
    ],
    "cache": true
  }, parseLookerFilters(lookFilters));

  console.log("campaign data", data, isLoading, isFetching)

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


  // useEffect(() => {
  //   if (!!currency && !look && !isLookLoading && canShowIframe && !!columnSelections) {
  //     console.log("Initialising performance report")
  //     let lookerUrl = window.__RUNTIME_CONFIG__ ? window.__RUNTIME_CONFIG__.LOOKER_URL : "";
  //     lookerUrl = lookerUrl.startsWith("https") ? lookerUrl : `https://${lookerUrl}`
  //     console.log("Applying filters", lookFilters)
  //     const metrics = !!columnSelections?.metrics ? { ...columnSelections.metrics } : { ...CAMPAIGN_PERFORMANCE_COLUMN_DEFAULTS.metrics.looker }
  //     const dimensions = !!columnSelections?.dimensions ? { ...columnSelections.dimensions } : { ...CAMPAIGN_PERFORMANCE_COLUMN_DEFAULTS.dimensions.looker }
  //     console.log("Columns selected", { dimensions, metrics })
  //     console.log("Pinned columns", pinnedColumns)
  //     console.time("perf::look:init")
  //     toggleLoading(true)
  //     onLookLoad(true)
  //     const lookMlId = CAMPAIGN_PERFORMANCE_REPORT_LOOKML_ID[window.location.origin] || CAMPAIGN_PERFORMANCE_REPORT_LOOKML_ID[UNIFIED_ANALYTICS_ORIGIN.STAGING]
  //     console.log({ lookMlId })
  //     document.getElementById("performance-reports-table-look").innerHTML = ""
  //     LookerEmbedSDK.init(lookerUrl);
  //     LookerEmbedSDK.createLookWithId(lookMlId)
  //       .withFilters({
  //         "reports_performance.currency_rate": currency,
  //         ...lookFilters,
  //         ...metrics,
  //         // "reports_performance.attribute": "Spend",
  //       })
  //       .withParams({
  //         show_title: false,
  //         ...dimensions,
  //         ...(!!pinnedColumns?.length && { "pinnedColumns": JSON.stringify(pinnedColumns) }),
  //         // "fields": "reports_performance.campaign,reports_performance.attribute_values,reports_performance.attribute,reports_performance.currency",
  //         "pivots": "reports_performance.attribute"
  //       })
  //       .appendTo(document.getElementById("performance-reports-table-look"))
  //       .withClassName("performance-reports-table-iframe")
  //       .on("look:run:start", () => {
  //         console.log("look run started")
  //         console.time("perf::look:run")
  //       })
  //       .on("look:run:complete", () => {
  //         console.log('look run complete')
  //         console.timeEnd("perf::look:run")
  //         toggleLookSetup(true)
  //         toggleLoading(false)
  //         onLookLoad(false)
  //       })
  //       .on("look:edit:start", () => {
  //         console.log("look edit started")
  //       })
  //       .on("look:edit:cancel", () =>
  //         console.log("look edit cancel")
  //       )
  //       .on("look:filters:changed", () =>
  //         console.log("Look filters changed")
  //       )
  //       .on("look:save:complete", () => {
  //         console.log("look save complete")
  //       })
  //       .on("look:delete:complete", () =>
  //         console.log("look delete complete")
  //       )
  //       .build()
  //       .connect()
  //       .then((l) => {
  //         console.log("init setup", l)
  //         setLook(l)
  //       })
  //       .catch((error) => {
  //         console.error("An unexpected error occurred", error);
  //       });
  //   }
  // }, [currency, look, lookFilters, columnSelections, isLookLoading, canShowIframe, pinnedColumns])

  return (
    <>
      {
        (isLoading || isFetching) && (
          <LoaderContainer>
            <Loader size='medium' />
          </LoaderContainer>
        )
      }
      {
        (!isLoading && !!data?.length) && (
          <ReportsTableWidget
            data={data}
            config={{
              "search": true,
              "pagination": true,
              "dimensionTargetKey": [
                "fields",
                "dimensions"
              ],
              "dimensionValueKey": "label_short",
              "dimensionColumnKey": "name",
              "metricsTargetKey": "pivots",
              "metricsValueKey": "key",
              "metricsDataTargetKey": "reports_performance.attribute_values",
              "metricsDataValueKey": "value",
              "currencyKey": "reports_performance.currency"
            }}
            dimensions={[
              {
                "label": "Client",
                "dataTargetKey": "reports_performance.client",
                "dataValueKey": "value"
              },
              {
                "label": "Campaign",
                "dataTargetKey": "reports_performance.campaign",
                "dataValueKey": "value"
              },
              {
                "label": "Job Group",
                "dataTargetKey": "reports_performance.jg",
                "dataValueKey": "value"
              }
            ]}
            metrics={[
              {
                "label": "Applies",
                "dataTargetKey": "Applies",
                "dataValueKey": "value"
              },
              {
                "label": "Clicks",
                "dataTargetKey": "Clicks",
                "dataValueKey": "value"
              },
              {
                "label": "CPA",
                "dataTargetKey": "CPA",
                "dataValueKey": "value"
              },
              {
                "label": "CPC",
                "dataTargetKey": "CPC",
                "dataValueKey": "value"
              },
              {
                "label": "CPH",
                "dataTargetKey": "CPH",
                "dataValueKey": "value"
              },
              {
                "label": "CTA",
                "dataTargetKey": "CTA",
                "dataValueKey": "value"
              },
              {
                "label": "Hires",
                "dataTargetKey": "Hires",
                "dataValueKey": "value"
              },
              {
                "label": "Spend",
                "dataTargetKey": "Spend",
                "dataValueKey": "value"
              }
            ]}
            prefix="reports_performance.attribute"
          />
        )
        // <ReportsTableContainer id="performance-reports-table-look" setupDone={isLookSetupDone} />
        // )
      }
    </>
  );
}

export default CampaignPerformanceReport;
