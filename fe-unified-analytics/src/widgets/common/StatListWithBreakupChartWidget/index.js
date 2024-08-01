import React from "react";

import {
  StatListBreakupChartWidgetContainer,
  Header,
  ContentContainer,
  StatsContiner,
  StatValue,
  StatTitle,
  EmptyContainer
} from "./styles";

import Title from "../../../components/common/Title";
import HorizontalBreakupChart from "../../../components/common/HorizontalBreakupChart";
import EmptyText from "../../../components/common/EmptyText";

import { parseData } from "./helpers";


const StatListBreakupChartWidget = ({ data, config, uiConfig }) => {
  const breakupData = parseData(data, config);

  return (
    <StatListBreakupChartWidgetContainer>
      <Header>
        {!!config?.showTitle && <Title text={config?.title || ""} />}
      </Header>
      {
        !!breakupData?.length && (
          <ContentContainer>
            {
              breakupData.map(item => (
                <StatsContiner>
                  <StatTitle>{item.label}</StatTitle>
                  <StatValue>{item.value}</StatValue>
                  <HorizontalBreakupChart
                    breakup={item.breakup}
                    colors={config.colors}
                    horizontalBreakupChartContainerStyle={{ paddingTop: "6rem" }}
                  />
                </StatsContiner>
              ))
            }
          </ContentContainer>
        )
      }
      {
        !data?.length && (
          <EmptyContainer>
            <EmptyText text="No data available" />
          </EmptyContainer>
        )
      }
    </StatListBreakupChartWidgetContainer>
  );
};

export default StatListBreakupChartWidget;
