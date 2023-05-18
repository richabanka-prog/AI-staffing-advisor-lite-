import React, { useCallback, useEffect, useMemo, useState } from "react";
import Highcharts from "highcharts";
import variablePie from "highcharts/modules/variable-pie";
import HighchartsReact from "highcharts-react-official";

import {
  PublisherAnalysisContainer,
  TextContainer,
  HeaderContainer,
  EmptyContainer,
  Text,
  ChartContainer,
  Filters,
  LegendsContainer,
  LegendContainer,
  Legend,
} from "./styles";
import {
  constructChart,
  getLegends,
  parseData,
  generateCircles,
} from "./helpers";

import Title from "../../components/common/Title";
import Dropdown from "../../components/common/Dropdown";
import Tooltip from "../../components/common/Tooltip";
import EmptyText from "../../components/common/EmptyText";

variablePie(Highcharts);

const CUSTOM_OPTION_STYLE = {
  width: "auto",
};

const PublisherAnalysisWidget = ({ data, options }) => {
  const [compareOption, setCompareOption] = useState(null);

  const chartOptions = useMemo(() => {
    if (!!data?.length && compareOption) {
      const [valueKey1, valueKey2] = compareOption.keys;
      const parsedData = parseData(data, valueKey1);
      const sorted = [...parsedData].sort(
        (a, b) => b[valueKey1] - a[valueKey1]
      );
      const options = constructChart(
        sorted,
        valueKey1,
        "publisher_analysis.publisher",
        valueKey2
      );
      const legends = getLegends(
        sorted,
        "publisher_analysis.publisher",
        valueKey1
      );
      const circles = generateCircles(parsedData, valueKey2);
      return { options, legends, circles };
    }

    return null;
  }, [data, compareOption]);

  const getTrimmedText = useCallback((text) => {
    if (text) {
      return text.length > 20 ? `${text.substring(0, 20).trim()}...` : text;
    }
    return "";
  }, []);

  useEffect(() => {
    if (options?.length) {
      setCompareOption(options[0]);
    }
  }, [options]);

  return (
    <PublisherAnalysisContainer>
      <TextContainer>
        <HeaderContainer>
          <Filters>
            <Title text="Publisher comparison on" />
            <Dropdown
              options={options}
              idKey="display"
              valueKey="display"
              selected={compareOption}
              onChange={(option) => setCompareOption(option)}
              customOptionStyle={CUSTOM_OPTION_STYLE}
              className="Publisher__dropdown"
            />
          </Filters>
        </HeaderContainer>
        {!chartOptions?.options && (
          <EmptyContainer>
            <EmptyText />
          </EmptyContainer>
        )}
      </TextContainer>
      <ChartContainer>
        <LegendsContainer>
          {chartOptions?.options &&
            chartOptions?.legends?.map((legend) => (
              <LegendContainer key={legend.name}>
                <Legend color={legend.color} />
                <Tooltip text={legend.name}>
                  <Text>{getTrimmedText(legend.name)}</Text>
                </Tooltip>
              </LegendContainer>
            ))}
        </LegendsContainer>
        <div className="chart-container">
          {!!chartOptions && (
            <HighchartsReact
              highcharts={Highcharts}
              options={chartOptions.options}
            />
          )}
          {chartOptions?.options && chartOptions?.circles?.map((item) => item)}
        </div>
      </ChartContainer>
    </PublisherAnalysisContainer>
  );
};

export default PublisherAnalysisWidget;
