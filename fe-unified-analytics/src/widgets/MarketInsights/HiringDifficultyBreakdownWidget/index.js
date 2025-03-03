import React from "react";

import {
  HiringDifficultyBreakdownWidgetContainer,
  Header,
  StatsContainer,
  ContentContainer,
} from "./styles";

import Title from "../../../components/common/Title";
import StatsCard from "../../../components/common/StatsCard";

import WidgetEmptyState from "../../../components/common/WidgetEmptyState";

const HiringDifficultyBreakdownWidget = ({ data, config, uiConfig }) => {
  const orientation = config?.orientation || "horizontal";

  return (
    <HiringDifficultyBreakdownWidgetContainer isEmpty={!data?.length}>
      <Header>
        {!!config?.showTitle && <Title text={config?.title || ""} />}
      </Header>
      {
        !!data?.length && (
          <ContentContainer>
            <StatsContainer
              screenWidth={uiConfig?.width}
              orientation={orientation}
            >
              {!!data?.length &&
                data.map((item, index) => (
                  <StatsCard
                    screenWidth={uiConfig?.width}
                    icon={
                      item?.[config.hiringDifficultyBreakdownIconTargetKey]?.[
                      config.valueKey
                      ]
                    }
                    title={
                      item?.[config.hiringDifficultyBreakdownTitleTargetKey]?.[
                      config.valueKey
                      ]
                    }
                    value={
                      item?.[config.hiringDifficultyBreakdownValueTargetKey]?.[
                      config.valueKey
                      ]
                    }
                    description={
                      item?.[config.hiringDifficultyBreakdownDescriptionTargetKey]?.[
                      config.valueKey
                      ]
                    }
                    titleAtTop
                    key={index}
                  />
                ))}
            </StatsContainer>
          </ContentContainer>
        )
      }
      {!data?.length && <WidgetEmptyState />}
    </HiringDifficultyBreakdownWidgetContainer>
  );
};

export default HiringDifficultyBreakdownWidget;
