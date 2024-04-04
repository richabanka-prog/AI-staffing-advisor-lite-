import React, { useState } from 'react';

import {
  MarketInsightsContainer,
  Title,
  FiltersContainer
} from "./styles"

import { Dropdown } from '../../components/common';
import StatsCard from '../../components/common/StatsCard';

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
      <div style={{ display: "flex", gap: "2rem" }}>
        <StatsCard icon="report" title="Relative Supply" value="Moderate" explanation="84 candidates per opening" />
        <StatsCard icon="cpc" title="Relative Supply" value="Moderate" explanation="84 candidates per opening" />
        <StatsCard icon="cpa" title="Relative Supply" value="Moderate" explanation="84 candidates per opening" />
        <StatsCard icon="spend" title="Relative Supply" value="Moderate" explanation="84 candidates per opening" />
      </div>
    </MarketInsightsContainer>
  );
}

export default MarketInsights;
