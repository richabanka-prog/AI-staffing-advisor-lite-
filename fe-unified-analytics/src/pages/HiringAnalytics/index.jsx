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
  SkeletonContainer,
  TitleContainer,
  LoadingContainer,
} from "./styles";

import Icon from "../../components/common/Icon";
import Title from "../../components/common/Title";
import FilterWidget from "../../widgets/Programmatic/FilterWidget";
import WidgetLoader from "../../components/common/WidgetLoader";
import Modal from "../../components/common/Modal";
import ReportDownloadForm from "../Reports/ReportDownloadForm";
import { alert } from "../../components/common/Toast";

import { HIRING_FUNNEL_DETAILED_INSIGHTS_WIDGETS, FILTER_CONFIG, buildFilterPayload, buildPayload, buildPayloadForWidget, processWidgetData, getOrderedWidgets, parseDownloadedFile, DOWNLOAD_FORMAT_OPTIONS } from "./helpers";
import { PROGRAMMATIC_ROUTE } from "../../constants/AppRoutes";
import { PROGRAMMATIC_IDENTIFIERS } from "../../constants/AppConstants";
import { useFetchWidgetData } from "../../api/detailedInsights";
import { useGlobalFiltersStore, useGlobalDataStore } from "../../stores/global";
import { useFetchProgrammaticWidgetsData } from "../../api/programmatic";
import { downloadWidget } from "../../services/apis";

