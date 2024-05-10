import React from "react";

import { HiringDifficultyWidgetContainer, Header, Description } from "./styles";

import Title from "../../../components/common/Title";
import HorizontalBreakupChart from "../../../components/common/HorizontalBreakupChart";
import { getHiringDifficultyScoreBreakup } from "./helpers";
import EmptyText from "../../../components/common/EmptyText";

const HiringDifficultyWidget = ({ data, config, uiConfig }) => {
  const hiringDifficultyScoreBreakup = getHiringDifficultyScoreBreakup(
    data,
    config
  );

  const supplyDemandRatio =
    data?.[0]?.[config?.supplyDemandRatioTargetKey]?.[
      config?.supplyDemandRatioValueKey
    ];

  const DESC = `There are approximately ${supplyDemandRatio} candidate(s) per openings in the ${
    data?.[0]?.[config?.hiringDifficultyLocationLabelTargetKey]?.[
      config?.hiringDifficultyLocationLabelValueKey
    ] || ""
  } area`;

  return (
    <HiringDifficultyWidgetContainer screenWidth={uiConfig?.width}>
      <Header>
        {!!config?.showTitle && <Title text={config?.title || ""} />}
      </Header>
      {!!data?.length ? (
        <HorizontalBreakupChart
          breakup={hiringDifficultyScoreBreakup}
          colors={config?.colors}
          legends={config?.legends}
          scale={config?.scale}
          showCard={true}
          textColors={config?.textColors}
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
      )}
      {!!data?.length && supplyDemandRatio && <Description>{DESC}</Description>}
    </HiringDifficultyWidgetContainer>
  );
};

export default HiringDifficultyWidget;
