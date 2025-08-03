import React, { useEffect, useMemo, useState } from "react";

import {
  CampaignOverviewWidgetContainer,
  Header,
  TitleContainer,
  ContentContainer,
  ChartContainer,
  LegendsContainer,
  Legend,
  Marker,
  Label,
  LegendContent,
  Subtitle,
} from "./styles";

import Title from "../../../../../components/common/Title";
import Chart from "../../../../../components/common/Chart";
import WidgetEmptyState from "../../../../../components/common/WidgetEmptyState";

import { constructChart, getLegends } from "./helpers";

const WorkfrontTicketsWidget = ({
  config,
  data
}) => {

  const chartOptions = useMemo(() => {
    if (!data?.length || !config) return null;
    return constructChart({ data, config });
  }, [data, config]);

  const legends = getLegends({ data, config });

  const orientation = config?.orientation || "horizontal"

  return (
    <CampaignOverviewWidgetContainer isEmpty={!data?.length || !chartOptions}>
      <Header>
        <TitleContainer>
          {!!config?.showTitle && <Title text={config?.title || ""} />}
          {!!config?.showSubtitle && <Subtitle>{config?.subTitle || ""}</Subtitle>}
        </TitleContainer>
      </Header>
      {!!chartOptions && !!data?.length && (
        <ContentContainer orientation={orientation}>
          <ChartContainer>
            <Chart options={chartOptions} />
          </ChartContainer>
          <LegendsContainer>
            {
              !!legends?.length &&
              legends.map((legend) => (
                <Legend key={legend.label}>
                  <Marker color={legend.color} />
                  <LegendContent>
                    <Label>{legend.label}</Label>
                  </LegendContent>
                </Legend>
              ))}
          </LegendsContainer>
        </ContentContainer>
      )}
      {(!data?.length || !chartOptions) && (
        <WidgetEmptyState />
      )}
    </CampaignOverviewWidgetContainer>
  );
};

export default WorkfrontTicketsWidget;