export const HiringAnalytics = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  let navigate = useNavigate();

  const { filterWidgetApiKey, demoDashboards } = useGlobalDataStore(
    useShallow((state) => ({
      filterWidgetApiKey: state.filterWidgetApiKey,
      demoDashboards: state.demoDashboards
    }))
  );

  const {
    globalFilters,
  } = useGlobalFiltersStore(
    useShallow((state) => ({
      globalFilters: state.globalFilters,
    }))
  );

  const [localFilters, setLocalFilters] = useState(null)
  const [isDownloadPopupOpen, toggleDownloadPopup] = useState(false)
  const [isDownloading, toggleDownloading] = useState(false)
  const [widgetToDownload, setWidgetToDownload] = useState(null)

  const combinedFilters = useMemo(() => {
    if (!localFilters) return null
    const finalFilters = {
      ...globalFilters,
      ...localFilters,
    };
    return finalFilters;
  }, [globalFilters, localFilters])

  const {
    data: { data: { data: filterDataRes = [] } = {} } = {},
    isLoading: isFilterDataLoading
  } = useFetchWidgetData(
    buildFilterPayload({
      filters: globalFilters,
      widgetId: "hiring_funnel_sales_demo_prod",
      filterWidgetApiKey
    })
  );

  const filterData = useMemo(() => {
    if (!!filterDataRes && Array.isArray(filterDataRes)) {
      const filterData = filterDataRes.filter(item => !!item?.["Attributes"]?.length);
      return filterData;
    }
    return []
  }, [filterDataRes])

  const widgets = useMemo(() => {
    const mainWidget = demoDashboards?.programmatic?.main?.find(item => item.widgetId.startsWith("hiring_funnel"))
    const widgetList = mainWidget?.detailedInsights || []
    const widgetMap = getOrderedWidgets(widgetList)
    return widgetMap
  }, [demoDashboards])

  const configs = useMemo(() => {
    if (!widgets?.length) return []
    const widgetsConfig = widgets
      ?.flatMap(row => row)
      ?.reduce((acc, widget) => ({ ...acc, [widget.widgetId]: widget.config }), {})

    return widgetsConfig
  }, [widgets])

  const apiResponse = useFetchProgrammaticWidgetsData(buildPayload({
    filters: combinedFilters,
    widgets: widgets?.flatMap(row => row),
    enabled: !!widgets?.length
  }));

  const loaders = useMemo(() => {
    if (!widgets?.length) return {}
    const allWidgets = widgets?.flatMap(row => row)
    const widgetLoaders = allWidgets
      .reduce((acc, { widgetId }, index) => {
        const isLoading = apiResponse[index]?.isLoading
        return { ...acc, [widgetId]: !!isLoading }
      }, {})
    return widgetLoaders
  }, [apiResponse, widgets])

  const widgetDataMap = useMemo(() => {
    if (!widgets?.length || !apiResponse?.length) return []
    const allWidgets = widgets?.flatMap(row => row)
    const widgetData = allWidgets
      .reduce((acc, widget, index) => {
        const data = apiResponse[index]?.data
        if (!data) return { ...acc, [widget.widgetId]: [] }
        return { ...acc, [widget.widgetId]: processWidgetData({ data: data?.data?.data, filters: combinedFilters, widget }) }
      }, {})
    return widgetData
  }, [apiResponse, widgets, combinedFilters, configs])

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
      toggleDownloading(true)
      try {
        const widget = widgets?.flatMap(row => row).find(w => w.widgetId === widgetToDownload)
        const payload = buildPayloadForWidget({ filters: combinedFilters, widgetId: widget.widgetId })
        const params = { format }
        const response = await downloadWidget({ payload, apiIdentifier: widget.widgetId, params, productId: PROGRAMMATIC_IDENTIFIERS.apiIdentifierKey })
        parseDownloadedFile({ response, format, name: widget.downloadedFileName || "Hiring Analytics" })
        toggleDownloading(false)
        toggleDownloadPopup(false)
      } catch (error) {
        console.log("Error during widget download", error)
        alert("Error in downloading report. Please try again later.", "error")
        toggleDownloading(false)
      }
    }
  };

  useEffect(() => {
    if (!!widgets.length) {
      setLocalFilters(lf => !lf ? {
        hiringFunnelFilter: "",
      } : lf)
    }
  }, [JSON.stringify(widgets)])

  const Load = (flex = "1", widgetId) => (
    <LoadingContainer style={{ flex }} key={widgetId}>
      <WidgetLoader />
    </LoadingContainer>
  )

  return (
    <HiringAnalyticsContainer>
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
        {
          !!widgets?.length && (
            <>
              {
                widgets.slice(0, 1).map((row, index) => (
                  <Row key={row[0]?.widgetId} index={index}>
                    {
                      row.map((widget) => (
                        (loaders[widget.widgetId]) ? Load(widget.widgetPosition.width, widget.widgetId) : (
                          <SkeletonContainer
                            style={{ flex: widget.widgetPosition.width }}
                            key={widget.widgetId}
                          >
                            <widget.Component
                              data={widgetDataMap[widget.widgetId]}
                              config={configs[widget.widgetId]}
                              filters={combinedFilters}
                              onFilterChange={widget.onFilterChange}
                              onDownload={widget.widgetId !== "filter-widget" ? () => {
                                toggleDownloadPopup(true)
                                setWidgetToDownload(widget.widgetId)
                              } : undefined}
                            />
                          </SkeletonContainer>
                        ))
                      )
                    }
                  </Row>
                ))
              }
              {
                widgets.slice(1, 2).map((row, index) => (
                  <Row key={row[0]?.widgetId} index={index}>
                    {
                      isFilterDataLoading ? (
                        <LoadingContainer style={{ flex: 1 }}>
                          <WidgetLoader />
                        </LoadingContainer>
                      ) : (
                        <FilterContainer>
                          {
                            (!!filterData && !isFilterDataLoading) && (
                              <FilterWidget
                                data={filterData}
                                config={FILTER_CONFIG}
                                // filters={filterWidgetSelections}
                                onFilterChange={(filters) => {
                                  console.log("in filter change", filters)
                                  setLocalFilters((sf) => ({
                                    ...sf,
                                    ...filters,
                                  }));
                                }}
                                dashboardId={"hiring_funnel"}
                              />
                            )
                          }
                        </FilterContainer>
                      )
                    }
                    {
                      row.map((widget) => (
                        (loaders[widget.widgetId] || isFilterDataLoading) ? Load(widget.widgetPosition.width, widget.widgetId) : (
                          <SkeletonContainer
                            style={{ flex: widget.widgetPosition.width, overflowX: "hidden" }}
                            key={widget.widgetId}
                          >
                            <widget.Component
                              data={widgetDataMap[widget.widgetId]}
                              config={configs[widget.widgetId]}
                              filters={combinedFilters}
                              onFilterChange={widget.onFilterChange}
                              onDownload={widget.widgetId !== "filter-widget" ? () => {
                                toggleDownloadPopup(true)
                                setWidgetToDownload(widget.widgetId)
                              } : undefined}
                            />
                          </SkeletonContainer>
                        )
                      ))
                    }
                  </Row>
                ))
              }
              {
                widgets.slice(2).map((row, index) => (
                  <Row key={row[0]?.widgetId} index={index}>
                    {row.map((widget) => (
                      (loaders[widget.widgetId]) ? Load(widget.widgetPosition.width, widget.widgetId) : (
                        <SkeletonContainer
                          style={{ flex: widget.widgetPosition.width }}
                          key={widget.widgetId}
                        >
                          <widget.Component
                            data={widgetDataMap[widget.widgetId]}
                            config={configs[widget.widgetId]}
                            filters={combinedFilters}
                            onFilterChange={widget.onFilterChange}
                            onDownload={widget.widgetId !== "filter-widget" ? () => {
                              toggleDownloadPopup(true)
                              setWidgetToDownload(widget.widgetId)
                            } : undefined}
                          />
                        </SkeletonContainer>
                      )
                    ))}
                  </Row>
                ))
              }
            </>
          )
        }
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
    </HiringAnalyticsContainer >
  );
};

export default HiringAnalytics;
