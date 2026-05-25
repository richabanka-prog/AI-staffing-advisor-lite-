import React, { useCallback, useEffect, useMemo, useState } from "react";
import { useShallow } from "zustand/react/shallow";
import { isAfter, isSameDay, startOfMonth, subMonths } from "date-fns";

import {
  SocialAnalyticsContainer,
  ContentContainer,
  HeaderContainer,
  Row,
  EmptyContainer,
  FiltersContainer,
} from "./styles";

import Subheader from "../../components/common/Subheader";
import WidgetLoader from "../../components/common/WidgetLoader";
import WidgetSkeleton from "../../components/common/WidgetSkeleton";
import Loader from "../../components/common/Loader";
import Modal from "../../components/common/Modal";
import ReportDownloadForm from "../../components/common/ReportDownloadForm";
import AdvancedFiltersNew from "../../components/AdvancedFiltersNew";
import Locked from "../../components/common/Locked";

import Mixpanel from "../../services/MixPanel";
import { useGlobalDataStore, useGlobalFiltersStore } from "../../stores/global";
import { SOCIAL_ANALYTICS_IDENTIFIERS, GLOBAL_FILTER_KEYS } from "../../constants/AppConstants";
import {
  buildPayload,
  getAdvancedFilterOptions,
  getLocalFilters,
  getOrderedWidgets,
  parseDownloadedFile,
} from "./helpers";
import { getSelectedEntityName, searchHierarchyAcrossProducts } from "../../utils/searchHelpers";
import { parseDateToCurrentTimezone } from "../../utils/dateHelpers";
import { getDashboardIdForProduct, parseFilterExpressions } from "../../utils/helpers";
import {
  useFetchCampaigns,
  useFetchSocialAnalyticsWidgetData,
  useFetchSuggestions,
} from "../../api/socialAnalytics";

import { DOWNLOAD_FORMAT_OPTIONS } from "../../components/common/DetailedInsightsAPI/helpers";
import { downloadWidget } from "../../apiHandlers/common";
import {
  WIDGET_IDENTIFIER as PERFORMANCE_WIDGET_IDENTIFIER,
  processTotalData,
} from "./apiBuilders/Performance";
import { useFetchWidgetsData, useFetchWidgetsForDashboard } from "../../api/common";

const SOCIAL_ANALYTICS_BANNER = "SocialAnalytics.png";

