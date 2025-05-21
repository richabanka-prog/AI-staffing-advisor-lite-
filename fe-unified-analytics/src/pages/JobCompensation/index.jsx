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
  LoaderContainer,
  WidgetsContainer,
  WidgetContainer,
  CompensationWidgets,
  HomeButtonLink,
  HomeButtomText,
  TitleContainer,
  Title,
  BetaText,
  Link,
  Arrow,
  InfoContainer,
  InfoTitle,
} from "./styles";

import Icon from "../../components/common/Icon";
import FilterWidget from "../../widgets/Programmatic/FilterWidget";
import JobCompensationCompareWidget from "../../widgets/Programmatic/JobCompensationCompareWidget";
import PublisherAnalysisWidget from "../../widgets/Programmatic/PublisherAnalysisWidget";
import TableWidget from "../../widgets/Programmatic/TableWidget";
import Loader from "../../components/common/Loader";

import { PROGRAMMATIC_ROUTE } from "../../constants/AppRoutes";
import useOnClickOutside from "../../utils/useOnClickOutside";
import { BETA_TEXT, buildFilterPayload, JOB_COMPENSATION_COMPARE_CONFIG, JOB_COMPENSATION_COMPARE_DATA, TABLE_CONFIG, TABLE_DATA } from "./helpers";
import { DASHBOARD_MAP, UNIFIED_ANALYTICS_FEEDBACK_EMAIL } from "../../constants/AppConstants";
import { useFetchFilterDataViewMore } from "../../api/common";
import { useGlobalDataStore, useGlobalFiltersStore } from "../../stores/global";
import { buildFilterDataPayload } from "../../components/ViewMore/helpers";
import { PUBLISHER_ANALYSIS_CONFIG, PUBLISHER_ANALYSIS_DATA } from "./helpers";
import { JOB_COMPENSATION_CONFIG_MAP } from "../../components/common/DetailedInsightsAPI/apiBuilders";

const JobCompensation = ({
  dbDetails,
}) => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  const {
    models
  } = useGlobalDataStore(useShallow((state) => ({
    models: state.models,
  })))

  const {
    globalFilters
  } = useGlobalFiltersStore()

  const [isBetaPopupExpanded, toggleBetaPopup] = useState(false);
  const [filterData, setFilterData] = useState(null);
  const wrapperRef = useRef(null);

  const {
    data: { data: filterDataRes = [] } = {},
    isLoading: isFilterDataLoading
  } = useFetchFilterDataViewMore(
    buildFilterPayload({ filters: globalFilters, models }),
    { dbDetails, globalFilters },
  )

  const filterWidgetFilters = useMemo(() => {
    let filters = null;
    if (!!JOB_COMPENSATION_CONFIG_MAP?.defaultFilters) {
      filters = JOB_COMPENSATION_CONFIG_MAP.defaultFilters.map(
        (item) => item.name
      );
    }
    return filters;
  }, []);

  const handleNavigateToHome = useCallback(() => {
    const params = Object.fromEntries([...searchParams]);
    const urlSearchParams = "?" + new URLSearchParams(params).toString();
    navigate({
      pathname: PROGRAMMATIC_ROUTE,
      search: urlSearchParams,
    });
  }, [navigate, searchParams]);

  useEffect(() => {
    if (!!filterDataRes && Array.isArray(filterDataRes)) {
      const filterData = filterDataRes.filter(
        (filterDataValue) => !!filterDataValue?.["filter_data.attributes"]
      );
      setFilterData(filterData);
    }
  }, [filterDataRes])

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
                config={JOB_COMPENSATION_CONFIG_MAP.filterConfig}
                filters={filterWidgetFilters}
                // onFilterChange={onFilterChange}
                dashboardKey={DASHBOARD_MAP.jobCompensation.dashboardKey}
                widgetTitle={JOB_COMPENSATION_CONFIG_MAP.filterConfig?.title}
              />
            )}
          {
            (isFilterDataLoading) && (
              <LoaderContainer>
                <Loader size="small" />
              </LoaderContainer>
            )
          }
        </FiltersContainer>
        <WidgetsContainer>
          <CompensationWidgets>
            <WidgetContainer>
              <JobCompensationCompareWidget
                data={JOB_COMPENSATION_COMPARE_DATA}
                config={JOB_COMPENSATION_COMPARE_CONFIG}
                filters={{
                  "entity": "Category"
                }}
              />
            </WidgetContainer>
            {/* <WidgetContainer>
              <PublisherAnalysisWidget
                data={PUBLISHER_ANALYSIS_DATA}
                config={PUBLISHER_ANALYSIS_CONFIG}
                filter={"Category"}
              />
            </WidgetContainer> */}
          </CompensationWidgets>
          <WidgetContainer>
            <TableWidget
              data={TABLE_DATA}
              config={TABLE_CONFIG}
              filters={[
                "Category"
              ]}
            />
          </WidgetContainer>
        </WidgetsContainer>
      </Body >
    </JobCompensationContainer >
  );
};

export default JobCompensation;
