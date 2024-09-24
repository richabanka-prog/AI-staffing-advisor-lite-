import React, { useState, useEffect, useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import {
  parse,
  startOfWeek,
  startOfMonth,
  endOfMonth,
  endOfWeek,
} from "date-fns";
import { useShallow } from "zustand/react/shallow";

import { JobSiteContainer, ContentContainer, EmptyContainer } from "./styles";

import Subheader from "../../components/common/Subheader";
import EmbeddedDashboard from "../../components/EmbeddedDashboard";
import Loader from "../../components/common/Loader";

import { DATE_OPTIONS, JOB_SITE_IDENTIFIERS, LOOKER_FILTER_KEYS } from "../../constants/AppConstants";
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
// import { BREAKDOWN_SPEND_AND_IMPACT_CONFIG } from '../../configs/CareerSite/BreakdownSpendAndImpact';
import {
  BREAKDOWN_TOP_SOURCES_CONFIG,
  BREAKDOWN_TOP_SOURCES_DATA,
} from "../../configs/CareerSite/BreakdownTopSources";
import { useGlobalDataStore, useGlobalFiltersStore } from "../../stores/global";
import BreakdownByCampaignWidget from "../../widgets/CareerSite/BreakdownByCampaignWidget";
import {
  BREAKDOWN_BY_CAMPAIGN_CONFIG,
  BREAKDOWN_BY_CAMPAIGN_DATA,
} from "../../configs/CareerSite/BreakdownByCampaign";
import { getItemFromLocalStorage } from "../../helpers/commonHelper";
import { buildPayload, getFiltersForDashboard } from "./helpers";
import { useFetchCampaigns, useFetchSources } from "../../api/careerSite";
import LineChartWithProgressStatsWidget from "../../widgets/common/LineChartWithProgressStatsWidget";
import OverviewWidget from "../../widgets/common/OverviewWidget";
import {
  JOB_SEARCH_PERFORMANCE_CONFIG,
  JOB_SEARCH_PERFORMANCE_DATA,
} from "../../configs/JobSite/JobSearchPerformance";
import CTRWidget from "../../widgets/JobSite/CTR";
import { CTR_CONFIG, CTR_DATA } from "../../configs/JobSite/CTR";
import SimpleTableWidget from "../../widgets/common/SimpleTableWidget";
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
import ApplicationFromAbandonmentRateWidget from "../../widgets/JobSite/ApplicationFromAbandonmentRateWidget";
import ColumnChartWidget from "../../widgets/common/ColumnChartWidget"
import {
  NEW_VISITORS_BY_KEYWORDS_CONFIG,
  NEW_VISITORS_BY_KEYWORDS_DATA,
} from "../../configs/JobSite/NewVisitorsByKeywords";
import PageLoadTimeWidget from "../../widgets/JobSite/PageLoadTimeWidget";
import {
  PAGE_LOAD_TIME_CONFIG,
  PAGE_LOAD_TIME_DATA,
} from "../../configs/JobSite/PageLoadTime";
import { HeaderContainer } from "./styles";
import { FiltersContainer } from "./styles";
import Datepicker from "../../components/common/Datepicker";
import { getSelectedEntityName } from "../../utils/searchHelpers";
import { SEO_SCORE_CONFIG, SEO_SCORE_DATA } from "../../configs/JobSite/SEOScore";

const JobSite = ({ localWidgetFilters, viewMode, isDbLoading = false }) => {
  let [searchParams, setSearchParams] = useSearchParams();

  const { embedUrl, hierarchy } = useGlobalDataStore(
    useShallow((state) => ({
      embedUrl: state.embedUrl,
      hierarchy: state.hierarchy,
    }))
  );

  const { globalFilters } = useGlobalFiltersStore(
    useShallow((state) => ({
      globalFilters: state.globalFilters,
    }))
  );

  const [selectedDate, setSelectedDate] = useState(null);

  const { data: { data: campaigns = [] } = [], isLoading: isCampaignsLoading } =
    useFetchCampaigns(
      buildPayload(
        getFiltersForDashboard(localWidgetFilters),
        "career_site_events.utm_campaign"
      )
    );

  const { data: { data: sources = [] } = [], isLoading: isSourcesLoading } =
    useFetchSources(
      buildPayload(
        getFiltersForDashboard(localWidgetFilters),
        "career_site_events.utm_source"
      )
    );

  const combinedFilters = useMemo(() => {
    const combined = {
      ...getFiltersForDashboard(localWidgetFilters),
      ...(!!campaigns?.length && { campaigns: JSON.stringify(campaigns) }),
      ...(!!sources?.length && { sources: JSON.stringify(sources) }),
    };
    return combined;
  }, [localWidgetFilters, campaigns, sources]);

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
    Mixpanel.trackEvent("Career Site Analytics Opened", {});
  }, []);

  return (
    <JobSiteContainer>
      <HeaderContainer>
        <Subheader
          title="Job site"
          entity={getSelectedEntityName(
            hierarchy,
            globalFilters,
            JOB_SITE_IDENTIFIERS
          ).name}
          entityType={getSelectedEntityName(hierarchy, globalFilters, JOB_SITE_IDENTIFIERS).type}
          viewMode={viewMode}
          scheduleEnabled={false}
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
        <div style={{ display: "flex", gap: "1rem", height: "400px" }}>
          {/* <div style={{ width: "25%" }}>
            <LineChartWidget data={TRAFFIC_DATA} config={TRAFFIC_CONFIG} />
          </div> */}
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
          {/* <div style={{ flex: 1 }}>
            <CTRWidget data={CTR_DATA} config={CTR_CONFIG} />
          </div> */}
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
          <div style={{ flex: 1, width: "50%" }}>
            <ApplicationFromAbandonmentRateWidget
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
            <MultipleColumnChartWidget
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
          {/* <div style={{ flex: 1 }}>
            <PageLoadTimeWidget
              data={PAGE_LOAD_TIME_DATA}
              config={PAGE_LOAD_TIME_CONFIG}
            />
          </div> */}
        </div>

        {/* <div style={{ display: "flex", gap: "1rem", height: "38vh" }}>
          <TrafficAndReachWidget
            data={TRAFFIC_AND_REACH_DATA}
            config={TRAFFIC_AND_REACH_CONFIG}
            filters={{
              visitors: "unique^_visitors",
            }}
            uiConfig={{
              width: 462,
            }}
          />
        </div>
        <div style={{ display: "flex", gap: "1rem", height: "40vh" }}>
          <div style={{ flex: 1 }}>
            <PieChartWithLegendsWidget
              data={VISITORS_BY_DATA}
              config={VISITORS_BY_CONFIG}
              uiConfig={{
                width: 462,
              }}
            />
          </div>
          <div style={{ flex: 1 }}>
            <TimeDistributionWidget
              data={TIME_DISTRIBUTION_DATA}
              config={TIME_DISTRIBUTION_CONFIG}
              uiConfig={{
                width: 462,
              }}
            />
          </div>
          <div style={{ flex: 1 }}>
            <GeographicDistributionWidget
              data={GEOGRAPHIC_DISTRIBUTION_DATA}
              config={GEOGRAPHIC_DISTRIBUTION_CONFIG}
              uiConfig={{
                width: 462,
              }}
            />
          </div>
        </div>
        <div style={{ display: "flex", gap: "1rem", height: "38vh" }}>
          <div style={{ flex: 2 }}>
            <LineChartWithProgressStatsWidget
              data={ENGAGEMENT_SCORE_DATA}
              config={ENGAGEMENT_SCORE_CONFIG}
            />
          </div>
          <div style={{ flex: 5 }}>
            <ColumnChartWidget
              data={ENGAGEMENT_METRICS_DATA}
              config={ENGAGEMENT_METRICS_CONFIG}
              uiConfig={{
                width: 462,
              }}
            />
          </div>
        </div>
        <div style={{ display: "flex", gap: "1rem", height: "38vh" }}>
          <div style={{ flex: 2 }}>
            <LineChartWithProgressStatsWidget
              config={CONVERSION_PERCENTAGE_CONFIG}
              data={CONVERSION_PERCENTAGE_DATA}
            />
          </div>
          <div style={{ flex: 5, display: "flex" }}>
            <FunnelWidget
              data={CONVERSION_FUNNEL_DATA}
              config={CONVERSION_FUNNEL_CONFIG}
              filters={{
                options:
                  '[{"career_site_events.utm_source":"Others"},{"career_site_events.utm_source":"QR"}]',
                selection: "-NULL",
              }}
              // uiConfig={{
              //   "width": 462
              // }}
            />
          </div>
        </div>
        <div
          style={{
            display: "flex",
            gap: "1rem",
            height: "50vh",
            width: "90vw",
          }}
        >
          <BreakdownByCampaignWidget
            config={BREAKDOWN_BY_CAMPAIGN_CONFIG}
            data={BREAKDOWN_BY_CAMPAIGN_DATA}
            filters={{
              campaign: "",
              visitors: "unique^_visitors",
              campaigns:
                '[{"career_site_events.utm_campaign":"test-campaign"}]',
            }}
            // uiConfig={{
            //   "width": 462
            // }}
          />
        </div>
        <div style={{ paddingBottom: "3rem", height: "50vh" }}>
          <TableWidget
            data={PAGE_WISE_METRICS_DATA}
            config={PAGE_WISE_METRICS_CONFIG}
            filters={{
              sort: "High visitors",
            }}
            uiConfig={{
              width: 462,
            }}
          />
        </div> */}
        {/* {
          !!embedUrl && (
            <EmbeddedDashboard
              embedURL={embedUrl}
              lookerFilter={globalFilters}
              localWidgetFilters={combinedFilters}
            />
          )
        }
        {
          !embedUrl && (
            <EmptyContainer>
              <Loader size="medium" />
            </EmptyContainer>
          )
        } */}
      </ContentContainer>
    </JobSiteContainer>
  );
};

export default JobSite;
