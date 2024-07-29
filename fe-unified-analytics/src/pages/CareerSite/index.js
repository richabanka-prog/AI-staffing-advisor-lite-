import React, { useState, useEffect, useMemo } from 'react';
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
  EmptyContainer,
  FiltersContainer,
  HeaderContainer
} from "./styles"

import Subheader from '../../components/common/Subheader';
import EmbeddedDashboard from '../../components/EmbeddedDashboard';
import Loader from '../../components/common/Loader';
import Datepicker from '../../components/common/Datepicker';


import { CAREER_SITE_IDENTIFIERS, DATE_OPTIONS, LOOKER_FILTER_KEYS } from '../../constants/AppConstants';
import { formatDate } from '../../utils/dateHelpers';
import Mixpanel from "../../services/MixPanel";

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
import { SPEND_AND_IMPACT_CONFIG, SPEND_AND_IMPACT_DATA } from '../../configs/CareerSite/SpendAndImpact';
import { BREAKDOWN_TOP_SOURCES_CONFIG, BREAKDOWN_TOP_SOURCES_DATA } from '../../configs/CareerSite/BreakdownTopSources';
import { useGlobalDataStore, useGlobalFiltersStore } from '../../stores/global';
import BreakdownByCampaignWidget from '../../widgets/CareerSite/BreakdownByCampaignWidget';
import { BREAKDOWN_BY_CAMPAIGN_CONFIG, BREAKDOWN_BY_CAMPAIGN_DATA } from '../../configs/CareerSite/BreakdownByCampaign';
import { getItemFromLocalStorage } from '../../helpers/commonHelper';
import { buildPayload, getFiltersForDashboard } from './helpers';
import { useFetchCampaigns, useFetchSources } from '../../api/careerSite';
import { TRAFFIC_BY_CONFIG, TRAFFIC_BY_DATA } from '../../configs/CareerSite/TrafficBy';
import { TOP_SOURCES_CONFIG, TOP_SOURCES_DATA } from '../../configs/CareerSite/TopSources';
import BreakupChartWidget from '../../widgets/common/BreakupChartWidget';
import OutreachToApplyDetailsWidget from '../../widgets/CRM/OutreachToApplyDetailsWidget';
import { getSelectedEntityName } from '../../utils/searchHelpers';

