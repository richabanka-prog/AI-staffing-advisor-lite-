import React, { useEffect, useMemo, useState } from "react";

import {
  SourcingEfficiencyWidgetContainer,
  Header,
  ContentContainer,
  ChartContainer,
  StatsContainer,
  LegendsContainer,
  Legend,
  Marker,
  Label,
  EmptyContainer,
  Banner,
  LegendBullet,
  LegendText
} from "./styles";

import Title from "../../../components/common/Title";
import Chart from "../../../components/common/Chart";
import EmptyText from "../../../components/common/EmptyText";
import StatsCard from "../../../components/common/StatsCard";
import Icon from "../../../components/common/Icon";

import { constructChart, getStats, getLegends } from "./helpers";

const INFO_TEXT = "Out of the 768 applications received, 560 could have been effectively sourced from the talent pool."

const SourcingEfficiencyWidget = ({
  config,
  data,
  uiConfig,
  filters,
  onTriggerLocalFilter,
}) => {
  const stats = getStats(data, config)

  const chartOptions = useMemo(() => {
    return constructChart(data, config);
  }, [data, config]);

  const legends = getLegends(config)

  return (
    <SourcingEfficiencyWidgetContainer>
      <Header screenWidth={uiConfig?.width}>
        {!!config?.showTitle && <Title text={config?.title || ""} />}
      </Header>
      {!!chartOptions && !!data?.length && (
        <ContentContainer screenWidth={uiConfig?.width}>
          <StatsContainer>
            <StatsCard
              title="Oversourced applications"
              value={stats?.oversourcedApplications}
              description="34 from last month"
              diffIcon="greenUp"
            />
            <StatsCard
              title="Overspend"
              value={stats?.overspend}
              description="34 from last month"
              diffIcon="greenUp"
            />
          </StatsContainer>
          <ChartContainer>
            <Chart options={chartOptions} />
          </ChartContainer>
          {
            !!legends?.length && (
              <LegendsContainer>
                {
                  legends.map(legend => (
                    <Legend>
                      <LegendBullet color={legend.color} />
                      <LegendText>{legend.name}</LegendText>
                    </Legend>
                  ))
                }
              </LegendsContainer>
            )
          }
          <Banner>
            <Icon name="info" alt="info" />
            {INFO_TEXT}
          </Banner>
        </ContentContainer>
      )}
      {(!data?.length || !chartOptions) && (
        <EmptyContainer>
          <EmptyText text="No data available" />
        </EmptyContainer>
      )}
    </SourcingEfficiencyWidgetContainer>
  );
};

export default SourcingEfficiencyWidget;
