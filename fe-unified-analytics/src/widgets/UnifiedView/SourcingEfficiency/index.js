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
  Banner
} from "./styles";

import Title from "../../../components/common/Title";
import Chart from "../../../components/common/Chart";
import EmptyText from "../../../components/common/EmptyText";
import StatsCard from "../../../components/common/StatsCard";

import { constructChart } from "./helpers";
import { MIXPANEL_ATTRIBUTES_KEY } from "../../../constants/AppConstants";
import { getDropdownOptionsStyles } from "../../../utils/helpers";
import { onTrackMixPanelEvent } from "../../../helpers/eventHandler";
import Icon from "../../../components/common/Icon";

const INFO_TEXT = "Out of the 768 applications received, 560 could have been effectively sourced from the talent pool."

const SourcingEfficiencyWidget = ({
  config,
  data,
  uiConfig,
  filters,
  onTriggerLocalFilter,
}) => {

  const chartOptions = useMemo(() => {
    return constructChart(data, config);
  }, [data, config]);


  return (
    <SourcingEfficiencyWidgetContainer>
      <Header screenWidth={uiConfig?.width}>
        {!!config?.showTitle && <Title text={config?.title || ""} />}
      </Header>
      {/* {!!chartOptions && !!data?.length && ( */}
      <ContentContainer screenWidth={uiConfig?.width}>
        <StatsContainer>
          <StatsCard
            title="Oversourced application"
            value={768}
            description="34 from last month"
            diffIcon="greenUp"
          />
        </StatsContainer>
        <ChartContainer>
          <Chart options={chartOptions} />
        </ChartContainer>
        {/* <LegendsContainer>
            {chartOptions?.legends &&
              chartOptions.legends.map((legend) => (
                <Legend key={legend.label}>
                  <Marker color={legend.color} />
                  <Label>{legend.label}</Label>
                </Legend>
              ))}
          </LegendsContainer> */}
        <Banner>
          <Icon name="info" alt="info" />
          {INFO_TEXT}
        </Banner>
      </ContentContainer>
      {/* )} */}
      {/* {(!data?.length || !chartOptions) && ( */}
      {/* <EmptyContainer>
        <EmptyText text="No data available" />
      </EmptyContainer> */}
      {/* )} */}
    </SourcingEfficiencyWidgetContainer>
  );
};

export default SourcingEfficiencyWidget;
