import { useEffect, useMemo, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { useShallow } from "zustand/react/shallow";

import {
  ContentContainer,
  Header,
  HiringAnalyticsContainer,
  HomeButtomText,
  HomeButtonLink,
  FilterContainer,
  Row,
  TitleContainer,
  LoadingContainer,
} from "./styles";

import Icon from "../../components/common/Icon";
import Title from "../../components/common/Title";
import FilterWidget from "../../widgets/Programmatic/FilterWidget";
import WidgetLoader from "../../components/common/WidgetLoader";
import Modal from "../../components/common/Modal";
import ReportDownloadForm from "../../components/common/ReportDownloadForm";
import { alert } from "../../components/common/Toast";
import WidgetSkeleton from "../../components/common/WidgetSkeleton";

import {
  FILTER_CONFIG,
  buildFilterPayload,
  buildPayload,
  buildPayloadForWidget,
  processWidgetData,
  getOrderedWidgets,
  parseDownloadedFile,
  DOWNLOAD_FORMAT_OPTIONS,
  HIRING_FUNNEL_DASHBOARD_ID,
} from "./helpers";
import { PROGRAMMATIC_ROUTE } from "../../constants/AppRoutes";
import { PROGRAMMATIC_IDENTIFIERS } from "../../constants/AppConstants";
import { useGlobalFiltersStore, useGlobalDataStore } from "../../stores/global";
import { downloadWidget } from "../../apiHandlers/common";
import {
  useFetchWidgetsData,
  useFetchWidgetData,
  useFetchWidgetsForDashboard,
} from "../../api/common";
import { getDashboardIdForProduct } from "../../utils/helpers";
import { useFetchFilters } from "../../api/detailedInsights";

export const HiringAnalytics = () => {
  const [searchParams] = useSearchParams();
  let navigate = useNavigate();

  const { dashboards } = useGlobalDataStore(
    useShallow((state) => ({
      dashboards: state.dashboards,
    }))
  );

  const { globalFilters } = useGlobalFiltersStore(
    useShallow((state) => ({
      globalFilters: state.globalFilters,
    }))
  );

  const [localFilters, setLocalFilters] = useState(null);
  const [isDownloadPopupOpen, toggleDownloadPopup] = useState(false);
  const [isDownloading, toggleDownloading] = useState(false);
  const [widgetToDownload, setWidgetToDownload] = useState(null);

  const {
    data: { data: { main: widgetList = [] } = {} } = {},
    isPending: isWidgetsForDashboardLoading,
  } = useFetchWidgetsForDashboard({
    productId: PROGRAMMATIC_IDENTIFIERS.productKey,
    dashboardId: getDashboardIdForProduct({
      dashboards,
      filters: globalFilters,
      productId: PROGRAMMATIC_IDENTIFIERS.productKey,
    }),
  });

  const combinedFilters = useMemo(() => {
    if (!localFilters) return null;
    const finalFilters = {
      ...globalFilters,
      ...localFilters,
    };
    return finalFilters;
  }, [globalFilters, localFilters]);

  const { data: { data: { data: filterDataRes = [] } = {} } = {}, isPending: isFilterDataLoading } =
    useFetchFilters(
      buildFilterPayload({
        filters: combinedFilters,
        widgetId: "hiringfunnel",
        // widgetId: getHiringFunnelDashboardId({ widgets: widgetList }),
      })
    );

  const filterData = useMemo(() => {
    if (!!filterDataRes && Array.isArray(filterDataRes)) {
      const filterData = filterDataRes.filter((item) => !!item?.["Attributes"]?.length);
      return filterData;
    }
    return [];
  }, [filterDataRes]);

  const widgets = useMemo(() => {
    if (!widgetList?.length) return [];
    const mainWidget = widgetList?.find((item) =>
      item.widgetId.startsWith(HIRING_FUNNEL_DASHBOARD_ID)
    );
    const detailedInsightsWidgets = mainWidget?.detailedInsights || [];
    const widgetMap = getOrderedWidgets(detailedInsightsWidgets);
    return widgetMap;
  }, [widgetList]);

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
      enabled: !!widgets?.length,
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
    if (!widgets?.length || !apiResponse?.length) return [];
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

  const handleNavigateToHome = () => {
    const params = Object.fromEntries([...searchParams]);
    const urlSearchParams = "?" + new URLSearchParams(params).toString();
    navigate({
      pathname: PROGRAMMATIC_ROUTE,
      search: urlSearchParams,
    });
  };

  const handleFilterChange = async (filters) => {
    // setWidgetFilters((sf) => ({
    //   ...sf,
    //   ...filters,
    // }));
    // const keys = Object.keys(filters)
    // let finalFilters = filterWidgetSelections
    // keys.forEach(key => {
    //   const index = filterConfig?.filtersToUpdate?.findIndex(item => item.name === key)
    //   if (index !== -1) {
    //     finalFilters = [
    //       ...finalFilters?.slice(0, index),
    //       { key, value: filters[key] },
    //       ...finalFilters?.slice(index + 1)
    //     ]
    //   } else {
    //     finalFilters = [
    //       ...finalFilters,
    //       { key, value: filters[key] }
    //     ]
    //   }
    // })
    // setFilterWidgetSelections(finalFilters)
  };

  const handleDownload = async (format) => {
    if (!!widgetToDownload) {
      toggleDownloading(true);
      try {
        const widget = widgets?.flatMap((row) => row).find((w) => w.widgetId === widgetToDownload);
        const payload = buildPayloadForWidget({
          filters: combinedFilters,
          widgetId: widget.widgetId,
        });
        const params = { format };
        const response = await downloadWidget({
          payload,
          apiIdentifier: widget.widgetId,
          params,
          productId: PROGRAMMATIC_IDENTIFIERS.apiIdentifierKey,
        });
        parseDownloadedFile({
          response,
          format,
          name: widget.downloadedFileName || "Hiring Analytics",
        });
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
    if (!!widgets.length) {
      setLocalFilters((lf) =>
        !lf
          ? {
              hiringFunnelFilter: "",
            }
          : lf
      );
    }
  }, [JSON.stringify(widgets)]);

  return (
    <HiringAnalyticsContainer>
      <Header>
        <HomeButtonLink>
          <Icon
            name="arrow-circle-left"
            onClick={handleNavigateToHome}
            height="20"
            width="20"
            style={{ cursor: "pointer" }}
          />{" "}
          <HomeButtomText onClick={handleNavigateToHome}>Home</HomeButtomText>
        </HomeButtonLink>
        <TitleContainer>
          <Title
            text={"Hiring Analytics"}
            styles={{
              color: "var(--gray-900, #101828)",
              fontSize: "1.25rem",
              fontStyle: "normal",
              fontWeight: 600,
              lineHeight: "2.25rem",
            }}
          />
        </TitleContainer>
      </Header>
      <ContentContainer>
        {!!widgets?.length && (
          <>
            {widgets.slice(0, 1).map((row, index) => (
              <Row key={row[0]?.widgetId} index={index}>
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
                        filters={combinedFilters}
                        onFilterChange={widget.onFilterChange}
                        onDownload={
                          widget.widgetId !== "filter-widget"
                            ? () => {
                                toggleDownloadPopup(true);
                                setWidgetToDownload(widget.widgetId);
                              }
                            : undefined
                        }
                      />
                    </WidgetSkeleton>
                  )
                )}
              </Row>
            ))}
            {widgets.slice(1, 2).map((row, index) => (
              <Row key={row[0]?.widgetId} index={index}>
                {isFilterDataLoading ? (
                  <LoadingContainer style={{ flex: 1 }}>
                    <WidgetLoader />
                  </LoadingContainer>
                ) : (
                  <FilterContainer>
                    {!!filterData && !isFilterDataLoading && (
                      <FilterWidget
                        data={filterData}
                        config={FILTER_CONFIG}
                        // filters={filterWidgetSelections}
                        onFilterChange={(filters) => {
                          setLocalFilters((sf) => ({
                            ...sf,
                            ...filters,
                          }));
                        }}
                        dashboardId={"hiring_funnel"}
                      />
                    )}
                  </FilterContainer>
                )}
                {row.map((widget) =>
                  loaders[widget.widgetId] || isFilterDataLoading ? (
                    <WidgetLoader
                      style={{ flex: widget.widgetPosition.width }}
                      key={widget.widgetId}
                    />
                  ) : (
                    <WidgetSkeleton
                      style={{ flex: widget.widgetPosition.width, overflowX: "hidden" }}
                      key={widget.widgetId}
                    >
                      <widget.Component
                        data={widgetDataMap[widget.widgetId]}
                        config={configs[widget.widgetId]}
                        filters={combinedFilters}
                        onFilterChange={widget.onFilterChange}
                        onDownload={
                          widget.widgetId !== "filter-widget"
                            ? () => {
                                toggleDownloadPopup(true);
                                setWidgetToDownload(widget.widgetId);
                              }
                            : undefined
                        }
                      />
                    </WidgetSkeleton>
                  )
                )}
              </Row>
            ))}
            {widgets.slice(2).map((row, index) => (
              <Row key={row[0]?.widgetId} index={index}>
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
                        filters={combinedFilters}
                        onFilterChange={widget.onFilterChange}
                        onDownload={
                          widget.widgetId !== "filter-widget"
                            ? () => {
                                toggleDownloadPopup(true);
                                setWidgetToDownload(widget.widgetId);
                              }
                            : undefined
                        }
                      />
                    </WidgetSkeleton>
                  )
                )}
              </Row>
            ))}
          </>
        )}
      </ContentContainer>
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
    </HiringAnalyticsContainer>
  );
};

export default HiringAnalytics;
