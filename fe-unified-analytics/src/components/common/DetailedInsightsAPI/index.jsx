import React, { useEffect, useMemo, useRef, useState } from "react";
import { useShallow } from "zustand/react/shallow";

import { DetailedInsightsAPIContainer, FilterContainer, WidgetsContainer, Row } from "./styles";

import FilterWidget from "../../../widgets/Programmatic/FilterWidget";
import Modal from "../Modal";
import ReportDownloadForm from "../../../components/common/ReportDownloadForm";
import WidgetLoader from "../WidgetLoader";
import { alert } from "../Toast";
import WidgetSkeleton from "../WidgetSkeleton";

import { useGlobalDataStore, useGlobalFiltersStore } from "../../../stores/global";
import {
  buildFilterPayload,
  buildPayload,
  DOWNLOAD_FORMAT_OPTIONS,
  getOrderedWidgets,
  getConfig,
  getLocalFilters,
  processWidgetData,
  parseDownloadedFile,
} from "./helpers";
import { downloadWidget } from "../../../apiHandlers/common";
import Mixpanel from "../../../services/MixPanel";
import { MAIN_WIDGET_IDENTIFIER as HIRING_FUNNEL_WIDGET_IDENTIFIER } from "./apiBuilders/HiringFunnel";
import { PROGRAMMATIC_IDENTIFIERS, MIXPANEL_ATTRIBUTES_KEY } from "../../../constants/AppConstants";
import { useFetchFilters } from "../../../api/detailedInsights";
import { useFetchWidgetsData, useFetchWidgetsForDashboard } from "../../../api/common";
import { getDashboardIdForProduct } from "../../../utils/helpers";

