import React, { useState, useEffect, useMemo } from "react";
import { useLocation, useSearchParams } from "react-router-dom";
import { css } from "styled-components";
import {
  parse,
  startOfWeek,
  startOfMonth,
  endOfMonth,
  endOfWeek,
} from "date-fns";
import { useShallow } from "zustand/react/shallow";

import {
  JobSiteContainer,
  ContentContainer,
  EmptyContainer,
  HeaderContainer,
  FiltersContainer,
  TabContainer,
} from "./styles";

import Subheader from "../../components/common/Subheader";
import EmbeddedDashboard from "../../components/EmbeddedDashboard";
import Loader from "../../components/common/Loader";
import Datepicker from "../../components/common/Datepicker";
import Tab from "../../components/common/RouterTab";

import { CAREER_SITE_IDENTIFIERS, DATE_OPTIONS, JOB_SITE_IDENTIFIERS, LOOKER_FILTER_KEYS } from "../../constants/AppConstants";
import { formatDate } from "../../utils/dateHelpers";
import Mixpanel from "../../services/MixPanel";

import HorizontalBreakupWidget from "../../widgets/common/HorizontalBreakupWidget";
import StatListWithIconWidget from "../../widgets/common/StatListWithIconWidget";
import TrafficAndReachWidget from "../../widgets/CareerSite/TrafficAndReachWidget";
import PieChartWithLegendsWidget from "../../widgets/common/PiechartWithLegendsWidget";
import LineChartWidget from "../../widgets/common/LineChartWidget";
import StatWithLineChartWidget from "../../widgets/common/StatWithLineChartWidget";
import TableWidget from "../../widgets/common/SimpleTableWidget";
import StatWithColumnChartWidget from "../../widgets/common/StatWithColumnChartWidget";
import SpendAndImpactWidget from "../../widgets/CareerSite/SpendAndImpactWidget";
import FunnelWidget from "../../widgets/common/FunnelWidget";
import TimeDistributionWidget from "../../widgets/common/TimeDistributionWidget";
import GeographicDistributionWidget from "../../widgets/common/GeographicDistributionWidget";
import MultipleColumnChartWidget from "../../widgets/common/MultipleColumnChartWidget";
import BreakdownByCampaignWidget from "../../widgets/CareerSite/BreakdownByCampaignWidget";
import LineChartWithProgressStatsWidget from "../../widgets/common/LineChartWithProgressStatsWidget";
import OverviewWidget from "../../widgets/common/OverviewWidget";
import CTRWidget from "../../widgets/JobSite/CTR";
import SimpleTableWidget from "../../widgets/common/SimpleTableWidget";
import ApplicationFromAbandonmentRateWidget from "../../widgets/JobSite/ApplicationFromAbandonmentRateWidget";
import ColumnChartWidget from "../../widgets/common/ColumnChartWidget";
import PageLoadTimeWidget from "../../widgets/JobSite/PageLoadTimeWidget";

import {
  OVERALL_SCORE_CONFIG,
  OVERALL_SCORE_DATA,
} from "../../configs/CareerSite/OverallScore";
import { TRAFFIC_CONFIG, TRAFFIC_DATA } from "../../configs/JobSite/Traffic";
import {
  PAGE_WISE_METRICS_CONFIG,
  PAGE_WISE_METRICS_DATA,
} from "../../configs/CareerSite/PageWiseMetrics";
import {
  VISITORS_BY_CONFIG,
  VISITORS_BY_DATA,
} from "../../configs/CareerSite/VisitorsBy";
import {
  VISITORS_COMING_FROM_CONFIG,
  VISITORS_COMING_FROM_DATA,
} from "../../configs/JobSite/VisitorsComingFrom";
import {
  CONVERSION_CONFIG,
  CONVERSION_DATA,
} from "../../configs/JobSite/Conversion";
import {
  CONVERSION_FUNNEL_CONFIG,
  CONVERSION_FUNNEL_DATA,
} from "../../configs/JobSite/ConversionFunnel";
import { BREAKDOWN_TRAFFIC_DATA } from "../../configs/CareerSite/BreakdownTraffic";
import {
  BREAKDOWN_TOP_SOURCES_CONFIG,
  BREAKDOWN_TOP_SOURCES_DATA,
} from "../../configs/CareerSite/BreakdownTopSources";
import {
  BREAKDOWN_BY_CAMPAIGN_CONFIG,
  BREAKDOWN_BY_CAMPAIGN_DATA,
} from "../../configs/CareerSite/BreakdownByCampaign";
import {
  JOB_SEARCH_PERFORMANCE_CONFIG,
  JOB_SEARCH_PERFORMANCE_DATA,
} from "../../configs/JobSite/JobSearchPerformance";
import { CTR_CONFIG, CTR_DATA } from "../../configs/JobSite/CTR";
import {
  MOST_SEARCHED_CONFIG,
  MOST_SEARCHED_DATA,
} from "../../configs/JobSite/MostSearchedKeywords";
import {
  CONVERSION_PERCENTAGE_CONFIG,
  CONVERSION_PERCENTAGE_DATA,
} from "../../configs/JobSite/ConversionPercentage";
import {
  AVG_TIME_SPENT_CONFIG,
  AVG_TIME_SPENT_DATA,
} from "../../configs/JobSite/AvgTimeSpent";
import {
  APPLICATION_FORM_ABANDONMENT_RATE_CONFIG,
  APPLICATION_FORM_ABANDONMENT_RATE_DATA,
} from "../../configs/JobSite/ApplicationFormAbandonmentRate";
import {
  NEW_VISITORS_BY_KEYWORDS_CONFIG,
  NEW_VISITORS_BY_KEYWORDS_DATA,
} from "../../configs/JobSite/NewVisitorsByKeywords";
import {
  PAGE_LOAD_TIME_CONFIG,
  PAGE_LOAD_TIME_DATA,
} from "../../configs/JobSite/PageLoadTime";
import {
  SEO_SCORE_CONFIG,
  SEO_SCORE_DATA,
} from "../../configs/JobSite/SEOScore";

