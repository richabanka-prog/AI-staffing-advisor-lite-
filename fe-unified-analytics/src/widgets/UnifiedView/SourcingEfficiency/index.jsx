import React, { useEffect, useMemo, useState } from "react";

import {
  SourcingEfficiencyWidgetContainer,
  Header,
  Body,
  ChartContainer,
  StatsContainer,
  LegendsContainer,
  Legend,
  Banner,
  LegendBullet,
  LegendText
} from "./styles";

import Title from "../../../components/common/Title";
import Chart from "../../../components/common/Chart";
import StatsCard from "../../../components/common/StatsCard";
import Icon from "../../../components/common/Icon";
import WidgetEmptyState from "../../../components/common/WidgetEmptyState";
import WidgetDownload from "../../../components/common/WidgetDownload";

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
  onDownload
}) => {
  const isValid = isDataValid(data, config)
  const stats = getStats(data, config)

  const chartOptions = useMemo(() => {
    return constructChart({ data, config, uiConfig });
  }, [data, config, uiConfig]);

  const legends = getLegends(config)

  return (
    <SourcingEfficiencyWidgetContainer isEmpty={!data?.length || !chartOptions}>
      <Header screenWidth={uiConfig?.width}>
        {!!config?.showTitle && <Title text={config?.title || ""} />}
        {
          (!!onDownload) && (
            <WidgetDownload onDownload={onDownload} />
          )
        }
      </Header>
      {!!chartOptions && !!data?.length && !!isValid && (
        <Body screenWidth={uiConfig?.width}>
          <StatsContainer>
            <StatsCard
              title={stats?.[0].title}
              value={stats?.[0].value || "N/A"}
              description={stats?.[0].description}
              diffIcon={stats?.[0].descriptionImgSrc}
            />
            <StatsCard
              title={stats?.[1].title}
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
        </Body>
      )}
      {(!data?.length || !chartOptions || !isValid) && <WidgetEmptyState />}
    </SourcingEfficiencyWidgetContainer>
  );
};

export default SourcingEfficiencyWidget;