const DetailedInsightsAPI = ({ filters, dashboardId, advancedFilterOptions }) => {
  const [filterWidgetSelections, setFilterWidgetSelections] = useState();
  const [widgetFilters, setWidgetFilters] = useState(null);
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
    productId: PROGRAMMATIC_IDENTIFIERS.productKey,
    dashboardId: getDashboardIdForProduct({
      dashboards,
      filters,
      productId: PROGRAMMATIC_IDENTIFIERS.productKey,
    }),
  });

  const combinedFilters = useMemo(() => {
    if (!widgetFilters) return null;
    const finalFilters = {
      ...filters,
      ...widgetFilters,
    };
    return finalFilters;
  }, [filters, widgetFilters]);

  const filterConfig = useMemo(() => {
    const config = getConfig(dashboardId);
    return config?.filterConfig || null;
  }, [dashboardId]);

  const { data: { data: { data: filterDataRes = [] } = {} } = {}, isPending: isFilterDataLoading } =
    useFetchFilters(
      buildFilterPayload({
        filters: combinedFilters,
        advancedFilterOptions,
        widgetId: dashboardId,
      })
    );

  const filterData = useMemo(() => {
    if (!!filterDataRes && Array.isArray(filterDataRes)) {
      const filterData = filterDataRes.filter((item) => !!item?.["Attributes"]?.length);
      return filterData;
    }
    return [];
  }, [filterDataRes]);

  const canLoadWidgets = (() => {
    if (!dashboardId) return false;
    if (!dashboardId.startsWith(HIRING_FUNNEL_WIDGET_IDENTIFIER)) return true;
    return !!filterData?.length && !!combinedFilters?.hiringFunnelFilter;
  })();

  const areWidgetsLoading = (() => {
    if (!dashboardId?.startsWith(HIRING_FUNNEL_WIDGET_IDENTIFIER)) return false;
    return !filterData?.length || !combinedFilters?.hiringFunnelFilter;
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
      dateFormat,
      filters: combinedFilters,
      advancedFilterOptions,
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
    const widgetData = allWidgets.reduce((acc, widget, index) => {
      const data = apiResponse[index]?.data;
      if (!data) return { ...acc, [widget.widgetId]: [] };
      return {
        ...acc,
        [widget.widgetId]: processWidgetData({
          data: data?.data?.data,
          filters: combinedFilters,
          widget,
        }),
      };
    }, {});
    return widgetData;
  }, [apiResponse, widgets, combinedFilters, configs]);

  const onFilterChange = async (filters) => {
    setWidgetFilters((sf) => ({
      ...sf,
      ...filters,
    }));
    const keys = Object.keys(filters);
    let finalFilters = filterWidgetSelections;
    keys.forEach((key) => {
      const index = filterConfig?.filtersToUpdate?.findIndex((item) => item.name === key);
      if (index !== -1) {
        finalFilters = [
          ...finalFilters?.slice(0, index),
          { key, value: filters[key] },
          ...finalFilters?.slice(index + 1),
        ];
      } else {
        finalFilters = [...finalFilters, { key, value: filters[key] }];
      }
    });
    setFilterWidgetSelections(finalFilters);
  };

  const handleDownload = async (format) => {
    if (!!widgetToDownload) {
      toggleDownloading(true);
      try {
        const widget = widgets
          ?.flatMap((row) => row)
          .find((widget) => widget.widgetId === widgetToDownload);
        const payload = widget.buildPayload({ filters: combinedFilters, advancedFilterOptions });
        payload.filters.dateFormat = dateFormat;
        const params = { format };
        const response = await downloadWidget({
          payload,
          apiIdentifier: widget.widgetId,
          params,
          productId: PROGRAMMATIC_IDENTIFIERS.apiIdentifierKey,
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

  useEffect(() => {
    if (!!filterConfig?.defaultFilters) {
      const defaults = filterConfig.defaultFilters.map((item, index) => ({
        key: filterConfig.filtersToUpdate[index].name,
        value: item.name,
      }));
      setFilterWidgetSelections(defaults);
    }
  }, [filterConfig]);

  useEffect(() => {
    if (!!widgets.length) {
      setWidgetFilters((lf) => (!lf ? getLocalFilters() : lf));
    }
  }, [widgets]);

  useEffect(() => {
    const config = getConfig(dashboardId);
    if (!!config?.title) {
      Mixpanel.trackEvent("Detailed Insights Opened", {
        [MIXPANEL_ATTRIBUTES_KEY.WIDGET_NAME]: config.title,
      });
    }
  }, [dashboardId]);

  return (
    <DetailedInsightsAPIContainer>
      <FilterContainer>
        {!!filterData && !isFilterDataLoading && (
          <FilterWidget
            data={filterData}
            config={filterConfig}
            filters={filterWidgetSelections}
            onFilterChange={onFilterChange}
            dashboardId={dashboardId}
          />
        )}
        {isFilterDataLoading && <WidgetLoader style={{ height: "100%" }} />}
      </FilterContainer>
      <WidgetsContainer>
        {!!widgets?.length &&
          widgets.map((row, index) => (
            <Row
              key={row[0]?.widgetId}
              index={index}
              isLoading={areWidgetsLoading || Object.values(loaders).some((item) => item)}
            >
              {row.map((widget) =>
                loaders[widget.widgetId] || areWidgetsLoading ? (
                  <WidgetLoader
                    style={{ flex: widget.widgetPosition.width }}
                    key={widget.widgetId}
                  />
                ) : (
                  <WidgetSkeleton
                    style={{ flex: widget.widgetPosition.width }}
                    key={widget.widgetId}
                  >
                    <widget.component
                      data={widgetDataMap[widget.widgetId]}
                      config={widget?.config}
                      filters={
                        !!widget?.buildFilterProps
                          ? widget?.buildFilterProps({
                              filters: combinedFilters,
                              config: configs[widget.widgetId],
                              type: widget?.widgetId.includes("table") ? "table" : "graph",
                            })
                          : null
                      }
                      onFilterChange={(filters) => {
                        setWidgetFilters((sf) => ({
                          ...sf,
                          ...filters,
                        }));
                      }}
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
      </WidgetsContainer>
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
    </DetailedInsightsAPIContainer>
  );
};

export default DetailedInsightsAPI;
