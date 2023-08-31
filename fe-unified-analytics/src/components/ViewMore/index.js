import React, { useEffect, useState } from 'react';
import { LookerEmbedSDK } from '@looker/embed-sdk';

import { ViewMoreContainer, FilterContainer, ViewMoreDBContainer, ViewMoreDb, ViewMoreFilterDb, LoaderContainer, HeaderMask } from './styles'

import { Loader } from '../common';

import { DASHBOARD_MAP, LOOKER_FILTER_KEYS, HOME_ADVANCED_FILTERS, VIEW_MORE_LOOKML_ID, UNIFIED_ANALYTICS_ORIGIN } from "../../constants/AppConstants";
import { parseFilterExpressions } from "../../utils/helpers"


const getLookerFilteWithoutDashboardId = (lookerFilter) => {
  if (!lookerFilter) return {};
  const lookerFilterCopy = { ...lookerFilter };
  delete lookerFilterCopy[LOOKER_FILTER_KEYS.DASHBOARD_ID];
  return lookerFilterCopy;
};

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
      finalFilters[`filter_data.${LOOKER_KEYS_CONV[key]}`] = value
    }
  }
  return finalFilters
}

const ViewMore = ({
  dashboards,
  dbDetails,
  lookerFilter,
  advancedFilters,
}) => {
  const [dashboard, setDashboard] = useState(null);
  const [filterDb, setFilterDb] = useState(null);
  const [lookerFilters, setLookerFilters] = useState(null);
  const [viewMoreDbId, setViewMoreDbId] = useState("")
  const [isDbSetupDone, toggleDbSetup] = useState(false);
  const [filterData, setFilterData] = useState(null);

  const setupDashboard = (d) => {
    console.log('view more dashboard setup done')
    console.timeEnd("perf::dashboard:init")
    setDashboard(d);
  }

  const getModel = () => {
    const model =
      UNIFIED_ANALYTICS_REPORT_MODEL[window.location.origin] ||
      UNIFIED_ANALYTICS_REPORT_MODEL[UNIFIED_ANALYTICS_ORIGIN.PRE_PROD];
    return model;
  };

  const filterWidgetFilters = useMemo(() => {
    let filters = null;
    if (!!dbDetails?.filtersConfig?.defaultFilters) {
      filters = dbDetails.filtersConfig.defaultFilters.map(item => item.name)
    }
    return filters;
  }, [dbDetails.filtersConfig]);

  const getFields = (filterConfigKey) => {
    const fields = [
      "filter_data.attributes",
      "filter_data.view_more_filter_json",
    ];

    if (filterConfigKey === "hiringfunnel") {
      fields.push("filter_data.conversion");
    }
    return fields;
  };

  useEffect(() => {
    const fetchAndSaveFilterData = async () => {
      const payload = {
        model: getModel(),
        view: "filter_data",
        fields: getFields(dbDetails?.filterConfigKey),
        pivots: null,
        fill_fields: null,
        filters: {
          ...getLookFilters(lookerFilter),
          "filter_data.view_more_filter": dbDetails?.filterConfigKey,
        },
        sorts: ["filter_data.attributes"],
        limit: "100",
        column_limit: "100",
        total: true,
        row_total: null,
        subtotals: null,
      };
      const response = await fetchFilterData(payload);
      if (!!response && Array.isArray(response)) {
        const filterData = response.filter(
          (filterDataValue) => !!filterDataValue?.["filter_data.attributes"]
        );
        setFilterData(filterData);
      }
    };

    if (!!lookerFilter) {
      fetchAndSaveFilterData();
    }
  }, [dbDetails?.filterConfigKey, lookerFilter]);

  useEffect(() => {
    console.log('setting id for view more', dashboards?.[dbDetails?.dashboardKey]?.id, dbDetails, dashboards)
    if (!!dashboards && dbDetails) {
      setViewMoreDbId(dashboards?.[dbDetails?.dashboardKey]?.id)
      console.time("perf::complete-setup")
    }
  }, [dashboards, dbDetails])

  useEffect(() => {
    console.log("view more db", viewMoreDbId, lookerFilter)
    if (!!viewMoreDbId && !!lookerFilter && !dashboard) {
      const combined = advancedFilters.reduce((acc, item) => ({ ...acc, ...parseFilterExpressions(item, HOME_ADVANCED_FILTERS) }), {})
      const isHiringFunnel = viewMoreDbId.includes("hiring_funnel")
      const initFilters = {
        ...getLookerFilteWithoutDashboardId(lookerFilter),
        [LOOKER_FILTER_KEYS.DASHBOARD_ID]: viewMoreDbId,
        ...combined,
        ...(isHiringFunnel && { ...lookerFilters }),
      }
      if (!isHiringFunnel) {
        // setLookerFilters(initFilters)
      }
      let lookerUrl = window.__RUNTIME_CONFIG__ ? window.__RUNTIME_CONFIG__.LOOKER_URL : "";
      lookerUrl = lookerUrl.startsWith("https") ? lookerUrl : `https://${lookerUrl}`
      console.log("Initialising view more dashboard", lookerUrl, viewMoreDbId, initFilters)
      console.time("perf::dashboard:init")
      LookerEmbedSDK.init(lookerUrl);
      LookerEmbedSDK.createDashboardWithId(viewMoreDbId)
        .appendTo(document.getElementById("view-more-db"))
        .withClassName("view-more-db-iframe")
        .withFilters(getLookerFilteWithoutDashboardId(initFilters))
        .on("dashboard:run:start", () => {
          console.log("Dashboard run started")
          console.time("perf::dashboard:run")
        }
        )
        .on("dashboard:run:complete", () => {
          console.log('Dashboard run complete')
          toggleDbSetup(true)
          console.timeEnd("perf::dashboard:run")
        }
        )
        .on("dashboard:edit:start", () => {
          console.log("Dashboard edit started")
        }
        )
        .on("dashboard:edit:cancel", () =>
          console.log("Dashboard edit cancel")
        )
        .on("dashboard:save:complete", () => {
          console.log("Dashboard save complete")
        }
        )
        .on("dashboard:delete:complete", () =>
          console.log("Dashboard delete complete")
        )
        .build()
        .connect()
        .then(setupDashboard)
        .catch((error) => {
          console.error("An unexpected error occurred", error);
        });
    }
  }, [viewMoreDbId, lookerFilter, advancedFilters, lookerFilters])

  useEffect(() => {
    console.log("Initialising filter look", dbDetails, lookerFilter)
    if (!!dbDetails && !!lookerFilter) {
      let lookerUrl = window.__RUNTIME_CONFIG__ ? window.__RUNTIME_CONFIG__.LOOKER_URL : "";
      lookerUrl = lookerUrl.startsWith("https") ? lookerUrl : `https://${lookerUrl}`
      const initFilters = {
        ...getLookerFilteWithoutDashboardId(lookerFilter),
      }
      const finalFilters = getLookFilters(initFilters)
      console.log("initialising view more filter dashboard", finalFilters)
      console.time("perf::look:init")
      const isHiringFunnel = dbDetails?.dashboardKey === "hiringFunnel"
      setTimeout(() => {
        const lookMlId = VIEW_MORE_LOOKML_ID[window.location.origin] || VIEW_MORE_LOOKML_ID[UNIFIED_ANALYTICS_ORIGIN.STAGING]
        LookerEmbedSDK.init(lookerUrl);
        LookerEmbedSDK.createLookWithId(lookMlId)
          .withFilters(initFilters)
          .withParams({
            show_title: false,
            "f[filter_data.view_more_filter]": dbDetails.filterConfigKey,
            // "f[filter_data.agency_id]": "ripple",
            ...finalFilters
          })
          .appendTo(document.getElementById("view-more-filter-db"))
          .withClassName("view-more-filter-iframe")
          .on("look:run:start", () => {
            console.log("look run started")
            console.time("perf::look:run")
          })
          .on("look:run:complete", () => {
            console.log('look run complete')
            console.timeEnd("perf::look:run")
            if (!isHiringFunnel) {
              toggleLookSetup(true)
            }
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
          .then(setupFilterDashboard)
          .catch((error) => {
            console.error("An unexpected error occurred", error);
          });
      }, 100)
    }
  }, [dbDetails, lookerFilter])

  useEffect(() => {
    console.log('looker filters', lookerFilters);
    console.log('dashboard', dashboard);
    if (!!lookerFilters && !!dashboard) {
      dashboard.updateFilters({
        ...lookerFilters
      })
      dashboard.run()
    }
  }, [lookerFilters, dashboard])

  useEffect(() => {
    if (isDbSetupDone) {
      console.timeEnd("perf::complete-setup")
    }
  }, [isDbSetupDone])

  if (!viewMoreDbId) return null;

  const onFilterChange = (filters) => {
    setLookerFilters(lf => ({
      ...lf,
      ...filters
    }))
  }

  return (
    <ViewMoreContainer>
      <FilterContainer setupDone={isDbSetupDone}>
        {!!filterData && (
          <FilterWidget
            data={filterData}
            config={dbDetails?.filtersConfig}
            filters={filterWidgetFilters}
            onFilterChange={onFilterChange}
          />
        )}
      </FilterContainer>
      <ViewMoreDBContainer>
        {!isDbSetupDone && (
          <LoaderContainer>
            <Loader size="medium" />
          </LoaderContainer>
        )}
        <ViewMoreDb id="view-more-db" setupDone={isDbSetupDone} />
      </ViewMoreDBContainer>
    </ViewMoreContainer>
  );
}

export default ViewMore;
