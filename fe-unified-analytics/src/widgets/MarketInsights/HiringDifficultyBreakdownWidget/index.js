import React from "react";

import {
  HiringDifficultyBreakdownWidgetContainer,
  Header,
  StatsContainer,
  ContentContainer,
} from "./styles";

import Title from "../../../components/common/Title";
import StatsCard from "../../../components/common/StatsCard";

import EmptyText from "../../../components/common/EmptyText";

const HiringDifficultyBreakdownWidget = ({ data, config, uiConfig }) => {
  const orientation = config?.orientation || "horizontal";

  return (
    <HiringDifficultyBreakdownWidgetContainer>
      <Header>
        {!!config?.showTitle && <Title text={config?.title || ""} />}
      </Header>
      {!!data?.length ? (
        <ContentContainer>
          <StatsContainer screenWidth={uiConfig?.width} orientation={orientation}>
            {!!data?.length &&
              data.map((item, index) => (
                <StatsCard
                  screenWidth={uiConfig?.width}
                  icon={
                    item[config.hiringDifficultyBreakdownIconTargetKey][
                    config.valueKey
                    ]
                  }
                  title={
                    item[config.hiringDifficultyBreakdownTitleTargetKey][
                    config.valueKey
                    ]
                  }
                  value={
                    item[config.hiringDifficultyBreakdownValueTargetKey][
                    config.valueKey
                    ]
                  }
                  description={
                    item[config.hiringDifficultyBreakdownDescriptionTargetKey][
                    config.valueKey
                    ]
                  }
                  key={index}
                />
              ))}
          </StatsContainer>
        </ContentContainer>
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
    </HiringDifficultyBreakdownWidgetContainer>
  );
};

export default HiringDifficultyBreakdownWidget;
