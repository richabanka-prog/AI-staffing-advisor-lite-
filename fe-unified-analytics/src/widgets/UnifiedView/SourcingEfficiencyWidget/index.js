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
  Banner,
  LegendBullet,
  LegendText
} from "./styles";

import Title from "../../../components/common/Title";
import Chart from "../../../components/common/Chart";
import StatsCard from "../../../components/common/StatsCard";
import Icon from "../../../components/common/Icon";
import WidgetEmptyState from "../../../components/common/WidgetEmptyState";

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
    <SourcingEfficiencyWidgetContainer isEmpty={!data?.length || !chartOptions}>
      <Header screenWidth={uiConfig?.width}>
        {!!config?.showTitle && <Title text={config?.title || ""} />}
      </Header>
      {!!chartOptions && !!data?.length && !!isValid && (
        <ContentContainer screenWidth={uiConfig?.width}>
          <StatsContainer>
            <StatsCard
              title="Oversourced applications"
              value={stats?.[0].value || "N/A"}
              description={stats?.[0].description}
              diffIcon={stats?.[0].descriptionImgSrc}
            />
            <StatsCard
              title="Opportunity to save"
              value={stats?.[1].value || "N/A"}
              description={stats?.[1].description}
              diffIcon={stats?.[1].descriptionImgSrc}
            />
          </StatsContainer>
          <ChartContainer>
            <Chart options={chartOptions} />
          </ChartContainer>
          {!!legends?.length && (
            <LegendsContainer>
              {legends.map((legend) => (
                <Legend key={legend.name}>
                  <LegendBullet color={legend.color} />
                  <LegendText>{legend.name}</LegendText>
                </Legend>
              ))}
            </LegendsContainer>
          )}
          <Banner>
            <Icon name="info" alt="info" />
            {getBannerText(data, config)}
          </Banner>
        </ContentContainer>
      )}
      {(!data?.length || !chartOptions || !isValid) && <WidgetEmptyState />}
    </SourcingEfficiencyWidgetContainer>
  );
};

export default SourcingEfficiencyWidget;