import { getItemFromLocalStorage } from "../../helpers/commonHelper";
import { buildPayload, getFiltersForDashboard } from "./helpers";
import { useGlobalDataStore, useGlobalFiltersStore } from "../../stores/global";
import { useFetchCampaigns, useFetchSources } from "../../api/careerSite";
import { getSelectedEntityName } from "../../utils/searchHelpers";
import { CAREER_SITE_ROUTE, JOB_SITE_ROUTE } from "../../constants/AppRoutes";

export const TAB_OPTIONS = [
  {
    title: "Career site",
    redirect: CAREER_SITE_IDENTIFIERS,
    route: CAREER_SITE_ROUTE,
  },
  {
    title: "Job site",
    redirect: JOB_SITE_IDENTIFIERS,
    route: JOB_SITE_ROUTE,
  },
];

const JobSite = ({ localWidgetFilters, viewMode }) => {
  let [searchParams, setSearchParams] = useSearchParams();
  let location = useLocation();

  const { hierarchy, products, dashboards } = useGlobalDataStore(
    useShallow((state) => ({
      hierarchy: state.hierarchy,
      products: state.products,
      dashboards : state.dashboards,
    }))
  );

  const { embedUrl, globalFilters, setEmbedUrl, setCurrentProduct} = useGlobalFiltersStore(
    useShallow((state) => ({
      embedUrl: state.embedUrl,
      globalFilters: state.globalFilters,
      setEmbedUrl: state.setEmbedUrl,
      setCurrentProduct: state.setCurrentProduct,
    }))
  );

  const [selectedDate, setSelectedDate] = useState(null);
  const [isDbLoading, toggleDbLoading] = useState(false);
  const [selectedTab, setSelectedTab] = useState("");

  const isLoading = !products?.length || !hierarchy;

  const combinedFilters = useMemo(() => {
    const combined = {
      ...getFiltersForDashboard(localWidgetFilters),
    };
    return combined;
  }, [localWidgetFilters]);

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
    const tab = TAB_OPTIONS.find((item) => item.route === location.pathname);
    const toSet = tab?.title;
    setSelectedTab(toSet);
    if (
      toSet === "Career site" ||
      toSet === "Job site"
    ) {
      const params = Object.fromEntries([...searchParams]);
      const dashboardId = !!tab?.redirect?.dashboardMapIdentifierKey
        ? dashboards?.[tab?.redirect?.dashboardMapIdentifierKey]?.id
        : "";
      if (!!dashboardId) {
        params[LOOKER_FILTER_KEYS.DASHBOARD_ID] =
          dashboards[tab?.redirect?.dashboardMapIdentifierKey]?.id;
      }
      setCurrentProduct(tab?.redirect)
      const urlSearchParams = "?" + new URLSearchParams(params).toString();
      setSearchParams(urlSearchParams);
      setEmbedUrl("")
    }
  }, [location.pathname, searchParams]);

  useEffect(() => {
    if (!!globalFilters) {
      const { [LOOKER_FILTER_KEYS.DATE]: date } = globalFilters;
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
    Mixpanel.trackEvent("Job Site Analytics Opened", {});
  }, []);

  const tabCustomStyle = (props) => css`
    border-bottom: none;
    background-color : ${props.active ? "#fff" : "#E2E8F0"};
    color : #3D4759;
    width: 132px;
    border-radius: 6px;
    height: 32px;
    margin-left: ${props.active ? "6px" : ""};

    &:hover {
      background-color : #EFF3F8;
      border-bottom: none;
    }
  `;

  return (
    <JobSiteContainer>
      <HeaderContainer>
      <TabContainer>
        <Tab
          options={
            TAB_OPTIONS
          }
          selected={selectedTab}
          onTabChange={setSelectedTab}
          linkKey='route'
          tabOptionStyle={tabCustomStyle}
        />
      </TabContainer>
        <Subheader
          entity={
            getSelectedEntityName(
              hierarchy,
              globalFilters,
              JOB_SITE_IDENTIFIERS
            ).name
          }
          entityType={
            getSelectedEntityName(
              hierarchy,
              globalFilters,
              JOB_SITE_IDENTIFIERS
            ).type
          }
          viewMode={viewMode}
        />
        <FiltersContainer>
          <Datepicker
            selected={selectedDate}
            disabled={isDbLoading}
            onChange={onDateChange}
          />
        </FiltersContainer>
      </HeaderContainer>
      <ContentContainer>
        {/* <div style={{ display: "flex", gap: "1rem", height: "400px" }}>
          <div style={{ width: "25%" }}>
            <StatWithLineChartWidget data={TRAFFIC_DATA} config={TRAFFIC_CONFIG} />
          </div>
          <div style={{ width: "25%" }}>
            <PieChartWithLegendsWidget
              data={VISITORS_COMING_FROM_DATA}
              config={VISITORS_COMING_FROM_CONFIG}
            />
          </div>
          <div style={{ width: "25%" }}>
            <OverviewWidget
              data={JOB_SEARCH_PERFORMANCE_DATA}
              config={JOB_SEARCH_PERFORMANCE_CONFIG}
              uiConfig={{ width: 1189 }}
            />
          </div>
          <div style={{ width: "25%" }}>
            <StatListWithIconWidget
              data={CONVERSION_DATA}
              config={CONVERSION_CONFIG}
              uiConfig={{ width: 1189 }}
            />
          </div>
        </div>
        <div style={{ display: "flex", gap: "1rem", height: "400px" }}>
          <div style={{ flex: 1 }}>
            <StatWithLineChartWidget data={CTR_DATA} config={CTR_CONFIG} />
          </div>
          <div style={{ flex: 1 }}>
            <SimpleTableWidget
              data={MOST_SEARCHED_DATA}
              config={MOST_SEARCHED_CONFIG}
            />
          </div>
        </div>
        <div style={{ display: "flex", gap: "1rem", height: "400px" }}>
          <div style={{ flex: 1 }}>
            <LineChartWithProgressStatsWidget
              data={CONVERSION_PERCENTAGE_DATA}
              config={CONVERSION_PERCENTAGE_CONFIG}
            />
          </div>
          <div style={{ flex: 1 }}>
            <FunnelWidget
              data={CONVERSION_FUNNEL_DATA}
              config={CONVERSION_FUNNEL_CONFIG}
            />
          </div>
        </div>
        <div style={{ display: "flex", gap: "1rem", height: "400px" }}>
          <div style={{ flex: 1 }}>
            <PieChartWithLegendsWidget
              data={AVG_TIME_SPENT_DATA}
              config={AVG_TIME_SPENT_CONFIG}
            />
          </div>
          <div style={{ flex: 1, width: "50%" }}>
            <ColumnChartWidget
              data={APPLICATION_FORM_ABANDONMENT_RATE_DATA}
              config={APPLICATION_FORM_ABANDONMENT_RATE_CONFIG}
            />
          </div>
        </div>
        <div style={{ display: "flex", gap: "1rem", height: "400px" }}>
          <div style={{ flex: 1 }}>
            <LineChartWithProgressStatsWidget
              data={SEO_SCORE_DATA}
              config={SEO_SCORE_CONFIG}
            />
          </div>
          <div style={{ flex: 1 }}>
            <ColumnChartWidget
              data={NEW_VISITORS_BY_KEYWORDS_DATA}
              config={NEW_VISITORS_BY_KEYWORDS_CONFIG}
            />
          </div>
          <div style={{ flex: 1 }}>
            <StatWithLineChartWidget
              data={PAGE_LOAD_TIME_DATA}
              config={PAGE_LOAD_TIME_CONFIG}
            />
          </div>
        </div> */}

        {!!embedUrl && (
          <EmbeddedDashboard
            embedURL={embedUrl}
            lookerFilter={globalFilters}
            localWidgetFilters={combinedFilters}
            onDbLoad={toggleDbLoading}
          />
        )}
        {isLoading && (
          <EmptyContainer>
            <Loader size="medium" />
          </EmptyContainer>
        )}
      </ContentContainer>
    </JobSiteContainer>
  );
};

export default JobSite;
