import React, { useEffect, useMemo, useState } from "react";
import Highcharts from "highcharts";
import HighchartsReact from "highcharts-react-official";
import { differenceInDays, sub, format } from "date-fns";
import Smartlook from 'smartlook-client'

import Title from "../../components/common/Title";
import Dropdown from "../../components/common/Dropdown";

import { constructChart } from "./trendsAnalysis.helper";
import {
  TrendsAnalysisContainer,
  EmptyContainer,
  HeaderLeft,
  HeaderRight,
  HeaderContainer,
  Legend,
  TextContainer,
  LegendContainer,
} from "./styles";
import { Text } from "../../components/common/Title/styles";
import { DATE_OPTIONS } from "../../constants/AppConstants";
import EmptyText from "../../components/common/EmptyText";

Smartlook.init('325d1b57ffc83b274b1cba339d4060d2190b41a2')

const getTrendsAnalysisLegend = (option) => {
  return (
    <Legend>
      <div>{option}</div>
    </Legend>
  );
};

const CUSTOM_OPTION_STYLE = {
  width: "auto",
};

const getDateRangeString = (label, dateFilterString) => {
  const [d1, d2] = dateFilterString.split(" to ");

  const date1 = new Date(d1);
  const date2 = new Date(d2);
  const year1 = date1.getUTCFullYear(); // 2023
  const month1 = date1.toLocaleString("default", {
    month: "short",
    timeZone: "UTC",
  }); // "Apr"
  const day1 = date1.getDate().toString().padStart(2, "0");
  const year2 = date2.getUTCFullYear(); // 2023
  const month2 = date2.toLocaleString("default", {
    month: "short",
    timeZone: "UTC",
  }); // "Apr"
  const day2 = date2.getDate().toString().padStart(2, "0");
  return `${label} ${day1} ${month1} ${year1} - ${day2} ${month2} ${year2}`;
};

const getDayDifference = (dateFilter) => {
  let dateFilterStr = "";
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
  return diff;
}

const getPeriodCompareLegend = (dateFilter) => {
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
        Compare : Preceeding period {periodString}
      </div>
    </Legend>
  );
};

const TrendAnalysis = ({
  data: trendAnalysisData,
  options,
  filters,
  onFilterChange,
}) => {
  const [trendAnalysisOption, setTrendAnalysisOption] = useState(null);

  const onMetricChange = (option) => {
    setTrendAnalysisOption(option);
  };

  const chartOptions = useMemo(() => {
    if (trendAnalysisData?.length && trendAnalysisOption?.key) {
      const key = trendAnalysisOption.key;
      const displayKeyValue = trendAnalysisOption.display;
      const daysDifference = getDayDifference(filters?.date);
      const options = constructChart(trendAnalysisData, key, displayKeyValue, daysDifference);
      return options;
    }

    return null;
  }, [trendAnalysisData, trendAnalysisOption]);

  const dateString = useMemo(() => {
    if (!!filters?.date) {
      if (filters.date === "this month to day") {
        const option = DATE_OPTIONS.find((item) => item.key === "this month");
        let label = option ? option.display : "Custom";
        const dateFilterString = option.getDateFilterString();
        const dateRangeString = getDateRangeString(label, dateFilterString);
        return dateRangeString;
      }
      const option = DATE_OPTIONS.find(
        (item) => item.getDateFilterString() === filters.date
      );
      let label = option ? option.display : "Custom";
      const dateRangeString = getDateRangeString(label, filters.date);
      return dateRangeString;
    }
    return "";
  }, [filters?.date]);

  const compareLegend = useMemo(() => {
    if (!!filters?.date) {
      // const periodString = getPeriodDateRangeString(trendAnalysisData)

      return (
        <Legend>
          <LegendContainer>
            <span className="l1" />
            {/* <span>Compare:&nbsp;</span> */}
            {/* <Dropdown
              options={options?.period}
              idKey="value"
              valueKey="display"
              selected={periodCompareOption}
              onChange={onCompareChange}
            /> */}
            <span>{getPeriodCompareLegend(filters?.date)}</span>
          </LegendContainer>
        </Legend>
      );
    }
  }, [filters?.date]);

  useEffect(() => {
    if (options?.metrics?.length && !trendAnalysisOption) {
      setTrendAnalysisOption(options.metrics[0]);
    }
  }, [options?.metrics, trendAnalysisOption]);

  return (
    <TrendsAnalysisContainer>
      <TextContainer>
        <HeaderContainer>
          <HeaderLeft>
            <Title text="Period over period comparison on" />
            <Dropdown
              options={options?.metrics}
              idKey="key"
              valueKey="display"
              selected={trendAnalysisOption}
              onChange={onMetricChange}
              displayFormatter={getTrendsAnalysisLegend}
              customOptionStyle={CUSTOM_OPTION_STYLE}
            />
          </HeaderLeft>
          <HeaderRight>
            <Text>
              <Legend>
                <span className="l2" />
                {dateString}
                {compareLegend}
              </Legend>
            </Text>
          </HeaderRight>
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
