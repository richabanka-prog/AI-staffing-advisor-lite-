import React, { useEffect, useMemo, useState } from "react";
import Highcharts from "highcharts";
import HighchartsReact from "highcharts-react-official";
import styled from "styled-components";
import { differenceInDays, sub, format } from "date-fns";

import Title from "../../components/common/Title";
import Dropdown from "../../components/common/Dropdown";

import { constructChart } from "./trendsAnalysis.helper";
import {
  EmptyContainer,
  HeaderLeft,
  HeaderContainer,
  Legend,
  TextContainer,
} from "./styles";
import { Text } from "../../components/common/Title/styles";
import { DATE_OPTIONS } from "../../constants/AppConstants";
import EmptyText from "../../components/common/EmptyText";

//For looker customisation
const TrendsAnalysisContainer = styled.div`
  padding: 0 1rem;
  background-color: white;
  /* flex: 1; */
  grid-area: seven;
  max-height: 500px;
  /* border: 1px solid rgb(226, 232, 240); */
  border-radius: 0.5rem;
`;

const getTrendsAnalysisLegend = (option) => {
  return (
    <Legend>
      <div>{option}</div>
    </Legend>
  );
};

const getPeriodCompareLegend = (option, dateFilter) => {
  let periodString = "";
  let dateFilterStr = "";
  if (!!dateFilter) {
    if (dateFilter === "this month to day") {
      const option = DATE_OPTIONS.find((item) => item.key === "this month");
      dateFilterStr = option.getDateFilterString();
    } else {
      dateFilterStr = dateFilter;
    }
    const [d1, d2] = dateFilterStr.split(" to ");
    const date1 = new Date(d1.split(" ")[0]);
    const date2 = new Date(d2.split(" ")[0]);
    const diff = differenceInDays(date2, date1) + 1;
    const start = sub(date1, { days: diff });
    const end = sub(date2, { days: diff });
    periodString = `${format(start, "dd MMM")} - ${format(
      end,
      "dd MMM"
    )}, ${end.getFullYear()}`;
  }

  return (
    <Legend>
      <div>
        <span className="l1" />
        &nbsp;
        <span>Compare:&nbsp;</span> {option} &nbsp;{periodString}
      </div>
    </Legend>
  );
};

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

const CUSTOM_OPTION_STYLE = {
  width: "auto",
};

const getDateRangeString = (label, dateFilterString) => {
  const [d1, d2] = dateFilterString.split(" to ");

  const date1 = new Date(d1);
  const date2 = new Date(d2);
  const year1 = date1.getFullYear(); // 2023
  const month1 = date1.toLocaleString("default", { month: "short" }); // "Apr"
  const day1 = date1.getDate().toString().padStart(2, "0");
  const year2 = date2.getFullYear(); // 2023
  const month2 = date2.toLocaleString("default", { month: "short" }); // "Apr"
  const day2 = date2.getDate().toString().padStart(2, "0");
  return `${label} ${day1} ${month1} ${year1} - ${day2} ${month2} ${year2}`;
};

const TrendAnalysis = ({
  data: trendAnalysisData,
  options,
  appliedDateFilter,
  onFilterChange,
}) => {
  const [trendAnalysisOption, setTrendAnalysisOption] = useState(null);
  const [periodcompareOption, setPeriodCompareOption] = useState(
    PERIOD_COMPARE_OPTIONS[0]
  );

  const onOptionChange = (option) => {
    setTrendAnalysisOption(option);
    if (onFilterChange) {
      onFilterChange(option);
    }
  };

  const chartOptions = useMemo(() => {
    if (trendAnalysisData?.length && trendAnalysisOption?.key) {
      const key = trendAnalysisOption.key;
      const displayKeyValue = trendAnalysisOption.display;
      const options = constructChart(trendAnalysisData, key, displayKeyValue);
      return options;
    }

    return null;
  }, [trendAnalysisData, trendAnalysisOption]);

  const dateString = useMemo(() => {
    if (!!appliedDateFilter) {
      if (appliedDateFilter === "this month to day") {
        const option = DATE_OPTIONS.find((item) => item.key === "this month");
        let label = option ? option.display : "Custom";
        const dateFilterString = option.getDateFilterString();
        const dateRangeString = getDateRangeString(label, dateFilterString);
        return dateRangeString;
      }
      const option = DATE_OPTIONS.find(
        (item) => item.getDateFilterString() === appliedDateFilter
      );
      let label = option ? option.display : "Custom";
      const dateRangeString = getDateRangeString(label, appliedDateFilter);
      return dateRangeString;
    }
    return "";
  }, [appliedDateFilter]);

  useEffect(() => {
    if (options?.length) {
      setTrendAnalysisOption(options[0]);
    }
  }, [options]);

  return (
    <TrendsAnalysisContainer>
      <TextContainer>
        <HeaderContainer>
          <HeaderLeft>
            <Title text="Period over period comparison on" />
            <Dropdown
              options={options}
              idKey="key"
              valueKey="display"
              selected={trendAnalysisOption}
              onChange={onOptionChange}
              displayFormatter={getTrendsAnalysisLegend}
              customOptionStyle={CUSTOM_OPTION_STYLE}
            />
          </HeaderLeft>
          <HeaderLeft>
            <Text>
              <Legend>
                <span className="l2" />
                {dateString}
                {getPeriodCompareLegend(
                  "Preceding period",
                  appliedDateFilter,
                  trendAnalysisData?.length / 2
                )}
              </Legend>
            </Text>
          </HeaderLeft>
        </HeaderContainer>
        {!chartOptions && (
          <EmptyContainer>
            <EmptyText />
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
