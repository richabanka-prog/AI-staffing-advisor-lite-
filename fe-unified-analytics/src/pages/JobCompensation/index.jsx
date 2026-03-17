import React, { useCallback, useEffect, useRef, useState, useMemo } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { useShallow } from "zustand/react/shallow";
import { isAfter, isSameDay, startOfMonth, subMonths } from "date-fns";

import {
  JobCompensationContainer,
  Header,
  Body,
  FiltersContainer,
  WidgetsContainer,
  HomeButtonLink,
  HomeButtomText,
  TitleContainer,
  Title,
  BetaText,
  Link,
  Arrow,
  InfoContainer,
  InfoTitle,
  Row,
  EmptyContainer,
} from "./styles";

import Icon from "../../components/common/Icon";
import FilterWidget from "../../widgets/Programmatic/FilterWidget";
import WidgetLoader from "../../components/common/WidgetLoader";
import WidgetSkeleton from "../../components/common/WidgetSkeleton";
import JobCompare from "./JobCompare";
import Modal from "../../components/common/Modal";
import ReportDownloadForm from "../../components/common/ReportDownloadForm";
import Loader from "../../components/common/Loader";

import { PROGRAMMATIC_ROUTE } from "../../constants/AppRoutes";
import useOnClickOutside from "../../utils/useOnClickOutside";
import {
  BETA_TEXT,
  buildFilterPayload,
  buildPayload,
  buildVsPayload,
  getOrderedWidgets,
  parseDownloadedFile,
  processVsData,
} from "./helpers";
import {
  GLOBAL_FILTER_KEYS,
  MIXPANEL_ATTRIBUTES_KEY,
  PROGRAMMATIC_IDENTIFIERS,
  UNIFIED_ANALYTICS_FEEDBACK_EMAIL,
} from "../../constants/AppConstants";
import { useGlobalDataStore, useGlobalFiltersStore } from "../../stores/global";
import {
  JOB_COMPENSATION_CONFIG_MAP,
  MAIN_WIDGET_IDENTIFIER,
  WIDGET_IDENTIFIER_COMPENSATION_VS,
} from "./apiBuilder";
import { useFetchFilters } from "../../api/detailedInsights";
import { parseDateToCurrentTimezone } from "../../utils/dateHelpers";
import { DOWNLOAD_FORMAT_OPTIONS } from "../../components/common/DetailedInsightsAPI/helpers";
import { downloadWidget } from "../../apiHandlers/common";
import Mixpanel from "../../services/MixPanel";
import {
  useFetchWidgetData,
  useFetchWidgetsData,
  useFetchWidgetsForDashboard,
} from "../../api/common";
import { getDashboardIdForProduct } from "../../utils/helpers";

