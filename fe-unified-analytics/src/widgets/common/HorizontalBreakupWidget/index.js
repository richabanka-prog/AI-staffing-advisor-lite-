import React from "react";

import {
  HorizontalBreakupWidgetContainer,
  Header,
  Description,
  ContentContainer,
  EmptyContainer,
} from "./styles";

import Title from "../../../components/common/Title";
import HorizontalBreakupChart from "../../../components/common/HorizontalBreakupChart";
import EmptyText from "../../../components/common/EmptyText";

import { getScoreBreakup, getDescripton } from "./helpers";

const HorizontalBreakupWidget = ({ data, config, uiConfig }) => {
  const hiringDifficultyScoreBreakup = getScoreBreakup(
    data,
    config
  );

  const description = getDescripton(data, config)

  return (
    <HorizontalBreakupWidgetContainer>
      <Header>
        {!!config?.showTitle && <Title text={config?.title || ""} />}
      </Header>
      {
        !!data?.length && (
          <ContentContainer>
            <div style={{ paddingTop: !description ? "5rem" : "0" }}>
              <HorizontalBreakupChart
                breakup={hiringDifficultyScoreBreakup}
                colors={config.colors}
                legends={config.legends}
                scale={config.scale}
                showCard={true}
              />
              {
                !!description && <Description>{description}</Description>
              }
            </div>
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
    </HorizontalBreakupWidgetContainer>
  );
};

export default HorizontalBreakupWidget;
