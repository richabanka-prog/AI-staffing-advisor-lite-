import React, { useEffect, useMemo, useState } from "react";
import { useLocation, useNavigate, useSearchParams } from "react-router-dom";
import { useShallow } from "zustand/react/shallow";
import { startOfMonth, subMonths, isSameDay, isAfter } from "date-fns";

import {
  CareerAndJobSiteContainer,
  Body,
  EmptyContainer,
  Header,
  TabContainer,
  Row,
  SkeletonContainer,
  LoadingContainer,
} from "./styles";

import Loader from "../../components/common/Loader";
import Tab from "../../components/common/Tab";
import WidgetLoader from "../../components/common/WidgetLoader";
import ReportDownloadForm from "../Reports/ReportDownloadForm";
import Modal from "../../components/common/Modal";
import Upgrade from "../../components/common/Locked";
import { alert } from "../../components/common/Toast";
import Subheader from "../../components/common/Subheader";

import {
  CAREER_SITE_IDENTIFIERS,
  JOB_SITE_IDENTIFIERS,
  LOOKER_FILTER_KEYS,
  CRM_IDENTIFIERS,
  EMAIL_LS_KEY,
  DEFAULT_COUNTRY_MAP_AMAZON,
} from "../../constants/AppConstants";
import Mixpanel from "../../services/MixPanel";

import { useGlobalDataStore, useGlobalFiltersStore } from "../../stores/global";
import {
  getSelectedEntityName,
  searchHierarchyAcrossProducts,
} from "../../utils/searchHelpers";
import {
  buildPayload,
  getFiltersForDashboard,
  isProductLocked,
  TAB_CUSTOM_STYLES,
  TAB_OPTIONS,
  getLocalFilters,
  parseDownloadedFile,
  getOrderedWidgets,
} from "./helpers";
import {
  useFetchCampaigns,
  useFetchCareerSiteWidgetsData,
  useFetchJobSiteWidgetsData,
  useFetchSources,
} from "../../api/careerSite";
import { getItemFromLocalStorage } from "../../helpers/localStorageHelpers";
import { parseDateToCurrentTimezone } from "../../utils/dateHelpers";
import { downloadWidget } from "../../apiHandlers/common";
import { DOWNLOAD_FORMAT_OPTIONS } from "../../components/common/DetailedInsightsAPI/helpers";

