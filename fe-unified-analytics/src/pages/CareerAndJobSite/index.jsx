import { useEffect, useMemo, useState } from "react";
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
} from "./styles";

import Loader from "../../components/common/Loader";
import Tab from "../../components/common/Tab";
import WidgetLoader from "../../components/common/WidgetLoader";
import ReportDownloadForm from "../../components/common/ReportDownloadForm";
import Modal from "../../components/common/Modal";
import Upgrade from "../Upgrade";
import { alert } from "../../components/common/Toast";
import Subheader from "../../components/common/Subheader";
import WidgetSkeleton from "../../components/common/WidgetSkeleton";

import {
  CAREER_SITE_IDENTIFIERS,
  JOB_SITE_IDENTIFIERS,
  GLOBAL_FILTER_KEYS,
  CRM_IDENTIFIERS,
  LOCAL_STORAGE_KEYS,
  DEFAULT_COUNTRY_MAP_AMAZON,
} from "../../constants/AppConstants";
import Mixpanel from "../../services/MixPanel";

import { useGlobalDataStore, useGlobalFiltersStore } from "../../stores/global";
import { getSelectedEntityName, searchHierarchyAcrossProducts } from "../../utils/searchHelpers";
import {
  buildPayload,
  isProductLocked,
  TAB_CUSTOM_STYLES,
  TAB_OPTIONS,
  getLocalFilters,
  parseDownloadedFile,
  getOrderedWidgets,
  buildPayloadForDashboard,
  CAREER_SITE_CAMPAIGNS_KEY,
  CAREER_SITE_SOURCES_KEY,
  processCampaignsAndSources,
} from "./helpers";
import { useFetchCampaigns, useFetchSources } from "../../api/careerSite";
import { getItemFromLocalStorage } from "../../helpers/localStorageHelpers";
import { parseDateToCurrentTimezone } from "../../utils/dateHelpers";
import { downloadWidget } from "../../apiHandlers/common";
import { DOWNLOAD_FORMAT_OPTIONS } from "../../components/common/DetailedInsightsAPI/helpers";
import { useFetchWidgetsData, useFetchWidgetsForDashboard } from "../../api/common";
import { getDashboardIdForProduct } from "../../utils/helpers";

