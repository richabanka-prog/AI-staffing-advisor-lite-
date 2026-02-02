import React, { useMemo } from "react";

import {
  StatListWidgetContainer,
  Header,
  ContentWrapper,
  StatsContainer,
  Insight,
} from "./styles";

import Title from "../../../components/common/Title";
import Card from "./Card";
import WidgetEmptyState from "../../../components/common/WidgetEmptyState";

import { parseStatList } from "./helpers";
import EmptyStateWithSVG from "../../../pages/PredictiveAnalytics/components/EmptyStateWithSVG";

const StatListWidget = ({
  data,
  config
}) => {
  const metrics = useMemo(() => {
    if (!data?.length || !config) return []
    return parseStatList({ data, config })
  }, [data, config])
  console.log("StatListWidget", {metrics, data, config});

  return (
    <StatListWidgetContainer isEmpty={!metrics?.length}>
      <Header>
        <Title text={config?.title || ""} />
      </Header>
      {
        !!metrics?.length && (
          <ContentWrapper>
            <StatsContainer>
              {
                metrics.map((item, index) => {
                  // Every second card (2nd, 4th, etc.) gets background color
                  const isEvenPosition = (index + 1) % 2 === 0;
                  const backgroundColor = isEvenPosition ? '#F7FAFC' : undefined;
                  
                  // Handle change object (new format) or string (old format)
                  const changeValue = typeof item.change === 'object' ? item.change?.value : item.change;
                  const changeIcon = typeof item.change === 'object' ? item.change?.icon : item.changeIcon;
                  
                  // Use subtext from API data
                  const subtext = item.subtext;

                  return (
                    <Card
                      key={index}
                      icon={item.icon}
                      iconComponent={item.iconComponent}
                      title={item.title}
                      value={item.value}
                      subtext={subtext}
                      change={changeValue}
                      changeIcon={changeIcon}
                      iconHeight={config?.iconHeight || 24}
                      iconWidth={config?.iconWidth || 24}
                      iconColor={item.iconColor || config?.iconColor}
                      backgroundColor={backgroundColor}
                    />
                  );
                })
              }
            </StatsContainer>
            {data.insight && <Insight>{data.insight}</Insight>}
          </ContentWrapper>
        )
      }
      {
        !metrics?.length && <EmptyStateWithSVG />
      }
    </StatListWidgetContainer>
  );
};

export default StatListWidget;