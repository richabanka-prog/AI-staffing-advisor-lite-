import { useEffect, useMemo, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { useShallow } from "zustand/react/shallow";

import {
  Body,
  Header,
  PublisherAnalyticsContainer,
  HomeButtomText,
  HomeButtonLink,
  Row,
  TitleContainer,
  EmptyContainer,
} from "./styles";

import Icon from "../../components/common/Icon";
import Title from "../../components/common/Title";
import Loader from "../../components/common/Loader";
import WidgetLoader from "../../components/common/WidgetLoader";
import WidgetSkeleton from "../../components/common/WidgetSkeleton";
import Modal from "../../components/common/Modal";
import ReportDownloadForm from "../../components/common/ReportDownloadForm";
import { alert } from "../../components/common/Toast";

import {
  GLOBAL_FILTER_KEYS,
  MIXPANEL_ATTRIBUTES_KEY,
  PROGRAMMATIC_IDENTIFIERS,
} from "../../constants/AppConstants";
import { PROGRAMMATIC_ROUTE } from "../../constants/AppRoutes";
import Mixpanel from "../../services/MixPanel";
import { useGlobalDataStore, useGlobalFiltersStore } from "../../stores/global";
import {
  buildPayload,
  getOrderedWidgets,
  getLocalFilters,
  PUBLISHER_ANALYSIS_DASHBOARD_ID,
} from "./helpers";
import { DOWNLOAD_FORMAT_OPTIONS } from "./helpers";
import { downloadWidget } from "../../apiHandlers/common";
import { parseDownloadedFile } from "./helpers";
import { useFetchWidgetsData, useFetchWidgetsForDashboard } from "../../api/common";
import { getDashboardIdForProduct } from "../../utils/helpers";

export const PublisherAnalytics = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  const { hierarchy, products, dashboards } = useGlobalDataStore(
    useShallow((state) => ({
      hierarchy: state.hierarchy,
      products: state.products,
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
        });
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

  const isLoading = !products?.length || !hierarchy;

  const combinedFilters = useMemo(() => {
    const { [GLOBAL_FILTER_KEYS.DATE]: dateGlobal, ...filters } = globalFilters;

    return {
      ...filters,
      date: dateGlobal,
      ...localFilters,
    };
  }, [globalFilters, localFilters]);

  const widgets = useMemo(() => {
    if (!widgetList?.length) return [];
    const mainWidget = widgetList?.find((item) =>
      item.widgetId.startsWith(PUBLISHER_ANALYSIS_DASHBOARD_ID)
    );
    const detailedInsightsWidgets = mainWidget?.detailedInsights || [];
    const widgetMap = getOrderedWidgets(detailedInsightsWidgets);
    return widgetMap;
  }, [widgetList]);

  const configs = useMemo(() => {
    if (!widgets?.length) return {};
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
    if (!widgets?.length) return {};
    const allWidgets = widgets?.flatMap((row) => row);
    const widgetData = allWidgets.reduce((acc, { widgetId }, index) => {
      const data = apiResponse[index]?.data;
      if (!data) return { ...acc, [widgetId]: [] };
      return { ...acc, [widgetId]: data?.data?.data || [] };
    }, {});
    return widgetData;
  }, [apiResponse, widgets]);

  const handleNavigateToHome = () => {
    const params = Object.fromEntries([...searchParams]);
    const urlSearchParams = "?" + new URLSearchParams(params).toString();
    navigate({
      pathname: PROGRAMMATIC_ROUTE,
      search: urlSearchParams,
    });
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
    Mixpanel.trackEvent("Detailed Insights Opened", {
      [MIXPANEL_ATTRIBUTES_KEY.WIDGET_NAME]: "Publisher Analytics",
    });
  }, []);

  useEffect(() => {
    if (!!widgets?.length) {
      setLocalFilters((lf) => (!lf ? getLocalFilters() : lf));
    }
  }, [widgets]);

  return (
    <PublisherAnalyticsContainer>
      <Header>
        <HomeButtonLink>
          <Icon
            name="arrow-circle-left"
            onClick={handleNavigateToHome}
            style={{ cursor: "pointer" }}
          />{" "}
          <HomeButtomText onClick={handleNavigateToHome}>Home</HomeButtomText>
        </HomeButtonLink>
        <TitleContainer>
          <Title
            text={"Publisher Analysis"}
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
                      widgetId={widget.widgetId}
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
      </Body>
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
    </PublisherAnalyticsContainer>
  );
};

export default PublisherAnalytics;
