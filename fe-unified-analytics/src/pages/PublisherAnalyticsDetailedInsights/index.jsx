import { useEffect, useMemo, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { useShallow } from "zustand/react/shallow";

import Icon from "../../components/common/Icon";
import Title from "../../components/common/Title";
import Loader from "../../components/common/Loader";
import WidgetLoader from "../../components/common/WidgetLoader";

import {
  ContentContainer,
  Header,
  PublisherAnalyticsDetailedInsightsContainer,
  HomeButtomText,
  HomeButtonLink,
  Row,
  SkeletonContainer,
  TitleContainer,
  EmptyContainer,
  LoadingContainer,
} from "./styles";

import { LOOKER_FILTER_KEYS, MIXPANEL_ATTRIBUTES_KEY, PROGRAMMATIC_IDENTIFIERS } from "../../constants/AppConstants";
import { PROGRAMMATIC_ROUTE } from "../../constants/AppRoutes";
import Mixpanel from "../../services/MixPanel";
import { useGlobalDataStore, useGlobalFiltersStore } from "../../stores/global";
import { buildPayload, getOrderedWidgets, getLocalFilters } from "./helpers";
import { useFetchProgrammaticWidgetsData } from "../../api/programmatic";
import Modal from "../../components/common/Modal";
import ReportDownloadForm from "../../pages/Reports/ReportDownloadForm";
import { DOWNLOAD_FORMAT_OPTIONS } from "./helpers";
import { downloadWidget } from "../../services/apis";
import { parseDownloadedFile } from "./helpers";
import { alert } from "../../components/common/Toast";

export const PublisherAnalyticsDetailedInsights = ({
  dashboardId = "publisher_analysis_sales_demo",
}) => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  const {
    hierarchy,
    products,
    demoDashboards,
  } = useGlobalDataStore(
    useShallow((state) => ({
      hierarchy: state.hierarchy,
      products: state.products,
      demoDashboards: state.demoDashboards,
    }))
  );

  const {
    globalFilters,
    setEmbedUrl,
  } = useGlobalFiltersStore(
    useShallow((state) => ({
      globalFilters: state.globalFilters,
      setEmbedUrl: state.setEmbedUrl,
    }))
  );

  const [localFilters, setLocalFilters] = useState(null);
  const [isDownloadPopupOpen, toggleDownloadPopup] = useState(false);
  const [isDownloading, toggleDownloading] = useState(false);
  const [widgetToDownload, setWidgetToDownload] = useState(null);

  const handleDownload = async (format) => {
    if (!!widgetToDownload) {
      toggleDownloading(true)
      try {
        const widget = widgets?.flatMap(row => row).find(widget => widget.widgetId === widgetToDownload)
        const payload = widget.buildPayload({ filters: combinedFilters, advancedFilterOptions: [] })
        const params = { format }
        const response = await downloadWidget({ payload, apiIdentifier: widget.widgetId, params, productId: PROGRAMMATIC_IDENTIFIERS.apiIdentifierKey })
        parseDownloadedFile({ response, format, name: widget.downloadedFileName })
        toggleDownloading(false)
        toggleDownloadPopup(false)
      } catch (error) {
        console.log("Error during widget download", error)
        alert("Error in downloading report. Please try again later.", "error")
        toggleDownloading(false)
      }
    }
  }

  const isLoading = !products?.length || !hierarchy;

  const combinedFilters = useMemo(() => {
    const { [LOOKER_FILTER_KEYS.DATE]: dateGlobal, ...filters } = globalFilters;

    return {
      ...filters,
      date: dateGlobal,
      ...localFilters,
    };
  }, [globalFilters, localFilters]);

  const canLoadWidgets = (() => {
    if (!dashboardId) return false;
    return true;
  })();

  const widgets = useMemo(() => {
    const mainWidget = demoDashboards?.programmatic?.main?.find(item => item.widgetId.startsWith(dashboardId));
    const widgetList = mainWidget?.detailedInsights || [];
    const widgetMap = getOrderedWidgets(widgetList);
    return widgetMap;
  }, [demoDashboards, dashboardId]);

  const configs = useMemo(() => {
    if (!widgets?.length) return {};
    const widgetsConfig = widgets
      ?.flatMap(row => row)
      ?.reduce((acc, widget) => ({ ...acc, [widget.widgetId]: widget.config }), {});

    return widgetsConfig;
  }, [widgets]);

  const apiResponse = useFetchProgrammaticWidgetsData(buildPayload({
    filters: combinedFilters,
    widgets: widgets?.flatMap(row => row),
    enabled: canLoadWidgets
  }));

  const loaders = useMemo(() => {
    if (!widgets?.length) return {};
    const allWidgets = widgets?.flatMap(row => row);
    const widgetLoaders = allWidgets
      .reduce((acc, { widgetId }, index) => {
        const isLoading = apiResponse[index]?.isLoading;
        return { ...acc, [widgetId]: !!isLoading };
      }, {});
    return widgetLoaders;
  }, [apiResponse, widgets]);

  const widgetDataMap = useMemo(() => {
    if (!widgets?.length) return {};
    const allWidgets = widgets?.flatMap(row => row);
    const widgetData = allWidgets
      .reduce((acc, { widgetId }, index) => {
        const data = apiResponse[index]?.data;
        if (!data) return { ...acc, [widgetId]: [] };
        return { ...acc, [widgetId]: data?.data?.data || [] };
      }, {});
    return widgetData;
  }, [apiResponse, widgets]);

  const handleNavigateToHome = () => {
    const params = Object.fromEntries([...searchParams]);
    const urlSearchParams = "?" + new URLSearchParams(params).toString();
    setEmbedUrl("");
    navigate({
      pathname: PROGRAMMATIC_ROUTE,
      search: urlSearchParams,
    });
  };

  const handleFilterChange = (filters) => {
    if (Array.isArray(filters)) {
      const final = filters.reduce((acc, { field, value }) => ({ ...acc, [field]: value }), {});
      setLocalFilters(lf => ({ ...lf, ...final }));
    } else {
      setLocalFilters(lf => ({
        ...lf,
        [filters.field]: filters.value
      }));
    }
  };

  useEffect(() => {
    Mixpanel.trackEvent("Detailed Insights Opened", {
      [MIXPANEL_ATTRIBUTES_KEY.WIDGET_NAME]: "Publisher Analytics",
    });
  }, []);

  useEffect(() => {
    if (!!demoDashboards?.programmatic?.main?.length) {
      setLocalFilters(lf => !lf ? getLocalFilters() : lf);
    }
  }, [demoDashboards]);

  const Load = (flex = "1", key) => (
    <LoadingContainer style={{ flex }} key={key}>
      <WidgetLoader />
    </LoadingContainer>
  );

  return (
    <PublisherAnalyticsDetailedInsightsContainer>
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
      <ContentContainer>
        {(!isLoading && !!widgets?.length) && widgets.map(row => (
          <Row key={row[0]?.widgetId}>
            {row.map(widget => (
              loaders[widget.widgetId] ? Load(widget.widgetPosition.width, widget.widgetId) : (
                <SkeletonContainer style={{ flex: widget.widgetPosition.width }} key={widget.widgetId}>
                  <widget.Component
                    data={widgetDataMap[widget.widgetId]}
                    config={configs[widget.widgetId]}
                    filters={!!widget?.buildFilterProps ? widget?.buildFilterProps({ filters: combinedFilters, config: configs[widget.widgetId] }) : null}
                    onFilterChange={handleFilterChange}
                    widgetId={widget.widgetId}
                    onDownload={() => {
                      toggleDownloadPopup(true)
                      setWidgetToDownload(widget.widgetId)
                    }}
                  />
                </SkeletonContainer>
              )
            ))}
          </Row>
        ))}
        {isLoading && (
          <EmptyContainer>
            <Loader size="medium" />
          </EmptyContainer>
        )}
      </ContentContainer>
      {
        isDownloadPopupOpen && (
          <Modal position="center" className="DownloadModal" onClose={toggleDownloadPopup}>
            <ReportDownloadForm
              options={DOWNLOAD_FORMAT_OPTIONS}
              showLoadingIcon
              isLoading={isDownloading}
              onSubmit={handleDownload}
              onClose={() => {
                toggleDownloadPopup(false)
              }} />
          </Modal>
        )
      }
    </PublisherAnalyticsDetailedInsightsContainer>
  );
};

export default PublisherAnalyticsDetailedInsights;