const JobCompensation = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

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

  const [filterWidgetSelections, setFilterWidgetSelections] = useState(null);
  const [widgetFilters, setWidgetFilters] = useState({ metric: "Category" });
  const [isBetaPopupExpanded, toggleBetaPopup] = useState(false);
  const [isJobCompareOpen, toggleJobCompare] = useState(false);
  const [jobCompareDetails, setJobCompareDetails] = useState(null);
  const [isDownloadPopupOpen, toggleDownloadPopup] = useState(false);
  const [isDownloading, toggleDownloading] = useState(false);
  const [widgetToDownload, setWidgetToDownload] = useState(null);
  const wrapperRef = useRef(null);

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
    const date = globalFilters[GLOBAL_FILTER_KEYS.DATE];
    if (!Object.keys(globalFilters || {})?.length) return GLOBAL_FILTERS_INITIAL_VALUES;
    let useOldNewTable = "OLD";
    const startDate = parseDateToCurrentTimezone(date?.split(" ")?.[0] || "");
    if (!!startDate) {
      const threeMonthsAgo = startOfMonth(subMonths(new Date(), 3));
      if (isSameDay(startDate, threeMonthsAgo) || isAfter(startDate, threeMonthsAgo)) {
        useOldNewTable = "NEW";
      }
    }
    return {
      ...globalFilters,
      ...widgetFilters,
      useOldNewTable,
    };
  }, [globalFilters, widgetFilters]);

  const { data: { data: { data: filterDataRes = [] } = {} } = {}, isPending: isFilterDataLoading } =
    useFetchFilters(
      buildFilterPayload({
        filters: combinedFilters,
      })
    );

  const filterData = useMemo(() => {
    if (!!filterDataRes && Array.isArray(filterDataRes)) {
      const filterData = filterDataRes.filter((item) => !!item?.["Attributes"]?.length);
      return filterData;
    }
    return [];
  }, [filterDataRes]);

  const filterConfig = useMemo(() => {
    return JOB_COMPENSATION_CONFIG_MAP?.filterConfig || null;
  }, []);

  const widgets = useMemo(() => {
    if (!widgetList?.length) return [];
    const mainWidget = widgetList?.find((item) =>
      item.widgetId.startsWith(JOB_COMPENSATION_CONFIG_MAP.identifierKey)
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
    })
  );

  const { data: { data: { data: vsTotalData = [] } = {} } = {}, isPending: isVsTotalDataLoading } =
    useFetchWidgetData(
      buildVsPayload({
        filters: combinedFilters,
        widgetId: widgets
          ?.flatMap((row) => row)
          ?.find((widget) => widget.widgetId.startsWith(WIDGET_IDENTIFIER_COMPENSATION_VS))
          ?.widgetId,
      })
    );

  const loaders = useMemo(() => {
    if (!widgets?.length) return {};
    const allWidgets = widgets?.flatMap((row) => row);
    const widgetLoaders = allWidgets.reduce((acc, { widgetId }, index) => {
      const isLoading = (() => {
        if (widgetId.startsWith(WIDGET_IDENTIFIER_COMPENSATION_VS)) {
          return (
            apiResponse[index]?.isPending || apiResponse[index]?.isIdle || isVsTotalDataLoading
          );
        }
        return apiResponse[index]?.isPending || apiResponse[index]?.isIdle;
      })();
      return { ...acc, [widgetId]: !!isLoading };
    }, {});
    return widgetLoaders;
  }, [apiResponse, widgets, isVsTotalDataLoading]);

  const widgetDataMap = useMemo(() => {
    if (!widgets?.length) return [];
    const allWidgets = widgets?.flatMap((row) => row);
    const widgetData = allWidgets.reduce((acc, widget, index) => {
      const data = apiResponse[index]?.data;
      if (!data) return { ...acc, [widget.widgetId]: [] };
      if (widget.widgetId.startsWith(WIDGET_IDENTIFIER_COMPENSATION_VS)) {
        return {
          ...acc,
          [widget.widgetId]: processVsData({ data: data?.data?.data, totalData: vsTotalData }),
        };
      }
      return { ...acc, [widget.widgetId]: data?.data?.data };
    }, {});
    return widgetData;
  }, [apiResponse, widgets, combinedFilters, configs, vsTotalData]);

  const handleNavigateToHome = useCallback(() => {
    const params = Object.fromEntries([...searchParams]);
    const urlSearchParams = "?" + new URLSearchParams(params).toString();
    navigate({
      pathname: PROGRAMMATIC_ROUTE,
      search: urlSearchParams,
    });
  }, [navigate, searchParams]);

  const onFilterChange = async (filters) => {
    setWidgetFilters({ metric: Object.values(filters)[0] });
    const keys = Object.keys(filters);
    let finalFilters = filterWidgetSelections;
    keys.forEach((key) => {
      const index = filterConfig?.filtersToUpdate?.findIndex((item) => item.name === key);
      if (index !== -1) {
        finalFilters = [
          ...finalFilters.slice(0, index),
          { key, value: filters[key] },
          ...finalFilters.slice(index + 1),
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
        const payload = widget.buildPayload({ filters: combinedFilters });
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
    Mixpanel.trackEvent("Detailed Insights Opened", {
      [MIXPANEL_ATTRIBUTES_KEY.WIDGET_NAME]: "Job Compensation",
    });
  }, []);

  useOnClickOutside(wrapperRef, () => {
    if (isBetaPopupExpanded) {
      toggleBetaPopup(false);
    }
  });

  return (
    <JobCompensationContainer>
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
          <Title>Job Compensation</Title>
          <BetaText onClick={() => toggleBetaPopup(!isBetaPopupExpanded)} ref={wrapperRef}>
            beta
            <Icon name="info" alt="info" />
            {isBetaPopupExpanded && (
              <div>
                <InfoContainer>
                  <InfoTitle>Beta feature</InfoTitle>
                  {BETA_TEXT}
                  <Link href={`mailto:${UNIFIED_ANALYTICS_FEEDBACK_EMAIL}`}>Click here</Link>
                </InfoContainer>
                <Arrow />
              </div>
            )}
          </BetaText>
        </TitleContainer>
      </Header>
      <Body>
        <FiltersContainer>
          {!!filterData && !isFilterDataLoading && (
            <FilterWidget
              data={filterData}
              config={filterConfig}
              filters={filterWidgetSelections}
              onFilterChange={onFilterChange}
              dashboardId={MAIN_WIDGET_IDENTIFIER}
              // widgetTitle={JOB_COMPENSATION_CONFIG_MAP.filterConfig?.title}
            />
          )}
          {isFilterDataLoading && <WidgetLoader style={{ height: "100%" }} />}
        </FiltersContainer>
        {!!widgets?.length && (
          <WidgetsContainer>
            {!!widgets?.length &&
              widgets.map((row, index) => (
                <Row
                  key={row[0]?.widgetId}
                  isLoading={Object.values(loaders).some((item) => item)}
                  index={index}
                >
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
                          onClickJobCompareLink={(jsDetails) => {
                            setJobCompareDetails(jsDetails);
                            toggleJobCompare(true);
                          }}
                        />
                      </WidgetSkeleton>
                    )
                  )}
                </Row>
              ))}
          </WidgetsContainer>
        )}
        {!widgets?.length && (
          <EmptyContainer>
            <Loader size="medium" />
          </EmptyContainer>
        )}
        {isJobCompareOpen && (
          <JobCompare
            modalData={jobCompareDetails}
            onClose={() => {
              toggleJobCompare(false);
              setJobCompareDetails(null);
            }}
          />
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
    </JobCompensationContainer>
  );
};

export default JobCompensation;