const CareerSite = ({
  localWidgetFilters,
  viewMode,
  isDbLoading = false
}) => {
  let [searchParams, setSearchParams] = useSearchParams();

  const { embedUrl, hierarchy } = useGlobalDataStore(useShallow((state) => ({
    embedUrl: state.embedUrl,
    hierarchy: state.hierarchy,
  })))

  const { globalFilters } = useGlobalFiltersStore(useShallow((state) => ({
    globalFilters: state.globalFilters,
  })))

  const [selectedDate, setSelectedDate] = useState(null);

  const {
    data: { data: campaigns = [] } = [],
    isLoading: isCampaignsLoading
  } = useFetchCampaigns(buildPayload(getFiltersForDashboard(localWidgetFilters), "career_site_events.utm_campaign"))

  const {
    data: { data: sources = [] } = [],
    isLoading: isSourcesLoading
  } = useFetchSources(buildPayload(getFiltersForDashboard(localWidgetFilters), "career_site_events.utm_source"))

  const combinedFilters = useMemo(() => {
    const combined = {
      ...getFiltersForDashboard(localWidgetFilters),
      ...(!!campaigns?.length && { campaigns: JSON.stringify(campaigns) }),
      ...(!!sources?.length && { sources: JSON.stringify(sources) }),
    }
    return combined
  }, [localWidgetFilters, campaigns, sources])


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

  return (
    <CareerSiteContainer>
      <HeaderContainer>
        <Subheader
          title="Career site"
          entity={getSelectedEntityName(hierarchy, globalFilters, CAREER_SITE_IDENTIFIERS)}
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
        {/* <div style={{ display: "flex", gap: "1rem", height: "38vh" }}>
          <div style={{ flex: 1 }}>
            <HorizontalBreakupWidget
              data={OVERALL_SCORE_DATA}
              config={OVERALL_SCORE_CONFIG}
            />
          </div>
          <div style={{ flex: 1 }}>
            <StatListWithIconWidget
              data={TRAFFIC_DATA}
              config={TRAFFIC_CONFIG}
            />
          </div>
          <div style={{ flex: 1 }}>
            <PieChartWithLegendsWidget
              data={VISITORS_COMING_FROM_DATA}
              config={VISITORS_COMING_FROM_CONFIG}
              uiConfig={{ width: 1189 }}
            />
          </div>
          <div style={{ flex: 1 }}>
            <StatListWithIconWidget
              data={CONVERSION_DATA}
              config={CONVERSION_CONFIG}
            />
          </div>
        </div>
        <div style={{ display: "flex", gap: "1rem", height: "38vh" }}>
          <TrafficAndReachWidget
            data={TRAFFIC_AND_REACH_DATA}
            config={TRAFFIC_AND_REACH_CONFIG}
            filters={{
              "visitors": "unique^_visitors"
            }}
          // uiConfig={{
          //   "width": 462
          // }}
          />
        </div>
        <div style={{ display: "flex", gap: "1rem", height: "40vh" }}>
          <div style={{ flex: 1 }}>
            <PieChartWithLegendsWidget
              data={VISITORS_BY_DATA}
              config={VISITORS_BY_CONFIG}
              uiConfig={{
                "width": 462
              }}
            />
          </div>
          <div style={{ flex: 1 }}>
            <TimeDistributionWidget
              data={TIME_DISTRIBUTION_DATA}
              config={TIME_DISTRIBUTION_CONFIG}
              uiConfig={{
                "width": 462
              }}
            />
          </div>
          <div style={{ flex: 1 }}>
            <GeographicDistributionWidget
              data={GEOGRAPHIC_DISTRIBUTION_DATA}
              config={GEOGRAPHIC_DISTRIBUTION_CONFIG}
              uiConfig={{
                "width": 462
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
            />
          </div>
        </div>
        <div style={{ display: "flex", gap: "1rem", height: "38vh" }}>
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
              filters={{
                "options": "[{\"career_site_events.utm_source\":\"Others\"},{\"career_site_events.utm_source\":\"QR\"}]",
                "selection": "-NULL"
              }}
            // uiConfig={{
            //   "width": 462
            // }}
            />
          </div>
        </div>
        <div style={{ display: "flex", gap: "1rem", height: "50vh", width: "90vw" }}>
          <div style={{ flex: 2, }}>
            <StatWithColumnChartWidget
              config={TRAFFIC_BY_CONFIG}
              data={TRAFFIC_BY_DATA}
              filters={{
                "visitors": "unique^_visitors",
                "campaign": "",
                "campaigns": "[{\"career_site_events.utm_campaign\":null}]"
              }}
              onTriggerLocalFilter={() => { }}
            />
          </div>
          <div style={{ flex: 2, }}>
            <SpendAndImpactWidget
              config={SPEND_AND_IMPACT_CONFIG}
              data={SPEND_AND_IMPACT_DATA}
              filters={{
                "campaign": "",
                "campaigns": "[{\"career_site_events.utm_campaign\":null}]"
              }}
            />
          </div>
          <div style={{ flex: 2, }}>
            <PieChartWithLegendsWidget
              config={TOP_SOURCES_CONFIG}
              data={TOP_SOURCES_DATA}
              filters={{
                "campaign": "",
                "campaigns": "[{\"career_site_events.utm_campaign\":null}]"
              }}
              onTriggerLocalFilter={() => { }}
            />
          </div>
        </div>
        <div style={{ paddingBottom: "3rem", height: "50vh" }}>
          <TableWidget
            data={PAGE_WISE_METRICS_DATA}
            config={PAGE_WISE_METRICS_CONFIG}
            filters={{
              "sort": "High visitors"
            }}
          />
        </div> */}
        {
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
        }
      </ContentContainer>
    </CareerSiteContainer >
  );
}

export default CareerSite;
