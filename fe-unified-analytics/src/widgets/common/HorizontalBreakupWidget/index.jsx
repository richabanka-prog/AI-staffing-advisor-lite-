import React from "react";

import {
  HorizontalBreakupWidgetContainer,
  Header,
  Description,
  Body,
  ChartContainer,
  TitleContainer
} from "./styles";

import Title from "../../../components/common/Title";
import HorizontalBreakupChart from "../../../components/common/HorizontalBreakupChart";
import WidgetEmptyState from "../../../components/common/WidgetEmptyState";
import WidgetDownload from "../../../components/common/WidgetDownload";
import InfoPopup from "../../../components/common/InfoPopup";

import { getScoreBreakup, getDescripton } from "./helpers";

const HorizontalBreakupWidget = ({
  data,
  config,
  onDownload
}) => {
  const hiringDifficultyScoreBreakup = getScoreBreakup(data, config);

  const description = getDescripton(data, config)

  return (
    <HorizontalBreakupWidgetContainer isEmpty={!data?.length}>
      <Header>
        <TitleContainer>
          {!!config?.showTitle && <Title text={config?.title || ""} />}
          {
            !!config?.infoText && (
              <InfoPopup text={config?.infoText || ""} />
            )
          }
        </TitleContainer>
        {
          (!!onDownload) && (
            <WidgetDownload onDownload={onDownload} />
          )
        }
      </Header>
      <Body>
        {
          (!!data?.length && !!hiringDifficultyScoreBreakup) && (
            <ChartContainer hasDescription={!!description}>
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
            </ChartContainer>
          )
        }
        {
          (!data?.length || !hiringDifficultyScoreBreakup) && (
            <WidgetEmptyState />
          )
        }
      </Body>
    </HorizontalBreakupWidgetContainer>
  );
};

export default HorizontalBreakupWidget;
