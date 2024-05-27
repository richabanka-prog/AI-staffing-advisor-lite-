import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  parse,
  startOfWeek,
  startOfMonth,
  endOfMonth,
  endOfWeek,
} from "date-fns";
import { useShallow } from 'zustand/react/shallow';

import {
  CareerSiteContainer,
  ContentContainer,
  EmptyContainer
} from "./styles"

import Subheader from '../../components/Subheader';
import EmbeddedDashboard from '../../components/EmbeddedDashboard';
import Loader from '../../components/common/Loader';

import { DATE_OPTIONS, LOOKER_FILTER_KEYS } from '../../constants/AppConstants';
import { formatDate } from '../../utils/dateHelpers';

import HorizontalBreakupWidget from '../../widgets/common/HorizontalBreakupWidget';
import StatListWithIconWidget from '../../widgets/common/StatListWithIconWidget';
import TrafficAndReachWidget from '../../widgets/CareerSite/TrafficAndReachWidget';
import PieChartWithLegendsWidget from '../../widgets/common/PiechartWithLegendsWidget';
import ColumnChartWidget from '../../widgets/common/ColumnChartWidget';
import LineChartWithProgressStatsWidget from '../../widgets/common/LineChartWithProgressStatsWidget';
import TableWidget from '../../widgets/common/SimpleTableWidget';
import StatWithColumnChartWidget from '../../widgets/common/StatWithColumnChartWidget';
import SpendAndImpactWidget from '../../widgets/CareerSite/SpendAndImpactWidget';
import FunnelWidget from '../../widgets/common/FunnelWidget';
import TimeDistributionWidget from '../../widgets/common/TimeDistributionWidget';
import GeographicDistributionWidget from '../../widgets/common/GeographicDistributionWidget';
import { OVERALL_SCORE_CONFIG, OVERALL_SCORE_DATA } from "../../configs/CareerSite/OverallScore";
import { TRAFFIC_CONFIG, TRAFFIC_DATA } from '../../configs/CareerSite/Traffic';
import { PAGE_WISE_METRICS_CONFIG, PAGE_WISE_METRICS_DATA } from '../../configs/CareerSite/PageWiseMetrics';
import { VISITORS_BY_CONFIG, VISITORS_BY_DATA } from '../../configs/CareerSite/VisitorsBy';
import { VISITORS_COMING_FROM_CONFIG, VISITORS_COMING_FROM_DATA } from '../../configs/CareerSite/VisitorsComingFrom';
import { CONVERSION_CONFIG, CONVERSION_DATA } from '../../configs/CareerSite/Conversion';
import { TRAFFIC_AND_REACH_CONFIG, TRAFFIC_AND_REACH_DATA } from '../../configs/CareerSite/TrafficAndReach';
import { TIME_DISTRIBUTION_CONFIG, TIME_DISTRIBUTION_DATA } from '../../configs/CareerSite/TimeDistribution';
import { GEOGRAPHIC_DISTRIBUTION_CONFIG, GEOGRAPHIC_DISTRIBUTION_DATA } from '../../configs/CareerSite/Demographic';
import { ENGAGEMENT_SCORE_CONFIG, ENGAGEMENT_SCORE_DATA } from '../../configs/CareerSite/EngagementScore';
import { ENGAGEMENT_METRICS_CONFIG, ENGAGEMENT_METRICS_DATA } from '../../configs/CareerSite/EngagementMetrics';
import { CONVERSION_PERCENTAGE_CONFIG, CONVERSION_PERCENTAGE_DATA } from '../../configs/CareerSite/ConversionPercentage';
import { CONVERSION_FUNNEL_CONFIG, CONVERSION_FUNNEL_DATA } from '../../configs/CareerSite/ConversionFunnel';
import { BREAKDOWN_TRAFFIC_DATA } from '../../configs/CareerSite/BreakdownTraffic';
import { BREAKDOWN_SPEND_AND_IMPACT_CONFIG } from '../../configs/CareerSite/BreakdownSpendAndImpact';
import { BREAKDOWN_TOP_SOURCES_CONFIG, BREAKDOWN_TOP_SOURCES_DATA } from '../../configs/CareerSite/BreakdownTopSources';
import { useGlobalDataStore, useGlobalFiltersStore } from '../../stores/global';
import BreakdownByCampaignWidget from '../../widgets/CareerSite/BreakdownByCampaignWidget';
import { BREAKDOWN_BY_CAMPAIGN_CONFIG, BREAKDOWN_BY_CAMPAIGN_DATA } from '../../configs/CareerSite/BreakdownByCampaign';