const CareerAndJobSite = () => {
  let [searchParams] = useSearchParams();
  let location = useLocation();
  let navigate = useNavigate();

  const { hierarchy, products, dashboards, demoAccounts } = useGlobalDataStore(
    useShallow((state) => ({
      hierarchy: state.hierarchy,
      products: state.products,
      dashboards: state.dashboards,
      demoAccounts: state.demoAccounts,
    }))
  );

  const { globalFilters, currentProduct, dateFormat } = useGlobalFiltersStore(
    useShallow((state) => ({
      globalFilters: state.globalFilters,
      currentProduct: state.currentProduct,
      dateFormat: state.dateFormat,
    }))
  );

  const [selectedTab, setSelectedTab] = useState("");
  const [localFilters, setLocalFilters] = useState(null);
  const [isDownloadPopupOpen, toggleDownloadPopup] = useState(false);
  const [isDownloading, toggleDownloading] = useState(false);
  const [widgetToDownload, setWidgetToDownload] = useState(null);
  const [tabIdentifiers, setTabIdentifiers] = useState(null);
  const [page, setPage] = useState(1);

  const productId = !!selectedTab
    ? selectedTab === TAB_OPTIONS[0]?.title
      ? CAREER_SITE_IDENTIFIERS.productKey
      : JOB_SITE_IDENTIFIERS.productKey
    : "";

  const {
    data: { data: { main: widgetList = [] } = {} } = {},
    isLoading: isWidgetsForDashboardLoading,
  } = useFetchWidgetsForDashboard({
    productId,
    dashboardId: getDashboardIdForProduct({ dashboards, filters: globalFilters, productId }),
  });

  const { data: { data: { data: campaigns } = [] } = {}, isPending: isCampaignsLoading } =
    useFetchCampaigns(buildPayloadForDashboard({ filters: globalFilters, selectedTab }));

  const { data: { data: { data: sources } = [] } = {}, isPending: isSourcesLoading } =
    useFetchSources(buildPayloadForDashboard({ filters: globalFilters, selectedTab }));

  const combinedFilters = useMemo(() => {
    let useOldNewTable = "OLD";
    const date = globalFilters[GLOBAL_FILTER_KEYS.DATE];
    const startDate = parseDateToCurrentTimezone(date?.split(" ")?.[0] || "");
    if (!!startDate) {
      const threeMonthsAgo = startOfMonth(subMonths(new Date(), 3));
      if (isSameDay(startDate, threeMonthsAgo) || isAfter(startDate, threeMonthsAgo)) {
        useOldNewTable = "NEW";
      }
    }
    const email = getItemFromLocalStorage(LOCAL_STORAGE_KEYS.EMAIL);
    const defaultCountry = (() => {
      const country = DEFAULT_COUNTRY_MAP_AMAZON.find((item) => item.email === email);
      return country?.defaultCountry || "";
    })();
    const combined = {
      useOldNewTable,
      ...globalFilters,
      ...localFilters,
      ...(!!campaigns?.length &&
        selectedTab === TAB_OPTIONS[0]?.title && {
          campaigns: JSON.stringify(
            processCampaignsAndSources({ entityList: campaigns, key: CAREER_SITE_CAMPAIGNS_KEY })
          ),
        }),
      ...(!!sources?.length &&
        selectedTab === TAB_OPTIONS[0]?.title && {
          sources: JSON.stringify(
            processCampaignsAndSources({ entityList: sources, key: CAREER_SITE_SOURCES_KEY })
          ),
        }),
      ...(selectedTab === TAB_OPTIONS[0]?.title && { defaultCountry }),
    };
    return combined;
  }, [globalFilters, selectedTab, campaigns, sources, localFilters]);

  const isLocked = isProductLocked({ products, hierarchy, globalFilters, currentProduct });

  const isLoading =
    !products?.length ||
    !hierarchy ||
    !globalFilters[GLOBAL_FILTER_KEYS.ACCOUNT_ID] ||
    !selectedTab ||
    isCampaignsLoading ||
    isSourcesLoading ||
    isWidgetsForDashboardLoading;

  const widgets = useMemo(() => {
    if (!widgetList?.length || !selectedTab) return [];
    const widgetMap = getOrderedWidgets(widgetList, selectedTab);
    return widgetMap;
  }, [JSON.stringify(widgetList), selectedTab]);

  const configs = useMemo(() => {
    if (!widgets?.length) return [];
    const widgetsConfig = widgets
      ?.flatMap((row) => row)
      ?.reduce((acc, widget) => ({ ...acc, [widget.widgetId]: widget.config }), {});

    return widgetsConfig;
  }, [widgets]);

  const apiResponse = useFetchWidgetsData(
    buildPayload({
      filters: combinedFilters,
      widgets: widgets?.flatMap((row) => row),
      enabled: !isLoading && !isLocked,
      selectedTab,
      page,
    })
  );

  const loaders = useMemo(() => {
    if (!widgets?.length) return {};
    const allWidgets = widgets?.flatMap((row) => row);
    const widgetLoaders = allWidgets.reduce((acc, { widgetId }, index) => {
      const isLoading = apiResponse[index]?.isPending || apiResponse[index]?.isIdle;
      return { ...acc, [widgetId]: !!isLoading };
    }, {});
    return widgetLoaders;
  }, [apiResponse, widgets]);

  const widgetDataMap = useMemo(() => {
    if (!widgets?.length) return [];
    const allWidgets = widgets?.flatMap((row) => row);
    const widgetData = allWidgets.reduce((acc, { widgetId }, index) => {
      const data = apiResponse[index]?.data;
      if (!data) return { ...acc, [widgetId]: [] };
      return { ...acc, [widgetId]: data?.data?.data || [] };
    }, {});
    return widgetData;
  }, [apiResponse, widgets]);

  const handleFilterChange = (filters) => {
    if (Array.isArray(filters)) {
      const final = filters.reduce((acc, { field, value }) => ({ ...acc, [field]: value }), {});
      setLocalFilters((lf) => ({ ...lf, ...final }));
    } else {
      setLocalFilters((lf) => ({
        ...lf,
        [filters.field]: filters.value,
      }));
    }
  };

  const handleDownloadSubmit = async (opt) => {
    if (!!widgetToDownload) {
      toggleDownloading(true);
      try {
        const widget = widgets
          ?.flatMap((row) => row)
          .find((widget) => widget.widgetId === widgetToDownload);
        const payload = widget.buildPayload({ filters: combinedFilters });
        payload.filters.dateFormat = dateFormat;
        const params = { format: opt };
        const response = await downloadWidget({
          payload,
          apiIdentifier: widget.widgetId,
          params,
          productId: currentProduct?.apiIdentifierKey,
        });
        parseDownloadedFile({ response, format: opt, name: widget.downloadedFileName });
        toggleDownloading(false);
        toggleDownloadPopup(false);
      } catch (error) {
        console.log("Error during widget download", error);
        alert("Error in downloading report. Please try again later.", "error");
        toggleDownloading(false);
      }
    }
  };

  const handleTabChange = (tab) => {
    const params = Object.fromEntries([...searchParams]);
    if (!!params[GLOBAL_FILTER_KEYS.FILTER_ID]) {
      delete params[GLOBAL_FILTER_KEYS.FILTER_ID];
    }
    const urlSearchParams = "?" + new URLSearchParams(params).toString();
    navigate({
      pathname: tab?.route,
      search: urlSearchParams,
    });
  };

  useEffect(() => {
    if (!selectedTab) return;
    if (!!widgetList?.length) {
      setLocalFilters(getLocalFilters({ sources, campaigns, selectedTab }));
    }
  }, [JSON.stringify(widgetList), JSON.stringify(sources), JSON.stringify(campaigns), selectedTab]);

  useEffect(() => {
    const tab = TAB_OPTIONS.find((item) => item.route === location.pathname);
    const toSet = tab?.title;
    setSelectedTab(toSet);
    setPage(1);
    setTabIdentifiers(tab?.config);
  }, [location.pathname]);

  useEffect(() => {
    const accountId = globalFilters?.[GLOBAL_FILTER_KEYS.ACCOUNT_ID];
    const isDemoAccount = demoAccounts.includes(accountId);
    if (isDemoAccount && selectedTab === TAB_OPTIONS[1]?.title) {
      handleTabChange(TAB_OPTIONS[0]);
    }
  }, [demoAccounts, globalFilters, selectedTab]);

  useEffect(() => {
    Mixpanel.trackEvent("Career and Job Site Analytics Opened", {});
  }, []);

  const doesBothCsJsExist = (() => {
    const accountId = globalFilters?.[GLOBAL_FILTER_KEYS.ACCOUNT_ID];
    const isDemoAccount = demoAccounts.includes(accountId);
    if (!isDemoAccount) {
      return (
        products?.filter((item) =>
          [CAREER_SITE_IDENTIFIERS.productKey, JOB_SITE_IDENTIFIERS.productKey].includes(
            item.productKey
          )
        )?.length == 2
      );
    } else {
      return false;
    }
  })();

  if (isLocked && !isLoading) {
    const results = searchHierarchyAcrossProducts(hierarchy, globalFilters);
    const entity =
      results?.name?.[GLOBAL_FILTER_KEYS.SUB_ACCOUNT_ID] ||
      results?.name?.[GLOBAL_FILTER_KEYS.ACCOUNT_ID] ||
      "";
    return <Upgrade entity={entity} {...CAREER_SITE_IDENTIFIERS.unlockDetails} />;
  }

  return (
    <CareerAndJobSiteContainer>
      <Header isTabView={doesBothCsJsExist}>
        {doesBothCsJsExist && (
          <TabContainer>
            <Tab
              options={TAB_OPTIONS}
              selected={selectedTab}
              onTabChange={handleTabChange}
              linkKey="route"
              tabOptionStyle={TAB_CUSTOM_STYLES}
            />
          </TabContainer>
        )}
        <Subheader
          title={doesBothCsJsExist ? "" : currentProduct?.label}
          entity={getSelectedEntityName(hierarchy, globalFilters, tabIdentifiers).name}
          entityType={getSelectedEntityName(hierarchy, globalFilters, tabIdentifiers).type}
          filters={combinedFilters}
          filtersDisabled={isLoading}
        />
      </Header>
      <Body
        onScroll={(e) => {
          const scrolled = e.target.scrollTop;
          setPage((p) => (scrolled > 300 * p && scrolled < 300 * (p + 1) ? p + 1 : p));
        }}
      >
        {!isLoading &&
          !!widgets?.length &&
          widgets.map((row) => (
            <Row key={row[0]?.widgetId} shouldLimitHeight={selectedTab === TAB_OPTIONS[0]?.title}>
              {row.map((widget) =>
                loaders[widget.widgetId] ? (
                  <WidgetLoader
                    style={{ flex: widget.widgetPosition.width }}
                    key={widget.widgetId}
                  />
                ) : (
                  <WidgetSkeleton
                    style={{ flex: widget.widgetPosition.width }}
                    key={widget.widgetId}
                  >
                    <widget.Component
                      data={widgetDataMap[widget.widgetId]}
                      config={configs[widget.widgetId]}
                      filters={
                        !!widget?.buildFilterProps
                          ? widget?.buildFilterProps({
                              filters: combinedFilters,
                              config: configs[widget.widgetId],
                            })
                          : null
                      }
                      onFilterChange={handleFilterChange}
                      onDownload={() => {
                        toggleDownloadPopup(true);
                        setWidgetToDownload(widget.widgetId);
                      }}
                    />
                  </WidgetSkeleton>
                )
              )}
            </Row>
          ))}
        {isLoading && (
          <EmptyContainer>
            <Loader size="medium" />
          </EmptyContainer>
        )}
        {isDownloadPopupOpen && (
          <Modal position="center" className="WidgetDownloadModal" onClose={toggleDownloadPopup}>
            <ReportDownloadForm
              options={DOWNLOAD_FORMAT_OPTIONS}
              showLoadingIcon
              isLoading={isDownloading}
              onSubmit={handleDownloadSubmit}
              onClose={() => {
                toggleDownloadPopup(false);
              }}
            />
          </Modal>
        )}
      </Body>
    </CareerAndJobSiteContainer>
  );
};

export default CareerAndJobSite;
