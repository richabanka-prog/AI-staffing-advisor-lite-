import React, { useState } from "react";

import {
  HorizontalBreakupWidgetContainer,
  Header,
  Description,
  ContentContainer,
  EmptyContainer,
  InfoContainer,
  Arrow,
  IconContainer
} from "./styles";

import Title from "../../../components/common/Title";
import HorizontalBreakupChart from "../../../components/common/HorizontalBreakupChart";
import EmptyText from "../../../components/common/EmptyText";
import Icon from "../../../components/common/Icon";

import { getScoreBreakup, getDescripton } from "./helpers";

const HorizontalBreakupWidget = ({ data, config, uiConfig }) => {
  const [isInfoHovering, toggleHovering] = useState(false)

  const hiringDifficultyScoreBreakup = getScoreBreakup(
    data,
    config
  );

  const description = getDescripton(data, config)

  return (
    <HorizontalBreakupWidgetContainer>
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
                    <InfoContainer screenWidth={uiConfig?.width}>
                      <p>{config?.infoText || ""}</p>
                    </InfoContainer>
                  </>
                )
              }
            </>
          )
        }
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
