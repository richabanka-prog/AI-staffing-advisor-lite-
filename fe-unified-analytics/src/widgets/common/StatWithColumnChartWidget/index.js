import React, { useMemo, useState } from "react";

import {
  StatWithColumnChartWidgetContainer,
  Header,
  ContentContainer,
  StatsContainer,
  StatValue,
  StatLabel,
  StatDescriptionContainer,
  StatDescriptionText,
  ChartContainer,
  EmptyContainer
} from "./styles";

import Chart from "../../../components/common/Chart";
import Title from "../../../components/common/Title";
import Dropdown from "../../../components/common/Dropdown";
import Icon from "../../../components/common/Icon";
import EmptyText from "../../../components/common/EmptyText";

import { constructChart, getStats } from "./helpers";

const StatWithColumnChartWidget = ({ data, config, uiConfig }) => {
  const [selection, setSelection] = useState(null);

  const stats = getStats(data, config)

  const chartOptions = useMemo(() => {
    return constructChart(data, config, uiConfig);
  }, [data, config, uiConfig]);

  return (
    <StatWithColumnChartWidgetContainer screenWidth={uiConfig?.width}>
      <Header screenWidth={uiConfig?.width}>
        {!!config?.showTitle && <Title text={config?.title || ""} />}
        {!!config?.optionSelection && (
          <Dropdown
            options={config?.options || []}
            idKey="name"
            valueKey="name"
            selected={selection}
            onChange={setSelection}
            customOptionsContainerStyle={{ width: "100%" }}
          />
        )}
      </Header>
      <ContentContainer screenWidth={uiConfig?.width}>
        <StatsContainer>
          <StatValue>{stats?.value}</StatValue>
          <StatLabel>{stats?.title}</StatLabel>
          <StatDescriptionContainer>
            {
              stats?.description?.icon && (
                <Icon name={stats?.description?.icon} />
              )
            }
            <StatDescriptionText>{stats?.description?.text}</StatDescriptionText>
          </StatDescriptionContainer>
        </StatsContainer>
        <ChartContainer>
          <Chart options={chartOptions} />
        </ChartContainer>
        {
          !data?.length && (
            <EmptyContainer>
              <EmptyText text="No data available" />
            </EmptyContainer>
          )
        }
      </ContentContainer>
    </StatWithColumnChartWidgetContainer>
  );
};

export default StatWithColumnChartWidget;
