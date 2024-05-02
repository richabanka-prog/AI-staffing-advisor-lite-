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
import { formatNumberThousandSeparated } from "../../../utils/helpers";
import { CURRENCY_SIGN_TO_KEY_MAP } from "../../../constants/AppConstants";

const StatWithLineChartWidget = ({ data, config, uiConfig }) => {
  const getCurrencySign = () => {
    if (!data || data.length == 0) {
      return "";
    }
    return data.at(-1)[config.currencyTargetKey][[config.currencyValueKey]];
  };

  const chartOptions = useMemo(() => {
    return constructChart(data, config, getCurrencySign());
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
          {config && <Icon name={config?.icon} alt={config?.icon} />}
          <StatText>
            {config?.currencyRequired
              ? formatNumberThousandSeparated(
                  stat,
                  CURRENCY_SIGN_TO_KEY_MAP[getCurrencySign()]
                )
              : stat}
            <br />
            {config?.additionalText ? config.additionalText : ""}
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
