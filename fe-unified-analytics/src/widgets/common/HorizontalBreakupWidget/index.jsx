import React, { useState } from "react";

import {
  HorizontalBreakupWidgetContainer,
  Header,
  Description,
  Body,
  InfoContainer,
  Arrow,
  IconContainer,
  ChartContainer
} from "./styles";

import Title from "../../../components/common/Title";
import HorizontalBreakupChart from "../../../components/common/HorizontalBreakupChart";
import Icon from "../../../components/common/Icon";
import WidgetEmptyState from "../../../components/common/WidgetEmptyState";

import { getScoreBreakup, getDescripton } from "./helpers";

const HorizontalBreakupWidget = ({ data, config }) => {
  const [isInfoHovering, toggleHovering] = useState(false)

  const hiringDifficultyScoreBreakup = getScoreBreakup(data, config);

  const description = getDescripton(data, config)

  return (
    <HorizontalBreakupWidgetContainer isEmpty={!data?.length}>
      <Header>
        {!!config?.showTitle && <Title text={config?.title || ""} />}
        {
          !!config?.infoText && (
            <>
              <IconContainer>
                <Icon
                  name="info"
                  onMouseEnter={() => toggleHovering(true)}
                  onMouseLeave={() => toggleHovering(false)}
                  height="18"
                  width="18"
                  style={{ cursor: "pointer", paddingTop: "0.1rem", position: "relative" }}
                />
                {
                  isInfoHovering && <Arrow />
                }
              </IconContainer>
              {
                isInfoHovering && (
                  <>
                    <InfoContainer>
                      <p>{config?.infoText || ""}</p>
                    </InfoContainer>
                  </>
                )
              }
            </>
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
