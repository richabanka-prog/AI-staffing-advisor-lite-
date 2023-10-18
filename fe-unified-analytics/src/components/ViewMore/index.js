import React, { useEffect, useMemo, useState } from 'react';
import { LookerEmbedSDK } from '@looker/embed-sdk';

import { ViewMoreContainer, FilterContainer, ViewMoreDBContainer, ViewMoreDb, ViewMoreFilterDb, LoaderContainer, HeaderMask } from './styles'

import { Loader } from '../common';

import { DASHBOARD_MAP, LOOKER_FILTER_KEYS, HOME_ADVANCED_FILTERS, VIEW_MORE_LOOKML_ID, UNIFIED_ANALYTICS_ORIGIN, DATE_OPTIONS, HIRING_FUNNEL_CONFIG_HOME } from "../../constants/AppConstants";
import { UNIFIED_ANALYTICS_REPORT_MODEL } from "../../constants/ReportsConstants"
import { parseFilterExpressions } from "../../utils/helpers"
import FilterWidget from '../../widgets/FilterWidget';
import { fetchReportsMetrics as fetchFilterData } from '../../helpers/commonHelper';
import JobCompare from '../JobCompare';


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
  if (!filters['Date']) {
    const thisMonth = DATE_OPTIONS.find(item => item.key === 'this month');
    finalFilters[`filter_data.event_publisher_date`] = thisMonth.getDateFilterString();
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
  const [lookerFilters, setLookerFilters] = useState(null);
  const [viewMoreDbId, setViewMoreDbId] = useState("")
  const [isDbSetupDone, toggleDbSetup] = useState(false);
  const [filterData, setFilterData] = useState(null);
  const [jobCompareLinkModalOpen, setJobCompareLinkModalOpen] = useState(false);
  const [modalData, setModalData] = useState(null)

  const setupDashboard = (d) => {
    console.log('view more dashboard setup done')
    setDashboard(d);
  }

  const getModel = () => {
    const model =
      UNIFIED_ANALYTICS_REPORT_MODEL[window.location.origin] ||
      UNIFIED_ANALYTICS_REPORT_MODEL[UNIFIED_ANALYTICS_ORIGIN.STAGING];
    return model;
  };

  const filterWidgetFilters = useMemo(() => {
    let filters = null;
    if (!!dbDetails?.filtersConfig?.defaultFilters) {
      filters = dbDetails.filtersConfig.defaultFilters.map(item => item.name)
    }
    return filters;
  }, [dbDetails.filtersConfig]);

  const getFields = () => {
    const fields = ["filter_data.attributes", "filter_data.attribute_group"];

    if (dbDetails?.dashboardKey === HIRING_FUNNEL_CONFIG_HOME.viewMoreDbKey) {
      fields.push("filter_data.value");
    } else {
      fields.push("filter_data.sortBy");
    }

    return fields;
  };

  useEffect(() => {
    const fetchAndSaveFilterData = async () => {
      const sorts = dbDetails?.dashboardKey === HIRING_FUNNEL_CONFIG_HOME.viewMoreDbKey ? ["filter_data.value desc"] : ["filter_data.sortBy", "filter_data.attributes"]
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
        sorts,
        limit: "100",
        column_limit: "100",
        total: false,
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
      LookerEmbedSDK.init(lookerUrl);
      LookerEmbedSDK.createDashboardWithId(viewMoreDbId)
        .appendTo(document.getElementById("view-more-db"))
        .withClassName("view-more-db-iframe")
        .withFilters(getLookerFilteWithoutDashboardId(initFilters))
        .on("dashboard:run:start", () => {
          console.log("Dashboard run started")
        }
        )
        .on("dashboard:run:complete", () => {
          console.log('Dashboard run complete')
          toggleDbSetup(true)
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
  }, [viewMoreDbId, lookerFilter, advancedFilters, lookerFilters, dashboard])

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
    function listener(event) {
      console.log("view more event", event)
      if (event.data?.type === "viewMoreFilters") {
        console.log("Filter change", event.data)
        setLookerFilters(lf => ({
          ...lf,
          ...event?.data?.payload,
        }))
      }
      if (event.data?.type === "jobCompareLink") {
        console.log("Filter change", event.data)
        setJobCompareLinkModalOpen(true);
        setModalData(event.data.payload)
      }
    }
    window.addEventListener("message", listener);
    return () => {
      window.removeEventListener("message", listener);
    }
  }, []);

  if (!viewMoreDbId) return null;

  const onFilterChange = (filters) => {
    setLookerFilters(lf => ({
      ...lf,
      ...filters
    }))
  }

  const handleModalClose = () => {
    setModalData(null);
    setJobCompareLinkModalOpen(false);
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
            dashboardKey={dbDetails?.dashboardKey}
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
      {jobCompareLinkModalOpen &&
        <JobCompare modalData={modalData} onClose={handleModalClose} /> }
    </ViewMoreContainer>
  );
}

export default ViewMore;
