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

import {
  constructChart,
  getStats,
  getLegends,
  getBannerText,
  isDataValid
} from "./helpers";

const SourcingEfficiencyWidget = ({
  config,
  data,
  uiConfig,
  filters,
  onTriggerLocalFilter,
}) => {
  const isValid = isDataValid(data, config)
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
      {
        (!!chartOptions && !!data?.length && !!isValid) && (
          <ContentContainer screenWidth={uiConfig?.width}>
            <StatsContainer>
              <StatsCard
                title="Oversourced applications"
                value={stats?.[0].value || "N/A"}
                description={stats?.[0].description}
                diffIcon={stats?.[0].descriptionImgSrc}
              />
              <StatsCard
                title="Overspend"
                value={stats?.[1].value || "N/A"}
                description={stats?.[1].description}
                diffIcon={stats?.[1].descriptionImgSrc}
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
              {getBannerText(data, config)}
            </Banner>
          </ContentContainer>
        )}
      {(!data?.length || !chartOptions || !isValid) && (
        <EmptyContainer>
          <EmptyText text="No data available" />
        </EmptyContainer>
      )}
    </SourcingEfficiencyWidgetContainer>
  );
};

export default SourcingEfficiencyWidget;
