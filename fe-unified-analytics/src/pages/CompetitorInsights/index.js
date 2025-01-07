import React, { useState, useEffect, useMemo } from "react";
import { useShallow } from 'zustand/react/shallow';
import {
  parse,
  startOfWeek,
  startOfMonth,
  endOfMonth,
  endOfWeek,
} from "date-fns";
import { useSearchParams } from "react-router-dom";

import {
  UnifiedViewContainer,
  ContentContainer,
  EmptyContainer,
  HeaderContainer,
  FiltersContainer
} from "./styles";

import Subheader from "../../components/common/Subheader";
import Loader from "../../components/common/Loader";
import EmbeddedDashboard from "../../components/EmbeddedDashboard";
import Datepicker from "../../components/common/Datepicker";
import Upgrade from "../Upgrade";

// import { getFiltersForDashboard } from "./helpers"
import { useGlobalDataStore, useGlobalFiltersStore } from '../../stores/global';
import { DATE_OPTIONS, LOOKER_FILTER_KEYS, UNIFIED_VIEW_IDENTIFIERS } from "../../constants/AppConstants";
import { formatDate } from "../../utils/dateHelpers";
import Mixpanel from "../../services/MixPanel";
import { getSelectedEntityName, searchHierarchyAcrossProducts } from "../../utils/searchHelpers";



import Updates from "../../widgets/CompetitorInsights/Updates";
import CompetitorBenefits from "../../widgets/CompetitorInsights/CompetitorBenefits";
import { UPDATES_CONFIG, UPDATES_DATA } from "../../configs/CompetitorInsights/Updates";
import { COMPETITOR_BENEFITS_CONFIG } from "../../configs/CompetitorInsights/CompetitorBenefits";
import SimpleTableWidget from "../../widgets/common/SimpleTableWidget";
import { PAGE_WISE_METRICS_CONFIG, PAGE_WISE_METRICS_DATA } from "../../configs/CareerSite/PageWiseMetrics"
import BarChartWidget from "../../widgets/common/BarChartWidget";
import { COMPETITORS_JOB_QUALITY_CONFIG, COMPETITORS_JOB_QUALITY_DATA } from "../../configs/CompetitorInsights/CompetitorsJobQuality";
import { LOCATION_WISE_CHANGE_CONFIG, LOCATION_WISE_CHANGE_DATA } from "../../configs/CompetitorInsights/LocationWiseChange";
import { TOP_COMPETITORS_CONFIG, TOP_COMPETITORS_DATA } from "../../configs/CompetitorInsights/TopCompetitors";
import CompetitorTrendWidget from "../../widgets/CompetitorInsights/CompetitorTrend";
import { COMPETITOR_TREND_CONFIG, COMPETITOR_TREND_DATA } from "../../configs/CompetitorInsights/CompetitorTrend";
import TopCompetitorWidget from "../../widgets/CompetitorInsights/TopCompetitors";
import LocationWiseChangeWidget from "../../widgets/CompetitorInsights/LocationWiseChangeWidget";



