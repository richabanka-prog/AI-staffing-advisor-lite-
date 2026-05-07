import { useState, useMemo } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { useShallow } from "zustand/react/shallow";

import { ProgrammaticAPIContainer, Row, EmptyContainer } from "./styles";

import Modal from "../../components/common/Modal";
import ReportDownloadForm from "../../components/common/ReportDownloadForm";
import { alert } from "../../components/common/Toast";
import WidgetLoader from "../../components/common/WidgetLoader";
import WidgetSkeleton from "../../components/common/WidgetSkeleton";
import Loader from "../../components/common/Loader";

import { DOWNLOAD_FORMAT_OPTIONS } from "../../components/common/DetailedInsightsAPI/helpers";
import { useFetchWidgetsData, useFetchWidgetsForDashboard } from "../../api/common";
import {
  buildPayload,
  getOrderedWidgets,
  HIRING_FUNNEL_WIDGET_IDENTIFIER,
  parseDownloadedFile,
  PUBLISHER_ANALYTICS_WIDGET_IDENTIFIER,
  SOCIAL_PERFORMANCE_WIDGET_IDENTIFIER,
} from "./helpers";
import {
  HIRING_ANALYTICS_ROUTE,
  JOB_COMPENSATION_ROUTE,
  JOB_QUALITY_ROUTE,
  PUBLISHER_ANALYTICS_ROUTE,
  SOCIAL_ANALYTICS_ROUTE,
} from "../../constants/AppRoutes";
import { useGlobalDataStore, useGlobalFiltersStore } from "../../stores/global";
import { downloadWidget } from "../../apiHandlers/common";
import { GLOBAL_FILTER_KEYS, PROGRAMMATIC_IDENTIFIERS } from "../../constants/AppConstants";
import { JOB_COMPENSATION_CONFIG_MAP } from "../../pages/JobCompensation/apiBuilder";
import { JOB_QUALITY_WIDGET_IDENTIFIER } from "../JobQuality/helpers";
import { getDashboardIdForProduct } from "../../utils/helpers";

