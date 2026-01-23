import React from "react";

import {
  StatListBreakupChartWidgetContainer,
  Header,
  ContentContainer,
  StatsContiner,
  StatValue,
  StatTitle,
} from "./styles";

import Title from "../../../components/common/Title";
import HorizontalBreakupChart from "../../../components/common/HorizontalBreakupChart";
import WidgetEmptyState from "../../../components/common/WidgetEmptyState";
import WidgetDownload from "../../../components/common/WidgetDownload";
import { parseData } from "./helpers";


const StatListBreakupChartWidget = ({ data, config, uiConfig, onDownload }) => {
  const breakupData = parseData(data, config);

  return (
    <StatListBreakupChartWidgetContainer isEmpty={!data?.length}>
      <Header>
        {!!config?.showTitle && <Title text={config?.title || ""} />}
        {!!onDownload && <WidgetDownload onDownload={onDownload} />}
      </Header>
      {
        !!breakupData?.length && (
          <ContentContainer orientation={config?.orientation}>
            {
              breakupData.map(item => (
                <StatsContiner key={item.label}>
                  <StatTitle>{item.label}</StatTitle>
                  <StatValue>{item.value}</StatValue>
                  <HorizontalBreakupChart
                    breakup={item.breakup}
                    colors={config.colors}
                    horizontalBreakupChartContainerStyle={{ paddingTop: "5rem"}}
                  />
                </StatsContiner>
              ))
            }
          </ContentContainer>
        )
      }
      {
        !data?.length && (
          <WidgetEmptyState />
        )
      }
    </StatListBreakupChartWidgetContainer>
  );
};

export default StatListBreakupChartWidget;
