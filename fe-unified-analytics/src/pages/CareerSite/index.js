import React, { useState } from 'react';

import {
  CareerSiteContainer,
  Title,
} from "./styles"

import {
  ENGAGEMENT_METRICS_CONFIG,
  ENGAGEMENT_METRICS_DATA,
  HIRING_DIFFICULTY_BREAKDOWN_CONFIG,
  HIRING_DIFFICULTY_BREAKDOWN_DATA,
  HIRING_DIFFICULTY_WIDGET_CONFIG,
  PIECHART_CONFIG,
  PIE_CHART_DATA,
  POSTING_DURATION_DATA,
  TABLE_CONFIG,
  TABLE_DATA,
  TRAFFIC_AND_REACH_CONFIG,
  VISITORS_BY_CONFIG,
  VISITORS_BY_DATA,
  VISITORS_COMING_FROM_CONFIG,
  VISITORS_COMING_FROM_DATA
} from "./samples"
import HiringDifficultyWidget from '../../widgets/MarketInsights/HiringDifficultyWidget';
import StatListWithIconWidget from '../../widgets/common/StatListWithIconWidget';
import PieChartWithLabelWidget from '../../widgets/common/PieChartWithLabelWidget';
import TrafficAndReachWidget from '../../widgets/CareerSite/TrafficAndReachWidget';
import PieChartWithLegendsWidget from '../../widgets/common/PiechartWithLegendsWidget';
import ColumnChartWidget from '../../widgets/common/ColumnChartWidget';
import LineChartWithProgressStatsWidget from '../../widgets/common/LineChartWithProgressStatsWidget';
import TableWidget from '../../widgets/common/TableWidget';

const PAGE_TITLE = "Career site"

const CareerSite = () => {
  return (
    <CareerSiteContainer>
      <Title>{PAGE_TITLE}</Title>
      <HiringDifficultyWidget
        config={HIRING_DIFFICULTY_WIDGET_CONFIG}
      />
      <StatListWithIconWidget
        data={HIRING_DIFFICULTY_BREAKDOWN_DATA}
        config={HIRING_DIFFICULTY_BREAKDOWN_CONFIG}
        orientation="vertical"
      />
      <PieChartWithLabelWidget
        data={VISITORS_COMING_FROM_DATA}
        config={VISITORS_COMING_FROM_CONFIG}
      />
      <TrafficAndReachWidget
        data={POSTING_DURATION_DATA}
        config={TRAFFIC_AND_REACH_CONFIG}
      />
      <PieChartWithLegendsWidget
        data={VISITORS_BY_DATA}
        config={VISITORS_BY_CONFIG}
      />
      <ColumnChartWidget
        data={ENGAGEMENT_METRICS_DATA}
        config={ENGAGEMENT_METRICS_CONFIG}
      />
      <LineChartWithProgressStatsWidget
        config={{
          showTitle: true,
          title: "Engagement metrics",
          plotTargetKey: "publisher_analysis.value",
          plotValueKey: "value"
        }}
        data={POSTING_DURATION_DATA}
      />
      <TableWidget
        data={TABLE_DATA}
        config={TABLE_CONFIG}
      />
    </CareerSiteContainer>
  );
}

export default CareerSite;
