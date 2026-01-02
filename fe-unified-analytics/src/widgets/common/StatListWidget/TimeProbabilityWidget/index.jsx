import React, { useMemo } from "react";

import {
  TimeProbabilityWidgetContainer,
  Header,
  ContentWrapper,
  StatsContainer,
} from "./styles";

import Title from "../../../../components/common/Title";
import Card from "./Card";
import WidgetEmptyState from "../../../../components/common/WidgetEmptyState";

import { parseStatList } from "../helpers";

const TimeProbabilityWidget = ({
  data,
  config
}) => {
  const metrics = useMemo(() => {
    if (!data?.length || !config) return []
    return parseStatList({ data, config })
  }, [data, config])

  return (
    <TimeProbabilityWidgetContainer isEmpty={!metrics?.length}>
      <Header>
        <Title text={config?.title || ""} />
      </Header>
      {
        !!metrics?.length && (
          <ContentWrapper>
            <StatsContainer>
              {
                metrics.map((item, index) => {
                  // Check if value is N/A (data is null/undefined)
                  const isValueNA = item.value === "N/A" || item.value === null || item.value === undefined;
                  
                  // Use subtext for each card
                  const subtext = item.subtext || "2 from last month";
                  // Default to arrow-up icon if subtext exists but no changeIcon
                  const changeIcon = item.changeIcon || (subtext ? 'arrow-down-solid' : null);

                  return (
                    <Card
                      key={index}
                      subheading={item.title}
                      value={item.value}
                      subtext={subtext}
                      changeIcon={changeIcon}
                      graphImage={isValueNA ? null : item.graphImage}
                      graphComponent={isValueNA ? null : item.graphComponent}
                    />
                  );
                })
              }
            </StatsContainer>
          </ContentWrapper>
        )
      }
      {
        !metrics?.length && <WidgetEmptyState />
      }
    </TimeProbabilityWidgetContainer>
  );
};

export default TimeProbabilityWidget;

