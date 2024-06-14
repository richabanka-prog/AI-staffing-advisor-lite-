import React from "react";

import { HorizontalBreakupWidgetContainer, Header, Description } from "./styles";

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
        !!data?.length ? (
          <HorizontalBreakupChart
            breakup={hiringDifficultyScoreBreakup}
            colors={config.colors}
            legends={config.legends}
            scale={config.scale}
            showCard={true}
          />
        ) : (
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
      {
        (!!data?.length && !!description) && <Description>{description}</Description>
      }
    </HorizontalBreakupWidgetContainer>
  );
};

export default HorizontalBreakupWidget;
