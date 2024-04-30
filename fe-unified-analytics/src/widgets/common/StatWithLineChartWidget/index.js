import React, { useMemo } from "react";

import {
  StatWithLineChartWidgetContainer,
  Header,
  ContentContainer,
  StatsContainer,
  ChartContainer,
  StatText,
} from "./styles";

import Icon from "../../../components/common/Icon";
import Chart from "../../../components/common/Chart";
import Title from "../../../components/common/Title";

import { constructChart } from "./helpers";

const StatWithLineChartWidget = ({ data, config, uiConfig }) => {
  const getCurrencyKey = () => {
    if (!data || data.length == 0) {
      return "";
    }
    return data.at(-1)[config.currencyTargetKey][[config.currencyValueKey]];
  };

  const chartOptions = useMemo(() => {
    return constructChart(data, config, getCurrencyKey());
  }, [data, config]);

  const stat = (() => {
    if (!data?.length || !config) return "";
    return data.at(-1)[config.statTargetKey][[config.statValueKey]];
  })();

  return (
    <StatWithLineChartWidgetContainer>
      <Header>
        <Title text={config?.title || ""} />
      </Header>
      <ContentContainer>
        <StatsContainer>
          <Icon name={config.icon} alt={config.icon} />
          <StatText>
            {config.currencyRequired ? getCurrencyKey() : ""}
            {stat}
            <br />
            {config.additionalText ? config.additionalText : ""}
          </StatText>
        </StatsContainer>
        <ChartContainer>
          {!!chartOptions && <Chart options={chartOptions} />}
        </ChartContainer>
      </ContentContainer>
    </StatWithLineChartWidgetContainer>
  );
};

export default StatWithLineChartWidget;