const SocialAnalytics = () => {
  const { hierarchy, products, dashboards, weekStart } = useGlobalDataStore(
    useShallow((state) => ({
      hierarchy: state.hierarchy,
      products: state.products,
      dashboards: state.dashboards,
      weekStart: state.weekStart,
    }))
  );

  const { globalFilters, dateFormat } = useGlobalFiltersStore(
    useShallow((state) => ({
      globalFilters: state.globalFilters,
      dateFormat: state.dateFormat,
    }))
  );

  const [localFilters, setLocalFilters] = useState(null);
  const [isDownloadPopupOpen, toggleDownloadPopup] = useState(false);
  const [isDownloading, toggleDownloading] = useState(false);
  const [widgetToDownload, setWidgetToDownload] = useState(null);
  const [advancedFilters, setAdvancedFilters] = useState([]);
  const [suggestions, setSuggestions] = useState([]);

  const {
    data: { data: { main: widgetList = [] } = {} } = {},
    isLoading: isWidgetsForDashboardLoading,
  } = useFetchWidgetsForDashboard({
    productId: SOCIAL_ANALYTICS_IDENTIFIERS.productKey,
    dashboardId: getDashboardIdForProduct({
      dashboards,
      filters: globalFilters,
      productId: SOCIAL_ANALYTICS_IDENTIFIERS.productKey,
    }),
  });

  const { data: { data: segments = [] } = {}, isPending: isSegmentsLoading } = useFetchSuggestions({
    accountId: globalFilters?.[GLOBAL_FILTER_KEYS.ACCOUNT_ID],
    subaccountId: globalFilters?.[GLOBAL_FILTER_KEYS.SUB_ACCOUNT_ID],
    clientId: globalFilters?.[GLOBAL_FILTER_KEYS.CLIENT_ID],
  });

  const { data: { data: campaigns = [] } = {}, isLoading: isCampaignsLoading } = useFetchCampaigns(
    globalFilters?.[GLOBAL_FILTER_KEYS.CLIENT_ID]
  );

  const advancedFilterOptions = useMemo(() => {
    return getAdvancedFilterOptions(campaigns);
  }, [campaigns]);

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

    const combined = advancedFilters
      ?.map((item) => ({
        ...item,
        ...advancedFilterOptions.find((i) => i.name === item.key),
      }))
      ?.reduce(
        (acc, item) => ({
          ...acc,
          ...parseFilterExpressions(item, advancedFilterOptions),
        }),
        {}
      );

    return {
      useOldNewTable,
      weekStartDay: String(weekStart),
      ...globalFilters,
      ...localFilters,
      ...combined,
    };
  }, [globalFilters, localFilters, weekStart, advancedFilters, advancedFilterOptions]);

  const isLocked =
    !products?.length ||
    !hierarchy ||
    !globalFilters[GLOBAL_FILTER_KEYS.ACCOUNT_ID] ||
    !globalFilters[GLOBAL_FILTER_KEYS.CLIENT_ID] ||
    !products.find((item) => item.productKey === SOCIAL_ANALYTICS_IDENTIFIERS.productKey) ||
    !hierarchy?.[SOCIAL_ANALYTICS_IDENTIFIERS.productKey]?.find(
      (item) => item?.id === globalFilters[GLOBAL_FILTER_KEYS.ACCOUNT_ID]
    );

  const isLoading =
    !products?.length ||
    !hierarchy ||
    !globalFilters[GLOBAL_FILTER_KEYS.ACCOUNT_ID] ||
    isCampaignsLoading ||
    isWidgetsForDashboardLoading;

  const widgets = useMemo(() => {
    if (!widgetList?.length) return [];
    const widgetMap = getOrderedWidgets(widgetList);
    return widgetMap;
  }, [JSON.stringify(widgetList)]);

  const configs = useMemo(() => {
    if (!widgets?.length) return [];
    const widgetsConfig = widgets
      ?.flatMap((row) => row)
      ?.reduce((acc, widget) => ({ ...acc, [widget.widgetId]: widget.config }), {});

    return widgetsConfig;
  }, [widgets]);

  const {
    data: { data: { data: performanceTotalData = [] } = {} } = {},
    isLoading: isPerformanceTotalDataLoading,
  } = useFetchSocialAnalyticsWidgetData(
    buildPayload({
      filters: combinedFilters,
      advancedFilterOptions,
      widgets: widgets
        ?.flatMap((row) => row)
        .filter((widget) => widget.widgetId.startsWith(PERFORMANCE_WIDGET_IDENTIFIER)),
      enabled: true,
      suffix: "total",
    })?.[0] || null
  );

  const apiResponse = useFetchWidgetsData(
    buildPayload({
      filters: combinedFilters,
      advancedFilterOptions,
      widgets: widgets?.flatMap((row) => row),
      enabled: !isLoading && !isLocked,
    })
  );

  const loaders = useMemo(() => {
    if (!widgets?.length) return {};
    const allWidgets = widgets?.flatMap((row) => row);
    const widgetLoaders = allWidgets.reduce((acc, { widgetId }, index) => {
      const isLoading = apiResponse[index]?.isPending || apiResponse[index]?.isIdle;
      if (widgetId.startsWith(PERFORMANCE_WIDGET_IDENTIFIER)) {
        return {
          ...acc,
          [widgetId]:
            apiResponse[index]?.isPending ||
            apiResponse[index]?.isIdle ||
            isPerformanceTotalDataLoading,
        };
      }
      return { ...acc, [widgetId]: !!isLoading };
    }, {});
    return widgetLoaders;
  }, [apiResponse, widgets, isPerformanceTotalDataLoading]);

  const widgetDataMap = useMemo(() => {
    if (!widgets?.length) return [];
    const allWidgets = widgets?.flatMap((row) => row);
    const widgetData = allWidgets.reduce((acc, { widgetId }, index) => {
      const data = apiResponse[index]?.data;
      if (!data) return { ...acc, [widgetId]: [] };
      if (widgetId.startsWith(PERFORMANCE_WIDGET_IDENTIFIER)) {
        return {
          ...acc,
          [widgetId]: processTotalData({ data: data?.data?.data, totalData: performanceTotalData }),
        };
      }
      return { ...acc, [widgetId]: data?.data?.data || [] };
    }, {});
    return widgetData;
  }, [apiResponse, widgets, performanceTotalData]);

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
        const payload = widget.buildPayload({ filters: combinedFilters, advancedFilterOptions });
        payload.filters.dateFormat = dateFormat;
        const params = { format: opt };
        const response = await downloadWidget({
          payload,
          apiIdentifier: widget.widgetId,
          params,
          productId: SOCIAL_ANALYTICS_IDENTIFIERS.apiIdentifierKey,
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

  const handleFilterSearchTextChange = useCallback(
    ({ filter, searchText }) => {
      if (!filter?.key || !segments?.[filter?.key]) return;
      setSuggestions(
        segments[filter.key]?.filter((item) =>
          item.toLowerCase().includes(searchText.toLowerCase())
        )
      );
    },
    [segments]
  );

  useEffect(() => {
    Mixpanel.trackEvent("Social Analytics Opened", {});
  }, []);

  useEffect(() => {
    if (!!widgets?.length && !!campaigns?.length) {
      setLocalFilters((lf) => (!lf ? getLocalFilters(campaigns) : lf));
    }
  }, [JSON.stringify(widgets), campaigns?.length]);

  if (isLocked && !isLoading) {
    const results = searchHierarchyAcrossProducts(hierarchy, globalFilters);
    const entity =
      results?.name?.[GLOBAL_FILTER_KEYS.SUB_ACCOUNT_ID] ||
      results?.name?.[GLOBAL_FILTER_KEYS.ACCOUNT_ID] ||
      "";
    const isProductNotAccessible = !products?.find(
      (item) => item.productKey === SOCIAL_ANALYTICS_IDENTIFIERS.productKey
    );
    return (
      <Locked
        title="Select a specific client to view social analytics"
        texts={[
          "This page provides analytics tailored to specific clients. Please select a client from the dropdown to view the relevant data.",
        ]}
        imageUrl={SOCIAL_ANALYTICS_BANNER}
      />
    );
  }

  return (
    <SocialAnalyticsContainer>
      <HeaderContainer>
        <Subheader
          title={SOCIAL_ANALYTICS_IDENTIFIERS.label}
          entity={
            getSelectedEntityName(hierarchy, globalFilters, SOCIAL_ANALYTICS_IDENTIFIERS).name
          }
          entityType={
            getSelectedEntityName(hierarchy, globalFilters, SOCIAL_ANALYTICS_IDENTIFIERS).type
          }
          filters={combinedFilters}
          filtersDisabled={Object.values(loaders).some(Boolean)}
        />
      </HeaderContainer>
      <FiltersContainer>
        <AdvancedFiltersNew
          filters={advancedFilterOptions}
          onChange={setAdvancedFilters}
          value={advancedFilters}
          disabled={Object.values(loaders).some(Boolean)}
          fetchSuggestionsFromParent
          suggestionsFromParent={suggestions}
          onExternalSearchChange={handleFilterSearchTextChange}
        />
      </FiltersContainer>
      <ContentContainer>
        {!isLoading &&
          !!widgets?.length &&
          widgets.map((row) => (
            <Row key={row[0]?.widgetId}>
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
      </ContentContainer>
    </SocialAnalyticsContainer>
  );
};

export default SocialAnalytics;
