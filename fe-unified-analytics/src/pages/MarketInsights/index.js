import React, { useState } from "react";

import { MarketInsightsContainer, Title, FiltersContainer } from "./styles";

import Dropdown from "../../components/common/Dropdown";
import TableWidget from "../../widgets/common/SimpleTableWidget";
import PieChartWithLegendsWidget from "../../widgets/common/PiechartWithLegendsWidget";
import StatWithLineChartWidget from "../../widgets/common/StatWithLineChartWidget";
import SupplyDemandWidget from "../../widgets/MarketInsights/SupplyDemandWidget";
import BreakupChartWidget from "../../widgets/common/BreakupChartWidget";
import HiringDifficultyWidget from "../../widgets/MarketInsights/HiringDifficultyWidget";
import EstimatedSalaryWidget from "../../widgets/MarketInsights/EstimatedSalaryWidget";
import StatListWithIconWidget from "../../widgets/common/StatListWithIconWidget";

import {
  HIRING_DIFFICULTY_CONFIG,
  HIRING_DIFFICULTY_DATA,
} from "../../constants/configs/MarketInsights/HiringDifficulty";
import {
  SUPPLY_DEMAND_DATA,
  SUPPY_DEMAND_CONFIG,
} from "../../constants/configs/MarketInsights/SupplyDemand";
import {
  ESTIMATED_SALARY_CONFIG,
  ESTIMATED_SALARY_DATA,
} from "../../constants/configs/MarketInsights/EstimatedSalary";
import {
  HIRING_DIFFICULTY_BREAKDOWN_CONFIG,
  HIRING_DIFFICULTY_BREAKDOWN_DATA,
} from "../../constants/configs/MarketInsights/HiringDifficultyBreakdown";
import {
  POSTING_DURATION_BREAKDOWN_CONFIG,
  POSTING_DURATION_BREAKDOWN_DATA,
} from "../../constants/configs/MarketInsights/PostingDurationBreakdown";
import {
  ESTIMATED_SALARY_DETAILS_CONFIG,
  ESTIMATED_SALARY_DETAILS_DATA,
} from "../../constants/configs/MarketInsights/EstimatedSalaryDetails";
import {
  GENDER_DIVERSITY_CONFIG,
  GENDER_DIVERSITY_DATA,
} from "../../constants/configs/MarketInsights/GenderDiversity";
import {
  ETHNIC_DIVERSITY_CONFIG,
  ETHNIC_DIVERSITY_DATA,
} from "../../constants/configs/MarketInsights/EthnicDiversity";
import {
  TOP_EMPLOYERS_CONFIG,
  TOP_EMPLOYERS_DATA,
} from "../../constants/configs/MarketInsights/TopEmployers";
import {
  TOP_TITLES_CONFIG,
  TOP_TITLES_DATA,
} from "../../constants/configs/MarketInsights/TopTitles";
import {
  TOP_SKILLS_CONFIG,
  TOP_SKILLS_DATA,
} from "../../constants/configs/MarketInsights/TopSkills";
import HiringDifficultyBreakdownWidget from "../../widgets/MarketInsights/HiringDifficultyBreakdownWidget";
import {
  useFetchCategoriesAndLocationsData,
} from "../../api/marketingInsights";
import { buildMetricPayload } from "./apiHelpers";
import { CATEGORY_ID, CATEGORY_LABEL, LOCATION_ID, LOCATION_LABEL } from "./constants";

const PAGE_TITLE = "Market Insights";

const CATEGORIES = [
  {
    name: "Tracking",
  },
  {
    name: "Driving",
  },
];

const LOCATIONS = [
  {
    name: "San Francisco",
  },
  {
    name: "Mumbai",
  },
];

const dropdownFormatter = (key, value) => (
  <>
    <strong>{`${key}`} :&nbsp;</strong>
    <span>{value}</span>
  </>
);

const MarketInsights = ({
  username,
  hierarchyData,
  viewMode,
  views,
  dashboards,
  lookerFilter,
}) => {
  const [category, setCategory] = useState(null);
  const [location, setLocation] = useState(null);

  const [{
    data: { data: categoriesList = [] } = {},
    isLoading: isCategoriesListLoading,
  },{
    data: { data: locationsList = [] } = {},
    isLoading: isLocationsListLoading,
  } ] = useFetchCategoriesAndLocationsData(lookerFilter);

  return (
    <MarketInsightsContainer>
      <Title>{PAGE_TITLE}</Title>
      <FiltersContainer>
        <Dropdown
          options={categoriesList}
          idKey={CATEGORY_ID}
          valueKey={CATEGORY_LABEL}
          selected={category}
          onChange={setCategory}
          displayFormatter={(value) => dropdownFormatter("Category", value)}
          customOptionsContainerStyle={{ width: "100%" }}
        />
        <Dropdown
          options={locationsList}
          idKey={LOCATION_ID}
          valueKey={LOCATION_LABEL}
          selected={location}
          onChange={setLocation}
          displayFormatter={(value) => dropdownFormatter("Location", value)}
          customOptionsContainerStyle={{ width: "100%" }}
        />
      </FiltersContainer>
      <div style={{ display: "flex", gap: "1rem" }}>
        <div style={{ flex: 1, display: "flex" }}>
          <HiringDifficultyWidget
            data={HIRING_DIFFICULTY_DATA}
            config={HIRING_DIFFICULTY_CONFIG}
          />
        </div>
        <div style={{ flex: 3.5, display: "flex" }}>
          <SupplyDemandWidget
            data={SUPPLY_DEMAND_DATA}
            config={SUPPY_DEMAND_CONFIG}
          />
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
          <StatWithLineChartWidget
            data={ESTIMATED_SALARY_DATA}
            config={ESTIMATED_SALARY_CONFIG}
          />
        </div>
      </div>
      <div style={{ display: "flex", gap: "1rem" }}>
        <HiringDifficultyBreakdownWidget
          data={HIRING_DIFFICULTY_BREAKDOWN_DATA}
          config={HIRING_DIFFICULTY_BREAKDOWN_CONFIG}
        />
      </div>
      <div style={{ display: "flex", gap: "1rem" }}>
        <PieChartWithLegendsWidget
          data={POSTING_DURATION_BREAKDOWN_DATA}
          config={POSTING_DURATION_BREAKDOWN_CONFIG}
        />
        <EstimatedSalaryWidget
          data={ESTIMATED_SALARY_DETAILS_DATA}
          config={ESTIMATED_SALARY_DETAILS_CONFIG}
        />
      </div>
      <div style={{ display: "flex", gap: "1rem" }}>
        <BreakupChartWidget
          data={GENDER_DIVERSITY_DATA}
          config={GENDER_DIVERSITY_CONFIG}
        />
        <BreakupChartWidget
          data={ETHNIC_DIVERSITY_DATA}
          config={ETHNIC_DIVERSITY_CONFIG}
        />
      </div>
      <div style={{ display: "flex", gap: "1rem" }}>
        <TableWidget data={TOP_EMPLOYERS_DATA} config={TOP_EMPLOYERS_CONFIG} />
        <TableWidget data={TOP_TITLES_DATA} config={TOP_TITLES_CONFIG} />
        <TableWidget data={TOP_SKILLS_DATA} config={TOP_SKILLS_CONFIG} />
      </div>
    </MarketInsightsContainer>
  );
};

export default MarketInsights;
