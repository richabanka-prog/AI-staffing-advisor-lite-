import React, { useEffect, useMemo, useState } from "react";
import { LookerEmbedSDK } from "@looker/embed-sdk";

import {
  ViewMoreContainer,
  FilterContainer,
  ViewMoreDBContainer,
  ViewMoreDb,
  LoaderContainer,
  MultiSelectDropdownContainerMobileView,
  DropdownButton,
  DropdownButtonTitle,
} from "./styles";

import Icon from "../common/Icon";
import Loader from "../common/Loader";

import FilterWidget from "../../widgets/Programmatic/FilterWidget";
import JobCompare from "../JobCompare";

import {
  LOOKER_FILTER_KEYS,
  MIXPANEL_ATTRIBUTES_KEY,
} from "../../constants/AppConstants";
import { HIRING_FUNNEL_CONFIG_HOME } from "../../constants/configs/Programmatic/HiringFunnel";

import { parseFilterExpressions } from "../../utils/helpers";
import { fetchReportsMetrics as fetchFilterData } from "../../helpers/commonHelper";
import {
  getLookFilters,
  getLookerFilterWithoutDashboardId,
  getModel,
} from "./helpers";
import BottomModal from "../common/BottomModal";
import Mixpanel from "../../services/MixPanel";

const ViewMore = ({
  dashboards,
  dbDetails,
  lookerFilter,
  advancedFilters,
  advancedFilterOptions,
  isFullPage = false,
  loaderContainerStyle = {},
}) => {
  const [dashboard, setDashboard] = useState(null);
  const [lookerFilters, setLookerFilters] = useState(null);
  const [viewMoreDbId, setViewMoreDbId] = useState("");
  const [isDbSetupDone, toggleDbSetup] = useState(false);
  const [filterData, setFilterData] = useState(null);
  const [jobCompareLinkModalOpen, setJobCompareLinkModalOpen] = useState(false);
  const [modalData, setModalData] = useState(null);
  const [isFilterDataLoading, toggleFilterDataLoading] = useState(false);
  const [isDropdownModalOpen, setIsDropdownModalOpen] = useState(false);

  const setupDashboard = (d) => {
    console.log("view more dashboard setup done");
    setDashboard(d);
  };

  const filterWidgetFilters = useMemo(() => {
    let filters = null;
    if (!!dbDetails?.filtersConfig?.defaultFilters) {
      filters = dbDetails?.filtersConfig.defaultFilters.map(
        (item) => item.name
      );
    }
    return filters;
  }, [dbDetails?.filtersConfig]);

  const getFields = () => {
    const fields = [
      "filter_data.attributes",
      "filter_data.attribute_group",
      "filter_data.attribute_label",
    ];

    if (dbDetails?.dashboardKey === HIRING_FUNNEL_CONFIG_HOME.viewMoreDbKey) {
      fields.push("filter_data.value");
    } else {
      fields.push("filter_data.sortBy");
    }

    return fields;
  };

  useEffect(() => {
    Mixpanel.trackEvent("Detailed Insights Opened", {
      [MIXPANEL_ATTRIBUTES_KEY.WIDGET_NAME]: dbDetails?.title,
    });
  }, [lookerFilter]);

  useEffect(() => {
    const fetchAndSaveFilterData = async () => {
      const sorts =
        dbDetails?.dashboardKey === HIRING_FUNNEL_CONFIG_HOME.viewMoreDbKey
          ? ["filter_data.value desc"]
          : ["filter_data.sortBy", "filter_data.attributes"];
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
      toggleFilterDataLoading(true);
      const response = await fetchFilterData(payload);
      toggleFilterDataLoading(false);
      if (!!response && Array.isArray(response)) {
        const filterData = response.filter(
          (filterDataValue) => !!filterDataValue?.["filter_data.attributes"]
        );
        setFilterData(filterData);
      }
    };

    if (!!lookerFilter && !filterData) {
      fetchAndSaveFilterData();
    }
  }, [dbDetails?.filterConfigKey, lookerFilter]);

  useEffect(() => {
    console.log(
      "setting id for view more",
      dashboards?.[dbDetails?.dashboardKey]?.id,
      dbDetails,
      dashboards
    );
    if (!!dashboards && dbDetails) {
      setViewMoreDbId(dashboards?.[dbDetails?.dashboardKey]?.id);
    }
  }, [dashboards, dbDetails]);

  useEffect(() => {
    console.log("view more db", viewMoreDbId, lookerFilter, advancedFilters);
    if (!!viewMoreDbId && !!lookerFilter && !dashboard) {
      const combined = advancedFilters?.reduce(
        (acc, item) => ({
          ...acc,
          ...parseFilterExpressions(item, advancedFilterOptions),
        }),
        {}
      );
      const initFilters = {
        ...getLookerFilterWithoutDashboardId(lookerFilter),
        [LOOKER_FILTER_KEYS.DASHBOARD_ID]: viewMoreDbId,
        ...combined,
        pixelConfig: JSON.stringify({
          width: window.innerWidth,
        }),
      };
      let lookerUrl = window.__RUNTIME_CONFIG__
        ? window.__RUNTIME_CONFIG__.LOOKER_URL
        : "";
      lookerUrl = lookerUrl.startsWith("https")
        ? lookerUrl
        : `https://${lookerUrl}`;
      console.log(
        "Initialising view more dashboard",
        lookerUrl,
        viewMoreDbId,
        initFilters
      );
      LookerEmbedSDK.init(lookerUrl);
      LookerEmbedSDK.createDashboardWithId(viewMoreDbId)
        .appendTo(document.getElementById("view-more-db"))
        .withClassName("view-more-db-iframe")
        .withFilters(getLookerFilterWithoutDashboardId(initFilters))
        .on("dashboard:run:start", () => {
          console.log("Dashboard run started");
        })
        .on("dashboard:run:complete", () => {
          console.log("Dashboard run complete");
          toggleDbSetup(true);
        })
        .on("dashboard:edit:start", () => {
          console.log("Dashboard edit started");
        })
        .on("dashboard:edit:cancel", () => console.log("Dashboard edit cancel"))
        .on("dashboard:save:complete", () => {
          console.log("Dashboard save complete");
        })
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
  }, [
    viewMoreDbId,
    lookerFilter,
    advancedFilters,
    dashboard,
    advancedFilterOptions,
  ]);

  useEffect(() => {
    if (isDbSetupDone) {
      if (!!dashboard && (!!lookerFilters || !!lookerFilter)) {
        console.log("Updating filters", {
          ...lookerFilters,
          ...lookerFilter,
          pixelConfig: JSON.stringify({
            width: window.innerWidth,
          }),
        });
        dashboard.updateFilters({
          ...lookerFilters,
          ...lookerFilter,
          pixelConfig: JSON.stringify({
            width: window.innerWidth,
          }),
        });
        dashboard.run();
      }
    }
  }, [lookerFilters, dashboard, lookerFilter, isDbSetupDone]);

  useEffect(() => {
    function listener(event) {
      console.log("view more event", event);
      if (event.data?.type === "viewMoreFilters") {
        console.log("Filter change", event.data);
        setLookerFilters((lf) => ({
          ...lf,
          ...event?.data?.payload,
        }));
      }
      if (event.data?.type === "jobCompareLink") {
        console.log("Filter change", event.data);
        setJobCompareLinkModalOpen(true);
        setModalData(event.data.payload);
      }
    }
    window.addEventListener("message", listener);
    return () => {
      window.removeEventListener("message", listener);
    };
  }, []);

  if (!viewMoreDbId) return null;

  const onFilterChange = (filters) => {
    setLookerFilters((lf) => ({
      ...lf,
      ...filters,
    }));
  };

  const handleModalClose = () => {
    setModalData(null);
    setJobCompareLinkModalOpen(false);
  };

  const loaderPosition = (() => {
    if (!isDbSetupDone && isFilterDataLoading) return "centre";
    if (!isFilterDataLoading && !isDbSetupDone) return "right";
    return "left";
  })();

  const handleDropdownOpen = () => {
    setIsDropdownModalOpen(true);
  };

  const handleBottomModalClose = () => {
    setIsDropdownModalOpen(false);
  };

  return (
    <ViewMoreContainer isFullPage={isFullPage}>
      <MultiSelectDropdownContainerMobileView>
        <DropdownButton onClick={handleDropdownOpen}>
          <DropdownButtonTitle>
            {dbDetails?.filtersConfig?.title || "Performance Metrics"}
          </DropdownButtonTitle>
          <Icon name="chevron-down" />
        </DropdownButton>
        {isDropdownModalOpen && (
          <BottomModal
            isOpen={isDropdownModalOpen}
            onClose={handleBottomModalClose}
          >
            {!!filterData && !isFilterDataLoading && (
              <FilterWidget
                data={filterData}
                config={dbDetails?.filtersConfig}
                filters={filterWidgetFilters}
                onFilterChange={onFilterChange}
                dashboardKey={dbDetails?.dashboardKey}
                setIsOpen={setIsDropdownModalOpen}
                uiConfig={{ width: window.innerWidth }}
              />
            )}
          </BottomModal>
        )}
      </MultiSelectDropdownContainerMobileView>
      <FilterContainer
        screenWidth={window.innerWidth}
        isFullPage={isFullPage}
        setupDone={!isFilterDataLoading}
      >
        {!!filterData && !isFilterDataLoading && (
          <FilterWidget
            data={filterData}
            config={dbDetails?.filtersConfig}
            filters={filterWidgetFilters}
            onFilterChange={onFilterChange}
            dashboardKey={dbDetails?.dashboardKey}
            widgetTitle={dbDetails?.title}
          />
        )}
        {isFilterDataLoading && isDbSetupDone && (
          <LoaderContainer align="left" style={loaderContainerStyle}>
            <Loader size="medium" />
          </LoaderContainer>
        )}
      </FilterContainer>
      <ViewMoreDBContainer
        screenWidth={window.innerWidth}
        isFullPage={isFullPage}
      >
        {(!isDbSetupDone || (!isDbSetupDone && isFilterDataLoading)) && (
          <LoaderContainer align={loaderPosition} style={loaderContainerStyle}>
            <Loader size="medium" />
          </LoaderContainer>
        )}
        <ViewMoreDb id="view-more-db" setupDone={isDbSetupDone} />
      </ViewMoreDBContainer>
      {jobCompareLinkModalOpen && (
        <JobCompare modalData={modalData} onClose={handleModalClose} />
      )}
    </ViewMoreContainer>
  );
};

export default ViewMore;