const CompetitorInsights = ({
  localWidgetFilters,
  viewMode,
}) => {
  let [searchParams, setSearchParams] = useSearchParams();

  const { views, products, hierarchy } = useGlobalDataStore(
    useShallow((state) => ({
      views: state.views,
      products: state.products,
      hierarchy: state.hierarchy,
    }))
  );

  const { globalFilters, embedUrl } = useGlobalFiltersStore(
    useShallow((state) => ({
      globalFilters: state.globalFilters,
      embedUrl: state.embedUrl,
    }))
  );

  const [selectedDate, setSelectedDate] = useState(null);
  const [isDbLoading, toggleDbLoading] = useState(false)

  const combinedFilters = useMemo(() => {
    const combined = {
      // ...getFiltersForDashboard(localWidgetFilters),
    }
    return combined
  }, [localWidgetFilters])

  const onDateChange = (date, option) => {
    console.log("in date change", date);
    let toEndDate = date;
    if (option.key === "this week" || option.key === "this month") {
      const start =
        option.key === "this week"
          ? startOfWeek(new Date(), { weekStartsOn: 1 })
          : startOfMonth(new Date());
      const end =
        option.key === "this week"
          ? endOfWeek(new Date(), { weekStartsOn: 1 })
          : endOfMonth(new Date());
      toEndDate = `${formatDate(start, "start")} to ${formatDate(end, "end")}`;
    }
    if (option.key === "custom") {
      const dateOption = DATE_OPTIONS.find((item) => item.key === "this month");
      if (date === dateOption.getDateFilterString()) {
        toEndDate = dateOption.getDateFilterStringTillEnd();
      }
    }
    setSearchParams({
      ...Object.fromEntries([...searchParams]),
      Date: date,
      dateProjectedSpend: toEndDate,
    });
  };

  useEffect(() => {
    if (!!globalFilters) {
      const {
        [LOOKER_FILTER_KEYS.DATE]: date,
      } = globalFilters;
      if (date) {
        const [d1, d2] = date.split(" to ");
        const start = parse(d1?.split(" ")[0], "yyyy-MM-dd", new Date());
        const end = parse(d2?.split(" ")[0], "yyyy-MM-dd", new Date());
        setSelectedDate([start, end]);
      } else {
        setSelectedDate(null);
      }
    }
  }, [globalFilters]);

  useEffect(() => {
    Mixpanel.trackEvent("Career Site Analytics Opened", {});
  }, []);

  const isLoading = !products?.length || !hierarchy || !globalFilters[LOOKER_FILTER_KEYS.ACCOUNT_ID];

  const isLocked = !products?.length ||
    !hierarchy ||
    !globalFilters[LOOKER_FILTER_KEYS.ACCOUNT_ID] ||
    !products.find(item => item.productKey === UNIFIED_VIEW_IDENTIFIERS.productKey) ||
    !hierarchy?.[UNIFIED_VIEW_IDENTIFIERS.productKey]?.find(item => item?.id === globalFilters[LOOKER_FILTER_KEYS.ACCOUNT_ID]);

  if (isLocked && !isLoading) {
    const results = searchHierarchyAcrossProducts(hierarchy, globalFilters)
    const entity = results?.name?.[LOOKER_FILTER_KEYS.SUB_ACCOUNT_ID] || results?.name?.[LOOKER_FILTER_KEYS.ACCOUNT_ID] || ""
    return (
      <Upgrade
        entity={entity}
        {...UNIFIED_VIEW_IDENTIFIERS.unlockDetails}
      />
    )
  }

  return (
    <UnifiedViewContainer>
      {/* <HeaderContainer>
        <Subheader
          viewMode={viewMode}
          views={views}
          entity={getSelectedEntityName(hierarchy, globalFilters, UNIFIED_VIEW_IDENTIFIERS).name}
          entityType={getSelectedEntityName(hierarchy, globalFilters, UNIFIED_VIEW_IDENTIFIERS).type}
          showWelcomeText
        />
        <FiltersContainer>
          <Datepicker
            selected={selectedDate}
            disabled={isDbLoading}
            onChange={onDateChange}
            className="Datepicker__mobile"
          />
        </FiltersContainer>
      </HeaderContainer> */}
      <ContentContainer>
        <div style={{ display: "flex", gap: "1rem", overflow: "auto" }}>
          <div style={{ display: "flex", gap: "1rem", height: "50vh", flex: "1" }}>
            <Updates
              config={UPDATES_CONFIG}
              data={UPDATES_DATA}
            />
          </div>
          <div style={{ display: "flex", gap: "1rem", height: "50vh", flex: "2" }}>
            <CompetitorTrendWidget
              config={COMPETITOR_TREND_CONFIG}
              data={[]}
              filters={{
                tab: "Salary"
              }}
              onTriggerLocalFilter={(val) => {
                console.log("trigger change", val)
              }}
            />
          </div>
          <div style={{ display: "flex", gap: "1rem", height: "50vh", flex: "1" }}>
            <BarChartWidget
              data={COMPETITORS_JOB_QUALITY_DATA}
              config={COMPETITORS_JOB_QUALITY_CONFIG}
              uiConfig={{ width: 1378 }}
            />
          </div>
        </div>
        <div style={{ display: "flex", gap: "1rem", overflow: "auto" }}>
          <div style={{ display: "flex", gap: "1rem", height: "40vh", flex: "1" }}>
            <LocationWiseChangeWidget
              config={LOCATION_WISE_CHANGE_CONFIG}
              data={LOCATION_WISE_CHANGE_DATA}
              filters={{
                "metric": "job-postings",
                "competitors": "[{\"clients.client_name\":\"AT&T\",\"clients.client_id\":\"9b0fb9e1-bdc8-4470-ad52-98d52e27af82\"},{\"clients.client_name\":\"Comcast\",\"clients.client_id\":\"f96b94a2-09db-4d2c-9ffd-9e78d110ca43\"},{\"clients.client_name\":\"Spectrum\",\"clients.client_id\":\"c114e29d-7121-422f-8e80-02cc563f2e28\"},{\"clients.client_name\":\"T-Mobile\",\"clients.client_id\":\"6cc7cfe2-7a4a-4254-9824-fafb5ae1fb69\"},{\"clients.client_name\":\"Vitalia UK\",\"clients.client_id\":\"83939934-7213-456c-9afb-6275252bc907\"}]",
                "competitor": "Spectrum"
              }}
              onTriggerLocalFilter={(val) => {
                console.log("trigger change location", val)
              }}
            />
          </div>
          {/* <div style={{ display: "flex", gap: "1rem", height: "40vh", flex: "2" }}>
            <CompetitorBenefits
              config={COMPETITOR_BENEFITS_CONFIG}
            />
          </div> */}
        </div>
        <div style={{ display: "flex", gap: "1rem", overflow: "auto" }}>
          <div style={{ display: "flex", gap: "1rem", height: "55vh", flex: "1" }}>
            <TopCompetitorWidget
              data={TOP_COMPETITORS_DATA}
              config={TOP_COMPETITORS_CONFIG}
            />
          </div>
        </div>
        {/* <div style={{ display: "flex", flexDirection: "column", gap: "1rem", overflow: "auto" }}>
          <div style={{ display: "flex", gap: "1rem", height: "30vh" }}>
            <Updates
              config={UPDATES_CONFIG}
            />
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: "1rem", overflow: "auto" }}>
          <div style={{ display: "flex", gap: "1rem", height: "40vh" }}>
            <CompetitorBenefits
              config={COMPETITOR_BENEFITS_CONFIG}
            />
          </div>
        </div> */}
        {/* {
          (!!embedUrl && !isLoading && !isLocked) && (
            <EmbeddedDashboard
              embedURL={embedUrl}
              lookerFilter={globalFilters}
              localWidgetFilters={combinedFilters}
              onDbLoad={toggleDbLoading}
            />
          )
        } */}
        {
          isLoading && (
            <EmptyContainer>
              <Loader size="medium" />
            </EmptyContainer>
          )
        }
      </ContentContainer>
    </UnifiedViewContainer>
  );
};

export default CompetitorInsights;
