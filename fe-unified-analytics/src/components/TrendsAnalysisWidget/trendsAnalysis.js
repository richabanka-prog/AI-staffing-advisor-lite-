import React, { useMemo, useState } from "react";
import Highcharts from "highcharts";
import HighchartsReact from "highcharts-react-official";
import styled from "styled-components";

import Title from "../common/Title";
import Dropdown from "../common/Dropdown";

import { constructChart } from "./trendsAnalysis.helper";
import {
  EmptyContainer,
  HeaderLeft,
  HeaderContainer,
  Legend,
  TextContainer,
} from "./styles";
import { Text } from "../common/Title/styles";

//For looker customisation
const TrendsAnalysisContainer = styled.div`
  padding: 0 1rem;
  background-color: white;
  /* flex: 1; */
  grid-area: seven;
  max-height: 500px;
  border: 1px solid rgb(226, 232, 240);
  border-radius: 0.5rem;
`;

const getTrendsAnalysisLegend = (option) => {
  return (
    <Legend>
      <div>{option}</div>
    </Legend>
  );
};

const getPeriodCompareLegend = (option) => {
  return (
    <Legend>
      <div>
        <span className="l1" />
        &nbsp;&nbsp;
        <span>Compare:&nbsp;</span> {option}
      </div>
    </Legend>
  );
};

const TRENDS_ANALYSIS_OPTIONS = [
  { id: 1, value: "Spend" },
  { id: 2, value: "Click" },
  { id: 3, value: "Applies" },
  { id: 4, value: "Hires" },
];

const PERIOD_COMPARE_OPTIONS = [
  {
    id: 1,
    value: `Preceding period 
  (match day of week)`,
  },
  {
    id: 2,
    value: `Same period last year
  (match day of week)`,
  },
  { id: 3, value: "Preceding period" },
  { id: 4, value: "Same period last year" },
];

const TrendAnalysis = ({ data: trendAnalysisData }) => {
  const [trendAnalysisOption, setTrendAnalysisOption] = useState(
    TRENDS_ANALYSIS_OPTIONS[0]
  );
  const [periodcompareOption, setPeriodCompareOption] = useState(
    PERIOD_COMPARE_OPTIONS[0]
  );

  const chartOptions = useMemo(() => {
    if (!!trendAnalysisData?.length) {
      const options = constructChart(trendAnalysisData);

      return options;
    }

    return null;
  }, [trendAnalysisData]);

  return (
    <TrendsAnalysisContainer>
      <TextContainer>
        <HeaderContainer>
          <HeaderLeft>
            <Title text="Trends Analysis" />
            <Dropdown
              options={TRENDS_ANALYSIS_OPTIONS}
              selected={trendAnalysisOption}
              onChange={(option) => setTrendAnalysisOption(option)}
              displayFormatter={getTrendsAnalysisLegend}
            />
          </HeaderLeft>
          <HeaderLeft>
            <Text>
              <Legend>
                <span className="l2" /> This month : 01 Feb - 28 Feb,2023
              </Legend>
            </Text>
            <Dropdown
              options={PERIOD_COMPARE_OPTIONS}
              selected={periodcompareOption}
              onChange={(option) => setPeriodCompareOption(option)}
              displayFormatter={getPeriodCompareLegend}
            />
          </HeaderLeft>
        </HeaderContainer>
        {!chartOptions && (
          <EmptyContainer>
            <Text>No data found</Text>
          </EmptyContainer>
        )}
      </TextContainer>
      {!!chartOptions && (
        <HighchartsReact highcharts={Highcharts} options={chartOptions} />
      )}
    </TrendsAnalysisContainer>
  );
};

export default TrendAnalysis;
