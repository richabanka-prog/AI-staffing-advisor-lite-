import React, { useEffect, useMemo, useState } from "react";
import { useShallow } from "zustand/react/shallow";

import { DetailedInsightsAPIContainer, Row, Body, EmptyContainer } from "./styles";

import Modal from "../../../components/common/Modal";
import { alert } from "../../../components/common/Toast";
import WidgetLoader from "../../../components/common/WidgetLoader";
import ReportDownloadForm from "../../../components/common/ReportDownloadForm";
import WidgetSkeleton from "../../../components/common/WidgetSkeleton";
import Loader from "../../../components/common/Loader";

import { useFetchWidgetsData, useFetchWidgetsForDashboard } from "../../../api/common";
import { downloadWidget } from "../../../apiHandlers/common";
import Mixpanel from "../../../services/MixPanel";
import { useGlobalDataStore, useGlobalFiltersStore } from "../../../stores/global";
import {
  buildPayload,
  DOWNLOAD_FORMAT_OPTIONS,
  getLocalFilters,
  getOrderedWidgets,
  parseDownloadedFile,
} from "./helpers";
import { CHATBOT_ANALYTICS_IDENTIFIERS } from "../../../constants/AppConstants";
import { getDashboardIdForProduct } from "../../../utils/helpers";

const ChatbotDetailedInsights = ({ filters, dashboardId = "chatbot_analytics" }) => {
  const [localFilters, setLocalFilters] = useState(null);
  const [isDownloadPopupOpen, toggleDownloadPopup] = useState(false);
  const [isDownloading, toggleDownloading] = useState(false);
  const [widgetToDownload, setWidgetToDownload] = useState(null);

  const { dashboards } = useGlobalDataStore(
    useShallow((state) => ({
      dashboards: state.dashboards,
    }))
  );

  const { dateFormat } = useGlobalFiltersStore(
    useShallow((state) => ({
      dateFormat: state.dateFormat,
    }))
  );

  const {
    data: { data: { main: widgetList = [] } = {} } = {},
    isPending: isWidgetsForDashboardLoading,
  } = useFetchWidgetsForDashboard({
    productId: CHATBOT_ANALYTICS_IDENTIFIERS.productKey,
    dashboardId: getDashboardIdForProduct({
      dashboards,
      filters,
      productId: CHATBOT_ANALYTICS_IDENTIFIERS.productKey,
    }),
  });

  const combinedFilters = useMemo(() => {
    if (!localFilters) return null;
    return {
      ...filters,
      ...localFilters,
    };
  }, [filters, localFilters]);

  const canLoadWidgets = (() => {
    if (!dashboardId) return false;
    return true;
  })();

  const widgets = useMemo(() => {
    if (!widgetList?.length) return [];
    const mainWidget = widgetList?.find((item) => item.widgetId.startsWith(dashboardId));
    const detailedInsightsWidgets = mainWidget?.detailedInsights || [];
    const widgetMap = getOrderedWidgets(detailedInsightsWidgets);
    return widgetMap;
  }, [JSON.stringify(widgetList), dashboardId]);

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
      enabled: canLoadWidgets,
    })
  );

  const loaders = useMemo(() => {
    if (!widgets?.length) return {};
    const allWidgets = widgets?.flatMap((row) => row);
    const widgetLoaders = allWidgets.reduce((acc, { widgetId }, index) => {
      const isLoading = apiResponse[index]?.isPending;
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

  const handleDownload = async (format) => {
    if (!!widgetToDownload) {
      toggleDownloading(true);
      try {
        const widget = widgets
          ?.flatMap((row) => row)
          .find((widget) => widget.widgetId === widgetToDownload);
        const payload = widget.buildPayload({
          filters: combinedFilters,
          advancedFilterOptions: [],
          widgetId: widget.widgetId,
        });
        payload.filters.dateFormat = dateFormat;
        const params = { format };
        const response = await downloadWidget({
          payload,
          apiIdentifier: widget.widgetId,
          params,
          productId: CHATBOT_ANALYTICS_IDENTIFIERS.apiIdentifierKey,
        });
        parseDownloadedFile({ response, format, name: widget.downloadedFileName });
        toggleDownloading(false);
        toggleDownloadPopup(false);
      } catch (error) {
        console.log("Error during widget download", error);
        alert("Error in downloading report. Please try again later.", "error");
        toggleDownloading(false);
      }
    }
  };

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

  useEffect(() => {
    if (!!widgets?.length) {
      setLocalFilters((lf) => (!lf ? getLocalFilters() : lf));
    }
  }, [JSON.stringify(widgets)]);

  const isLoading = isWidgetsForDashboardLoading;

  return (
    <DetailedInsightsAPIContainer>
      <Body>
        {!apiResponse?.isLoading &&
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
          <Modal position="center" className="DownloadModal" onClose={toggleDownloadPopup}>
            <ReportDownloadForm
              options={DOWNLOAD_FORMAT_OPTIONS}
              showLoadingIcon
              isLoading={isDownloading}
              onSubmit={handleDownload}
              onClose={() => {
                toggleDownloadPopup(false);
              }}
            />
          </Modal>
        )}
      </Body>
    </DetailedInsightsAPIContainer>
  );
};

export default ChatbotDetailedInsights;