const CareerAndJobSite = () => {
  let [searchParams] = useSearchParams();
  let location = useLocation();
  let navigate = useNavigate();

  const {
    hierarchy,
    products,
    metadata,
  } = useGlobalDataStore(
    useShallow((state) => ({
      hierarchy: state.hierarchy,
      products: state.products,
      metadata: state.metadata,
    }))
  );

  const {
    globalFilters,
    currentProduct
  } = useGlobalFiltersStore(
    useShallow((state) => ({
      globalFilters: state.globalFilters,
      currentProduct: state.currentProduct,
    }))
  );

  const [selectedTab, setSelectedTab] = useState("");
  const [localFilters, setLocalFilters] = useState(null)
  const [isDownloadPopupOpen, toggleDownloadPopup] = useState(false);
  const [isDownloading, toggleDownloading] = useState(false);
  const [widgetToDownload, setWidgetToDownload] = useState(null);
  const [tabIdentifiers, setTabIdentifiers] = useState(null);

  const { data: { data: campaigns = [] } = [], isLoading: isCampaignsLoading } =
    useFetchCampaigns(
      buildPayload(
        getFiltersForDashboard(globalFilters),
        "career_site_events.utm_campaign",
        // models
      )
    );

  const { data: { data: sources = [] } = [], isLoading: isSourcesLoading } =
    useFetchSources(
      buildPayload(
        getFiltersForDashboard(globalFilters),
        "career_site_events.utm_source",
        // models
      )
    );

  const combinedFilters = useMemo(() => {
    let useOldNewTable = "OLD"
    const date = globalFilters[LOOKER_FILTER_KEYS.DATE]
    const startDate = parseDateToCurrentTimezone(date?.split(" ")?.[0] || "")
    if (!!startDate) {
      const threeMonthsAgo = startOfMonth(subMonths(new Date(), 3))
      if (isSameDay(startDate, threeMonthsAgo) || isAfter(startDate, threeMonthsAgo)) {
        useOldNewTable = "NEW"
      }
    }
    const { [LOOKER_FILTER_KEYS.DATE]: dateGlobal, ...filters } = globalFilters
    const email = getItemFromLocalStorage(EMAIL_LS_KEY)
    const defaultCountry = (() => {
      const country = DEFAULT_COUNTRY_MAP_AMAZON.find(item => item.email === email)
      return country?.defaultCountry || ""
    })()
    const combined = {
      date: dateGlobal,
      useOldNewTable,
      ...getFiltersForDashboard(globalFilters),
      ...(!!campaigns?.length && selectedTab === TAB_OPTIONS[0]?.title && { campaigns: JSON.stringify(campaigns) }),
      ...(!!sources?.length && selectedTab === TAB_OPTIONS[0]?.title && { sources: JSON.stringify(sources) }),
      ...(selectedTab === TAB_OPTIONS[0]?.title && { defaultCountry }),
      ...localFilters,
    };
    return combined;
  }, [globalFilters, selectedTab, campaigns, sources, localFilters]);

  const isLoading = !products?.length || !hierarchy || !globalFilters[LOOKER_FILTER_KEYS.ACCOUNT_ID];

  const widgets = useMemo(() => {
    if (!metadata?.apiDashboards || !selectedTab) return []
    const widgetMap = getOrderedWidgets(metadata?.apiDashboards, selectedTab)
    return widgetMap
  }, [metadata?.apiDashboards, selectedTab])

  const configs = useMemo(() => {
    if (!widgets?.length) return []
    const widgetsConfig = widgets
      ?.flatMap(row => row)
      ?.reduce((acc, widget) => ({ ...acc, [widget.widgetId]: widget.config }), {})

    return widgetsConfig
  }, [widgets])

  const apiResponse = selectedTab === TAB_OPTIONS[0]?.title ? useFetchCareerSiteWidgetsData(buildPayload({
    filters: combinedFilters,
    widgets: widgets?.flatMap(row => row)?.filter(widget => !widget.widgetId.startsWith("cs_time_distribution")),
    enabled: !isLoading,
  })) : useFetchJobSiteWidgetsData(buildPayload({
    filters: combinedFilters,
    widgets: widgets?.flatMap(row => row)?.filter(widget => !widget.widgetId.startsWith("cs_time_distribution")),
    enabled: !isLoading,
  }));

  const loaders = useMemo(() => {
    if (!widgets?.length) return {}
    const allWidgets = widgets?.flatMap(row => row)
    const widgetLoaders = allWidgets
      .reduce((acc, { widgetId }, index) => {
        const isLoading = apiResponse[index]?.isLoading || apiResponse[index]?.isIdle
        return { ...acc, [widgetId]: !!isLoading }
      }, {})
    return widgetLoaders
  }, [apiResponse, widgets])

  const widgetDataMap = useMemo(() => {
    if (!widgets?.length) return []
    const allWidgets = widgets?.flatMap(row => row)
    const widgetData = allWidgets
      .reduce((acc, { widgetId }, index) => {
        const data = apiResponse[index]?.data
        if (!data) return { ...acc, [widgetId]: [] }
        return { ...acc, [widgetId]: data?.data?.data || [] }
      }, {})
    return widgetData
  }, [apiResponse, widgets])

  const handleFilterChange = (filters) => {
    if (Array.isArray(filters)) {
      const final = filters.reduce((acc, { field, value }) => ({ ...acc, [field]: value }), {})
      setLocalFilters(lf => ({ ...lf, ...final }))
    } else {
      setLocalFilters(lf => ({
        ...lf,
        [filters.field]: filters.value
      }))
    }
  }

  const handleDownloadSubmit = async (opt) => {
    if (!!widgetToDownload) {
      toggleDownloading(true)
      try {
        const widget = widgets?.flatMap(row => row).find(widget => widget.widgetId === widgetToDownload)
        const payload = widget.buildPayload({ filters: combinedFilters })
        const params = { format: opt }
        const response = await downloadWidget({ payload, apiIdentifier: widget.widgetId, params, productId: CRM_IDENTIFIERS.apiIdentifierKey })
        parseDownloadedFile({ response, format: opt, name: widget.downloadedFileName })
        toggleDownloading(false)
        toggleDownloadPopup(false)
      } catch (error) {
        console.log("Error during widget download", error)
        alert("Error in downloading report. Please try again later.", "error")
        toggleDownloading(false)
      }
    }
  }

  useEffect(() => {
    const config = selectedTab === TAB_OPTIONS[0]?.title ? CAREER_SITE_IDENTIFIERS : JOB_SITE_IDENTIFIERS
    if (!!metadata?.apiDashboards?.[config.dashboardMapIdentifierKey]?.main?.length) {
      setLocalFilters(getLocalFilters({ sources, campaigns, selectedTab }))
    }
  }, [metadata?.apiDashboards, JSON.stringify(sources), JSON.stringify(campaigns), selectedTab])

  const handleTabChange = (tab) => {
    // setEmbedUrl("");
    // setSelectedTab(tab?.title)
    // setTabIdentifiers(tab?.config);
    const params = Object.fromEntries([...searchParams]);
    if (!!params[LOOKER_FILTER_KEYS.FILTER_ID]) {
      delete params[LOOKER_FILTER_KEYS.FILTER_ID]
    }
    // const dashboards = apiDashboards[tab?.config?.dashboardMapIdentifierKey]
    // const dashboardId = dashboards?.id
    // params[LOOKER_FILTER_KEYS.DASHBOARD_ID] = dashboardId
    const urlSearchParams = "?" + new URLSearchParams(params).toString();
    navigate({
      pathname: tab?.route,
      search: urlSearchParams,
    });
  }

  useEffect(() => {
    const tab = TAB_OPTIONS.find((item) => item.route === location.pathname);
    const toSet = tab?.title;
    setSelectedTab(toSet);
    setTabIdentifiers(tab?.config);
  }, [location.pathname]);

  useEffect(() => {
    Mixpanel.trackEvent("Career and Job Site Analytics Opened", {});
  }, []);

  const Load = (flex = "1", key) => (
    <LoadingContainer style={{ flex }} key={key}>
      <WidgetLoader />
    </LoadingContainer>
  )

  const doesBothCsJsExist = products?.filter(item => [CAREER_SITE_IDENTIFIERS.productKey, JOB_SITE_IDENTIFIERS.productKey].includes(item.productKey))?.length == 2

  const isLocked = isProductLocked({ products, hierarchy, globalFilters, currentProduct });

  if (isLocked && !isLoading) {
    const results = searchHierarchyAcrossProducts(hierarchy, globalFilters);
    const entity =
      results?.name?.[LOOKER_FILTER_KEYS.SUB_ACCOUNT_ID] ||
      results?.name?.[LOOKER_FILTER_KEYS.ACCOUNT_ID] ||
      "";
    return (
      <Upgrade entity={entity} {...CAREER_SITE_IDENTIFIERS.unlockDetails} />
    );
  }

  return (
    <CareerAndJobSiteContainer>
      <Header isTabView={doesBothCsJsExist}>
        {
          doesBothCsJsExist && (
            <TabContainer>
              <Tab
                options={TAB_OPTIONS}
                selected={selectedTab}
                onTabChange={handleTabChange}
                linkKey="route"
                tabOptionStyle={TAB_CUSTOM_STYLES}
              />
            </TabContainer>
          )
        }
        <Subheader
          title={doesBothCsJsExist ? "" : currentProduct?.display}
          entity={
            getSelectedEntityName(hierarchy, globalFilters, tabIdentifiers).name
          }
          entityType={
            getSelectedEntityName(hierarchy, globalFilters, tabIdentifiers).type
          }
          filters={combinedFilters}
          filtersDisabled={isLoading}
        />
      </Header>
      <Body>
        {
          (!isLoading && !!widgets?.length) && widgets.map(row => (
            <Row key={row[0]?.widgetId}>
              {
                row.map(widget => (
                  loaders[widget.widgetId] ? Load(widget.widgetPosition.width, widget.widgetId) : (
                    <SkeletonContainer style={{ flex: widget.widgetPosition.width }} key={widget.widgetId}>
                      <widget.Component
                        data={widgetDataMap[widget.widgetId]}
                        config={configs[widget.widgetId]}
                        filters={!!widget?.buildFilterProps ? widget?.buildFilterProps({ filters: combinedFilters, config: configs[widget.widgetId] }) : null}
                        onFilterChange={handleFilterChange}
                        onDownload={() => {
                          toggleDownloadPopup(true)
                          setWidgetToDownload(widget.widgetId)
                        }}
                      />
                    </SkeletonContainer>
                  )
                ))
              }
            </Row>
          ))
        }
        {
          isLoading && (
            <EmptyContainer>
              <Loader size="medium" />
            </EmptyContainer>
          )
        }
        {
          isDownloadPopupOpen && (
            <Modal position="center" className="WidgetDownloadModal" onClose={toggleDownloadPopup}>
              <ReportDownloadForm
                options={DOWNLOAD_FORMAT_OPTIONS}
                showLoadingIcon
                isLoading={isDownloading}
                onSubmit={handleDownloadSubmit}
                onClose={() => {
                  toggleDownloadPopup(false)
                }} />
            </Modal>
          )
        }
      </Body>
    </CareerAndJobSiteContainer>
  );
};

export default CareerAndJobSite;
