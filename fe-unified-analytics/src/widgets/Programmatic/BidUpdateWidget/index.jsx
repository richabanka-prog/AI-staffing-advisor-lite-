import React, { useMemo, useState } from "react";

import {
  ApplicationsChange,
  ApplicationsContainer,
  ApplicationsLabel,
  ApplicationsProgress,
  BidUpdateWidgetContainer,
  Body,
  ChartContainer,
  CurrentCPALabel,
  CurrentCPAValue,
  Header,
  StatsContainer
} from "./styles";

import Chart from "../../../components/common/Chart";
import Title from "../../../components/common/Title";
import WidgetDownload from "../../../components/common/WidgetDownload";
import WidgetEmptyState from "../../../components/common/WidgetEmptyState";

import { BID_UPDATE_CONFIG, DUMMY_BID_UPDATE_DATA } from "./data";
import { constructChart, parseStatsData } from "./helpers";

const BidUpdateWidget = ({
  data = DUMMY_BID_UPDATE_DATA,
  config = BID_UPDATE_CONFIG,
  uiConfig,
  onDownload = () => console.log("Download bid update data"),
}) => {
  const [isLoading, setIsLoading] = useState(false);

  const statsData = useMemo(() => {
    if (!data?.length) return null;
    return parseStatsData(data, config);
  }, [data, config]);

  const chartOptions = useMemo(() => {
    if (!data?.length || !config) return null;
    return constructChart({
      data,
      config,
      uiConfig,
    });
  }, [data, config, uiConfig]);

  return (
    <BidUpdateWidgetContainer>
      <Header>
        {config?.showTitle && (
          <Title text={config?.title || "Realtime Bid Updates"} />
        )}
        {!!onDownload && <WidgetDownload onDownload={onDownload} />}
      </Header>
      <Body>
        {isLoading && (
          <EmptyContainer>
            <Loader />
          </EmptyContainer>
        )}
        {!statsData && !chartOptions && <WidgetEmptyState />}
        {!!statsData && !!chartOptions && (
          <ChartContainer>
            <StatsContainer>
              <CurrentCPALabel>Current CPA</CurrentCPALabel>
              <CurrentCPAValue>
                {statsData?.currentCPA || "$48-$49"}
              </CurrentCPAValue>
              <ApplicationsContainer>
                  <ApplicationsLabel>New applications</ApplicationsLabel>
                  <ApplicationsChange>{statsData?.newApplications || "24"} <span>{statsData?.applicationsChange || "+4 from last bid"}</span></ApplicationsChange>
                <ApplicationsProgress>
                  {statsData?.progress || "244/430 achieved"}
                </ApplicationsProgress>
              </ApplicationsContainer>
            </StatsContainer>

            {chartOptions && (
              <Chart
                options={chartOptions}
                constructorType={"stockChart"}
                key="stockChart"
              />
            )}
          </ChartContainer>
        )}
      </Body>
    </BidUpdateWidgetContainer>
  );
};

export default BidUpdateWidget;
