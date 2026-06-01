import React, { useEffect, useMemo, useState } from "react";
import { useShallow } from "zustand/react/shallow";
import { isAfter, isSameDay, startOfMonth, subMonths } from "date-fns";

import { ChatbotAnalyticsContainer, Body, EmptyContainer, HeaderContainer, Row } from "./styles";

import Loader from "../../components/common/Loader";
import Subheader from "../../components/common/Subheader";
import WidgetLoader from "../../components/common/WidgetLoader";
import ReportDownloadForm from "../../components/common/ReportDownloadForm";
import Modal from "./../../components/common/Modal";
import ChatbotDetailedInsights from "./ChatbotDetailedInsights";
import Dialog from "../../components/common/Dialog";
import Locked from "../../components/common/Locked";
import WidgetSkeleton from "../../components/common/WidgetSkeleton";

import { CHATBOT_ANALYTICS_IDENTIFIERS, GLOBAL_FILTER_KEYS } from "../../constants/AppConstants";
import { downloadWidget } from "../../apiHandlers/common";
import Mixpanel from "../../services/MixPanel";
import { useGlobalDataStore, useGlobalFiltersStore } from "../../stores/global";
import { parseDateToCurrentTimezone } from "../../utils/dateHelpers";
import { getSelectedEntityName } from "../../utils/searchHelpers";
import {
  buildPayload,
  getConfig,
  getLocalFilters,
  getOrderedWidgets,
  parseDownloadedFile,
} from "./helpers";
import { DOWNLOAD_FORMAT_OPTIONS } from "../ChatbotAnalytics/ChatbotDetailedInsights/helpers";
import { useFetchWidgetsData, useFetchWidgetsForDashboard } from "../../api/common";
import { getDashboardIdForProduct } from "../../utils/helpers";

const CHATBOT_ANALYTICS_BANNER = "ChatbotAnalytics_banner.png";

const ChatbotAnalytics = () => {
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
  const [isDetailedInsightsOpen, toggleDetailedInsights] = useState(false);
  const [detailedInsightsDb, setDetailedInsightsDb] = useState(null);

  const {
    data: { data: { main: widgetList = [] } = {} } = {},
    isPending: isWidgetsForDashboardLoading,
  } = useFetchWidgetsForDashboard({
    productId: CHATBOT_ANALYTICS_IDENTIFIERS.productKey,
    dashboardId: getDashboardIdForProduct({
      dashboards,
      filters: globalFilters,
      productId: CHATBOT_ANALYTICS_IDENTIFIERS.productKey,
    }),
  });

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
    const { [GLOBAL_FILTER_KEYS.DATE]: dateGlobal, ...filters } = globalFilters;

    return {
      ...filters,
      date: dateGlobal,
      useOldNewTable,
      weekStartDay: String(weekStart),
      ...localFilters,
    };
  }, [globalFilters, localFilters, weekStart]);

  const isLocked =
    !products?.length ||
    !hierarchy ||
    !globalFilters[GLOBAL_FILTER_KEYS.ACCOUNT_ID] ||
    !products.find((item) => item.productKey === CHATBOT_ANALYTICS_IDENTIFIERS.productKey) ||
    !hierarchy?.[CHATBOT_ANALYTICS_IDENTIFIERS.productKey]?.find(
      (item) => item?.id === globalFilters[GLOBAL_FILTER_KEYS.ACCOUNT_ID]
    );

  const isLoading =
    !products?.length ||
    !hierarchy ||
    !globalFilters[GLOBAL_FILTER_KEYS.ACCOUNT_ID] ||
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

  const apiResponse = useFetchWidgetsData(
    buildPayload({
      filters: combinedFilters,
      widgets: widgets?.flatMap((row) => row),
      enabled: !isLoading && !isLocked,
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
        const payload = widget.buildPayload({
          filters: combinedFilters,
          advancedFilterOptions: [],
        });
        payload.filters.dateFormat = dateFormat;
        const params = { format: opt };
        const response = await downloadWidget({
          payload,
          apiIdentifier: widget.widgetId,
          params,
          productId: CHATBOT_ANALYTICS_IDENTIFIERS.apiIdentifierKey,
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

  useEffect(() => {
    Mixpanel.trackEvent("Chatbot Analytics Opened", {});
  }, []);

  useEffect(() => {
    if (!!widgets?.length) {
      setLocalFilters((lf) => (!lf ? getLocalFilters() : lf));
    }
  }, [JSON.stringify(widgets)]);

  const detailedInsightsTitle = (() => {
    if (!detailedInsightsDb) return "";
    const config = getConfig(detailedInsightsDb)?.config || {};
    return config?.title || "";
  })();

  if (isLocked && !isLoading) {
    return (
      <Locked
        title="Chatbot Analytics is currently unavailable for the selected account."
        imageUrl={CHATBOT_ANALYTICS_BANNER}
      />
    );
  }

  return (
    <ChatbotAnalyticsContainer>
      <HeaderContainer>
        <Subheader
          title={CHATBOT_ANALYTICS_IDENTIFIERS.label}
          entity={
            getSelectedEntityName(hierarchy, globalFilters, CHATBOT_ANALYTICS_IDENTIFIERS).name
          }
          entityType={
            getSelectedEntityName(hierarchy, globalFilters, CHATBOT_ANALYTICS_IDENTIFIERS).type
          }
          filters={combinedFilters}
          filtersDisabled={isLoading}
          showSaveSchedule={false}
        />
      </HeaderContainer>
      <Body>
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
                      onDetailedInsights={() => {
                        setDetailedInsightsDb(widget.widgetId);
                        toggleDetailedInsights(true);
                      }}
                      widgetId={widget.widgetId}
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
        {isDetailedInsightsOpen && (
          <Modal onClose={() => toggleDetailedInsights(false)}>
            <Dialog title={detailedInsightsTitle} onClose={() => toggleDetailedInsights(false)}>
              <ChatbotDetailedInsights filters={combinedFilters} dashboardId={detailedInsightsDb} />
            </Dialog>
          </Modal>
        )}
      </Body>
    </ChatbotAnalyticsContainer>
  );
};

export default ChatbotAnalytics;