const CareerSite = ({
  localWidgetFilters,
  viewMode,
  isDbLoading = false
}) => {
  let [searchParams, setSearchParams] = useSearchParams();

  const { embedUrl } = useGlobalDataStore(useShallow((state) => ({
    embedUrl: state.embedUrl,
  })))

  const { globalFilters } = useGlobalFiltersStore(useShallow((state) => ({
    globalFilters: state.globalFilters,
  })))

  const [selectedDate, setSelectedDate] = useState(null);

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

  return (
    <CareerSiteContainer>
      <Subheader
        selectedDate={selectedDate}
        viewMode={viewMode}
        onDateChange={onDateChange}
        datePickerDisabled={isDbLoading}
      />
      <ContentContainer>
        <div style={{ display: "flex", gap: "1rem" }}>
          <HorizontalBreakupWidget
            data={OVERALL_SCORE_DATA}
            config={OVERALL_SCORE_CONFIG}
          />
          <StatListWithIconWidget
            data={TRAFFIC_DATA}
            config={TRAFFIC_CONFIG}
          />
          <PieChartWithLegendsWidget
            data={VISITORS_COMING_FROM_DATA}
            config={VISITORS_COMING_FROM_CONFIG}
          />
          <StatListWithIconWidget
            data={CONVERSION_DATA}
            config={CONVERSION_CONFIG}
          />
        </div>
        <div style={{ display: "flex", gap: "1rem" }}>
          <TrafficAndReachWidget
            data={TRAFFIC_AND_REACH_DATA}
            config={TRAFFIC_AND_REACH_CONFIG}
          />
        </div>
        <div style={{ display: "flex", gap: "1rem" }}>
          <PieChartWithLegendsWidget
            data={VISITORS_BY_DATA}
            config={VISITORS_BY_CONFIG}
          />
          <TimeDistributionWidget
            data={TIME_DISTRIBUTION_DATA}
            config={TIME_DISTRIBUTION_CONFIG}
          />
          <GeographicDistributionWidget
            data={GEOGRAPHIC_DISTRIBUTION_DATA}
            config={GEOGRAPHIC_DISTRIBUTION_CONFIG}
          />
        </div>
        <div style={{ display: "flex", gap: "1rem" }}>
          <div style={{ flex: 2, display: "flex" }}>
            <LineChartWithProgressStatsWidget
              data={ENGAGEMENT_SCORE_DATA}
              config={ENGAGEMENT_SCORE_CONFIG}
            />
          </div>
          <div style={{ flex: 5, display: "flex" }}>
            <ColumnChartWidget
              data={ENGAGEMENT_METRICS_DATA}
              config={ENGAGEMENT_METRICS_CONFIG}
            />
          </div>
        </div>
        <div style={{ display: "flex", gap: "1rem" }}>
          <div style={{ flex: 2, }}>
            <LineChartWithProgressStatsWidget
              config={CONVERSION_PERCENTAGE_CONFIG}
              data={CONVERSION_PERCENTAGE_DATA}
            />
          </div>
          <div style={{ flex: 5, display: "flex" }}>
            <FunnelWidget
              data={CONVERSION_FUNNEL_DATA}
              config={CONVERSION_FUNNEL_CONFIG}
            />
          </div>
        </div>
        <div style={{ display: "flex", gap: "1rem" }}>
          {/* <div style={{ flex: 1, }}>
            
            <StatWithColumnChartWidget
              config={BREAKDOWN_TRAFFIC_CONFIG}
              data={BREAKDOWN_TRAFFIC_DATA}
            />
          </div>
          <div style={{ flex: 1, display: "flex" }}>
            <SpendAndImpactWidget
              config={BREAKDOWN_SPEND_AND_IMPACT_CONFIG}
            />
          </div> */}
          {/* <div style={{ flex: 1, display: "flex" }}>
          <PieChartWithLegendsWidget
            data={BREAKDOWN_TOP_SOURCES_DATA}
            config={BREAKDOWN_TOP_SOURCES_CONFIG}
          />
        </div> */}
          <BreakdownByCampaignWidget
            config={BREAKDOWN_BY_CAMPAIGN_CONFIG}
            data={BREAKDOWN_BY_CAMPAIGN_DATA}
            filters={{
              lookerAccessToken: "Bearer FwBwxMfFwqddVfbPwVCk3jP7p7rQW2qjW5KZc4wF"
            }}
          />
        </div>
        <TableWidget
          data={PAGE_WISE_METRICS_DATA}
          config={PAGE_WISE_METRICS_CONFIG}
        />
        {
          !!embedUrl && (
            <EmbeddedDashboard
              embedURL={embedUrl}
              lookerFilter={globalFilters}
              localWidgetFilters={localWidgetFilters}
            />
          )
        }
        {
          !embedUrl && (
            <EmptyContainer>
              <Loader size="medium" />
            </EmptyContainer>
          )
        }
      </ContentContainer>
    </CareerSiteContainer>
  );
}

export default CareerSite;
