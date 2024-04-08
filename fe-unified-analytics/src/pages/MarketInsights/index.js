import React, { useState } from 'react';

import {
  MarketInsightsContainer,
  Title,
  FiltersContainer
} from "./styles"

import Dropdown from '../../components/common/Dropdown';
import TableWidget from '../../widgets/common/TableWidget';
import PieChartWithLegendsWidget from '../../widgets/common/PiechartWithLegendsWidget';
import StatWithLineChartWidget from '../../widgets/common/StatWithLineChartWidget';
import SupplyDemandWidget from '../../widgets/MarketInsights/SupplyDemandWidget';

import {
  HIRING_DIFFICULTY_BREAKDOWN_CONFIG,
  HIRING_DIFFICULTY_BREAKDOWN_DATA,
  TABLE_CONFIG,
  TABLE_DATA,
  PIE_CHART_DATA,
  PIECHART_CONFIG,
  POSTING_DURATION_CONFIG,
  POSTING_DURATION_DATA,
  SUPPLY_DEMAND_DATA,
  SUPPY_DEMAND_CONFIG,
  BREAKUP_WIDGET_CONFIG,
  HIRING_DIFFICULTY_WIDGET_CONFIG,
  ESTIMATED_SALARY_WIDGET_CONFIG
} from "./samples"
import BreakupChartWidget from '../../widgets/common/BreakupChartWidget';
import HiringDifficultyWidget from '../../widgets/MarketInsights/HiringDifficultyWidget';
import EstimatedSalaryWidget from '../../widgets/MarketInsights/EstimatedSalaryWidget';
import StatListWithIconWidget from '../../widgets/common/StatListWithIconWidget';

const PAGE_TITLE = "Market Insights"

const CATEGORIES = [
  {
    name: "Tracking"
  },
  {
    name: "Driving"
  }
]

const LOCATIONS = [
  {
    name: "San Francisco"
  },
  {
    name: "Mumbai"
  }
]

const dropdownFormatter = (key, value) => (
  <>
    <strong>{`${key}`} :&nbsp;</strong>
    <span>{value}</span>
  </>
)

const MarketInsights = () => {
  const [category, setCategory] = useState(null)
  const [location, setLocation] = useState(null)

  return (
    <MarketInsightsContainer>
      <Title>{PAGE_TITLE}</Title>
      <FiltersContainer>
        <Dropdown
          options={CATEGORIES}
          idKey="name"
          valueKey="name"
          selected={category}
          onChange={setCategory}
          displayFormatter={(value) => dropdownFormatter("Category", value)}
          customOptionsContainerStyle={{ width: "100%" }}
        />
        <Dropdown
          options={LOCATIONS}
          idKey="name"
          valueKey="name"
          selected={location}
          onChange={setLocation}
          displayFormatter={(value) => dropdownFormatter("Location", value)}
          customOptionsContainerStyle={{ width: "100%" }}
        />
      </FiltersContainer>
      <StatListWithIconWidget
        data={HIRING_DIFFICULTY_BREAKDOWN_DATA}
        config={HIRING_DIFFICULTY_BREAKDOWN_CONFIG}
      />
      <TableWidget
        data={TABLE_DATA}
        config={TABLE_CONFIG}
      />
      <PieChartWithLegendsWidget
        data={PIE_CHART_DATA}
        config={PIECHART_CONFIG}
      />
      <StatWithLineChartWidget
        data={POSTING_DURATION_DATA}
        config={POSTING_DURATION_CONFIG}
      />
      <SupplyDemandWidget
        data={SUPPLY_DEMAND_DATA}
        config={SUPPY_DEMAND_CONFIG}
      />
      <BreakupChartWidget
        config={BREAKUP_WIDGET_CONFIG}
      />
      <HiringDifficultyWidget
        config={HIRING_DIFFICULTY_WIDGET_CONFIG}
      />
      <EstimatedSalaryWidget
        config={ESTIMATED_SALARY_WIDGET_CONFIG}
      />
    </MarketInsightsContainer>
  );
}

export default MarketInsights;