const ProgrammaticAPI = ({
  filters,
  advancedFilterOptions,
  onDetailedInsights,
  onFiltersChange,
  onGlobalFilterChange,
}) => {
  let [searchParams] = useSearchParams();
  let navigate = useNavigate();

  const { dashboards, demoAccounts } = useGlobalDataStore(
    useShallow((state) => ({
      dashboards: state.dashboards,
      demoAccounts: state.demoAccounts,
    }))
  );

  const { globalFilters, dateFormat } = useGlobalFiltersStore(
    useShallow((state) => ({
      globalFilters: state.globalFilters,
      dateFormat: state.dateFormat,
    }))
  );

  const [isDownloadPopupOpen, toggleDownloadPopup] = useState(false);
  const [widgetToDownload, setWidgetToDownload] = useState(null);
  const [isDownloading, toggleDownloading] = useState(false);
  const [loadAll, toggleLoadAll] = useState(false);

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
      filters,
      advancedFilterOptions,
      widgets: widgets?.flatMap((row) => row),
      loadAll,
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

  const handleOnDownload = (id) => {
    toggleDownloadPopup(true);
    setWidgetToDownload(id);
  };

  const handleFilterChange = (filters) => {
    if (Array.isArray(filters)) {
      const final = filters.reduce((acc, { field, value }) => ({ ...acc, [field]: value }), {});
      onFiltersChange(final);
    } else {
      onFiltersChange({
        [filters.field]: filters.value,
      });
    }
  };

  const handleGlobalFilterChange = (filters) => {
    onGlobalFilterChange(filters);
  };

  const handleDownloadSubmit = async (opt) => {
    if (!!widgetToDownload) {
      toggleDownloading(true);
      try {
        const widget = widgets
          ?.flatMap((row) => row)
          .find((widget) => widget.widgetId === widgetToDownload);
        const payload = widget.buildPayload({ filters, advancedFilterOptions });
        payload.filters.dateFormat = dateFormat;
        const params = { format: opt };
        const response = await downloadWidget({
          payload,
          apiIdentifier: widget.widgetId,
          params,
          productId: PROGRAMMATIC_IDENTIFIERS.apiIdentifierKey,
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

  const isDemoAccount = useMemo(() => {
    const accountId = globalFilters?.[GLOBAL_FILTER_KEYS.ACCOUNT_ID];
    return demoAccounts.includes(accountId);
  }, [globalFilters, demoAccounts]);

  const handleDetailedInisights = (id) => {
    if (id.startsWith(JOB_COMPENSATION_CONFIG_MAP.identifierKey)) {
      const params = Object.fromEntries([...searchParams]);
      const urlSearchParams = "?" + new URLSearchParams(params).toString();
      navigate({
        pathname: JOB_COMPENSATION_ROUTE,
        search: urlSearchParams,
      });
      return;
    } else if (id.startsWith(JOB_QUALITY_WIDGET_IDENTIFIER)) {
      const params = Object.fromEntries([...searchParams]);
      const urlSearchParams = "?" + new URLSearchParams(params).toString();
      navigate({
        pathname: JOB_QUALITY_ROUTE,
        search: urlSearchParams,
      });
      return;
    } else if (id.startsWith(HIRING_FUNNEL_WIDGET_IDENTIFIER) && isDemoAccount) {
      const params = Object.fromEntries([...searchParams]);
      const urlSearchParams = "?" + new URLSearchParams(params).toString();
      navigate({
        pathname: HIRING_ANALYTICS_ROUTE,
        search: urlSearchParams,
      });
      return;
    } else if (id.startsWith(PUBLISHER_ANALYTICS_WIDGET_IDENTIFIER) && isDemoAccount) {
      const params = Object.fromEntries([...searchParams]);
      const urlSearchParams = "?" + new URLSearchParams(params).toString();
      navigate({
        pathname: PUBLISHER_ANALYTICS_ROUTE,
        search: urlSearchParams,
      });
      return;
    } else if (id.startsWith(SOCIAL_PERFORMANCE_WIDGET_IDENTIFIER) && isDemoAccount) {
      const params = Object.fromEntries([...searchParams]);
      const urlSearchParams = "?" + new URLSearchParams(params).toString();
      navigate({
        pathname: SOCIAL_ANALYTICS_ROUTE,
        search: urlSearchParams,
      });
      return;
    }
    onDetailedInsights(id);
  };

  return (
    <ProgrammaticAPIContainer
      onScroll={(e) => {
        const scrolled = e.target.scrollTop;
        toggleLoadAll(scrolled > 300);
      }}
    >
      {!!widgets?.length &&
        widgets.map((row) => (
          <Row key={row[0]?.widgetId}>
            {row.map((widget) =>
              loaders[widget.widgetId] ? (
                <WidgetLoader style={{ flex: widget.widgetPosition.width }} key={widget.widgetId} />
              ) : (
                <WidgetSkeleton style={{ flex: widget.widgetPosition.width }} key={widget.widgetId}>
                  <widget.Component
                    data={widgetDataMap[widget.widgetId]}
                    config={configs[widget.widgetId]}
                    filters={
                      !!widget?.buildFilterProps
                        ? widget?.buildFilterProps({ filters, config: configs[widget.widgetId] })
                        : null
                    }
                    onFilterChange={handleFilterChange}
                    onGlobalFilterChange={handleGlobalFilterChange}
                    onDetailedInisights={() => handleDetailedInisights(widget.widgetId)}
                    onDownload={() => handleOnDownload(widget.widgetId)}
                  />
                </WidgetSkeleton>
              )
            )}
          </Row>
        ))}
      {isWidgetsForDashboardLoading && !widgets?.length && (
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
    </ProgrammaticAPIContainer>
  );
};

export default ProgrammaticAPI;
