import React, {
  useCallback,
  useEffect,
  useRef,
  useState,
  useMemo
} from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { useShallow } from 'zustand/react/shallow';

import {
  JobCompensationContainer,
  Header,
  Body,
  FiltersContainer,
  WidgetsContainer,
  LoadingContainer,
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
  SkeletonContainer,
} from "./styles";

import Icon from "../../components/common/Icon";
import FilterWidget from "../../widgets/Programmatic/FilterWidget";
import WidgetLoader from "../../components/common/WidgetLoader";

import { PROGRAMMATIC_ROUTE } from "../../constants/AppRoutes";
import useOnClickOutside from "../../utils/useOnClickOutside";
import { BETA_TEXT, buildFilterPayload, buildPayload, getOrderedWidgets } from "./helpers";
import { UNIFIED_ANALYTICS_FEEDBACK_EMAIL } from "../../constants/AppConstants";
import { useGlobalDataStore, useGlobalFiltersStore } from "../../stores/global";
import { JOB_COMPENSATION_CONFIG_MAP, MAIN_WIDGET_IDENTIFIER } from "./apiBuilder";
import { useFetchWidgetData } from "../../api/detailedInsights";
import { useFetchProgrammaticWidgetsData } from "../../api/programmatic";

const JobCompensation = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  const {
    apiDashboards,
    filterWidgetApiKey
  } = useGlobalDataStore(
    useShallow((state) => ({
      apiDashboards: state.apiDashboards,
      filterWidgetApiKey: state.filterWidgetApiKey
    }))
  );

  const {
    globalFilters
  } = useGlobalFiltersStore(
    useShallow((state) => ({
      globalFilters: state.globalFilters,
    }))
  );

  const [filterWidgetSelections, setFilterWidgetSelections] = useState()
  const [isBetaPopupExpanded, toggleBetaPopup] = useState(false);
  const wrapperRef = useRef(null);

  const {
    data: { data: { data: filterDataRes = [] } = {} } = {},
    isLoading: isFilterDataLoading
  } = useFetchWidgetData(
    buildFilterPayload({
      filters: globalFilters,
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

  const filterConfig = useMemo(() => {
    return JOB_COMPENSATION_CONFIG_MAP?.filterConfig || null
  }, [])

  const widgets = useMemo(() => {
    const mainWidget = apiDashboards?.programmatic?.main?.find(item => item.widgetId.startsWith(JOB_COMPENSATION_CONFIG_MAP.identifierKey))
    const widgetList = mainWidget?.detailedInsights || []
    const widgetMap = getOrderedWidgets(widgetList)
    if (widgetMap?.length > 1) {
      return [[widgetMap[0][0]]]
    }
    return widgetMap
  }, [apiDashboards])

  const configs = useMemo(() => {
    if (!widgets?.length) return []
    const widgetsConfig = widgets
      ?.flatMap(row => row)
      ?.reduce((acc, widget) => ({ ...acc, [widget.widgetId]: widget.config }), {})

    return widgetsConfig
  }, [widgets])


  const apiResponse = useFetchProgrammaticWidgetsData(buildPayload({
    filters: globalFilters,
    widgets: widgets?.flatMap(row => row),
  }));

  console.log({ widgets, configs, apiResponse })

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
    if (!widgets?.length) return []
    const allWidgets = widgets?.flatMap(row => row)
    const widgetData = allWidgets
      .reduce((acc, widget, index) => {
        const data = apiResponse[index]?.data
        if (!data) return { ...acc, [widget.widgetId]: [] }
        // return { ...acc, [widget.widgetId]: processWidgetData({ data: data?.data?.data, filters: combinedFilters, widget }) }
        return { ...acc, [widget.widgetId]: data?.data?.data }
      }, {})
    return widgetData
  }, [apiResponse, widgets, globalFilters, configs])

  const handleNavigateToHome = useCallback(() => {
    const params = Object.fromEntries([...searchParams]);
    const urlSearchParams = "?" + new URLSearchParams(params).toString();
    navigate({
      pathname: PROGRAMMATIC_ROUTE,
      search: urlSearchParams,
    });
  }, [navigate, searchParams]);

  const onFilterChange = async (filters) => {
    // setWidgetFilters((sf) => ({
    //   ...sf,
    //   ...filters,
    // }));
    setFilterWidgetSelections(Object.values(filters));
  };

  useEffect(() => {
    if (!!filterConfig?.defaultFilters) {
      const defaults = filterConfig.defaultFilters.map(
        (item) => item.name
      );
      setFilterWidgetSelections(defaults)
    }
  }, [filterConfig])

  useOnClickOutside(wrapperRef, () => {
    if (isBetaPopupExpanded) {
      toggleBetaPopup(false);
    }
  });

  const Load = (flex = "1", widgetId) => (
    <LoadingContainer style={{ flex }} key={widgetId}>
      <WidgetLoader />
    </LoadingContainer>
  )

  return (
    <JobCompensationContainer>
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
          <Title>Job Compensation</Title>
          <BetaText
            onClick={() => toggleBetaPopup(!isBetaPopupExpanded)}
            ref={wrapperRef}
          >
            beta
            <Icon name="info" alt="info" />
            {
              isBetaPopupExpanded && (
                <div>
                  <InfoContainer>
                    <InfoTitle>Beta feature</InfoTitle>
                    {BETA_TEXT}
                    <Link href={`mailto:${UNIFIED_ANALYTICS_FEEDBACK_EMAIL}`}>
                      Click here
                    </Link>
                  </InfoContainer>
                  <Arrow />
                </div>
              )
            }
          </BetaText>
        </TitleContainer>
      </Header>
      <Body>
        <FiltersContainer>
          {
            (!!filterData && !isFilterDataLoading) && (
              <FilterWidget
                data={filterData}
                config={filterConfig}
                filters={filterWidgetSelections}
                // onFilterChange={onFilterChange}
                dashboardId={MAIN_WIDGET_IDENTIFIER}
              // widgetTitle={JOB_COMPENSATION_CONFIG_MAP.filterConfig?.title}
              />
            )}
          {
            (isFilterDataLoading) && (
              <LoadingContainer>
                <WidgetLoader />
              </LoadingContainer>
            )
          }
        </FiltersContainer>
        <WidgetsContainer>
          {
            !!widgets?.length && widgets.map((row, index) => (
              <Row key={row[0]?.widgetId} shouldScroll={index !== 0}>
                {
                  row.map(widget => (
                    loaders[widget.widgetId] ? Load(widget.widgetPosition.width, widget.widgetId) : (
                      <SkeletonContainer style={{ flex: widget.widgetPosition.width }} key={widget.widgetId}>
                        <widget.component
                          data={widgetDataMap[widget.widgetId]}
                          config={widget?.config}
                          filters={!!widget?.buildFilterProps ? widget?.buildFilterProps({ filters: globalFilters, config: configs[widget.widgetId], type: widget?.widgetId.includes("table") ? "table" : "graph" }) : null}
                          onFilterChange={(filters) => {
                            setWidgetFilters((sf) => ({
                              ...sf,
                              ...filters,
                            }));
                          }}
                          onDownload={() => {
                            toggleDownloadPopup(true)
                            setWidgetToDownload(widget.widgetId)
                          }}
                        />
                      </SkeletonContainer>
                    )
                  ))
                }
              </Row>
            ))
          }
        </WidgetsContainer>
      </Body >
    </JobCompensationContainer >
  );
};

export default JobCompensation;
