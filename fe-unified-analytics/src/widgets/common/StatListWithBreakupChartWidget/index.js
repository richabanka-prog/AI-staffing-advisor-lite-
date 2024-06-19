import React from "react";

import {
  StatListBreakupChartWidgetContainer,
  Header,
  ContentContainer,
  StatsContiner,
  StatValue,
  StatTitle
} from "./styles";

import Title from "../../../components/common/Title";
import HorizontalBreakupChart from "../../../components/common/HorizontalBreakupChart";
import { parseData } from "./helpers";
import EmptyText from "../../../components/common/EmptyText";

const LEGENDS = ["0%", "100%"];

const StatListBreakupChartWidget = ({ data, config, uiConfig }) => {
  const breakupData = parseData(data, config);

  console.log({ breakupData })

  return (
    <StatListBreakupChartWidgetContainer>
      <Header>
        {!!config?.showTitle && <Title text={config?.title || ""} />}
      </Header>
      {
        !!data?.length && (
          <ContentContainer>
            <StatsContiner>
              <StatTitle>Easy jobs to fill</StatTitle>
              <StatValue>234</StatValue>
              <HorizontalBreakupChart
                breakup={breakupData}
                colors={config.colors}
                legends={LEGENDS}
                horizontalBreakupChartContainerStyle={{ paddingTop: "6rem" }}
              />
            </StatsContiner>
            <StatsContiner>
              <StatTitle>Hard jobs to fill</StatTitle>
              <StatValue>534</StatValue>
              <HorizontalBreakupChart
                breakup={breakupData}
                colors={config.colors}
                legends={LEGENDS}
                horizontalBreakupChartContainerStyle={{ paddingTop: "6rem" }}
              />
            </StatsContiner>
          </ContentContainer>
        )
      }
      {
        !data?.length && (

          <EmptyText
            text="No data available"
            style={{
              color: "var(--Plain-Gray-400, #9FA6B2)",
              textAlign: "center",
              fontSize: "0.9rem",
              fontWeight: 500,
              position: "absolute",
              top: "50%",
              width: "-webkit-fill-available",
            }}
          />
        )
      }
    </StatListBreakupChartWidgetContainer>
  );
};

export default StatListBreakupChartWidget;
