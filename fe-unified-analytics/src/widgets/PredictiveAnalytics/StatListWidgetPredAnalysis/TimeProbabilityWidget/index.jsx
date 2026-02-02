import React, { useMemo } from "react";

import {
  TimeProbabilityWidgetContainer,
  Header,
  ContentWrapper,
  StatsContainer,
  Divider,
} from "./styles.js";

import Title from "../../../../components/common/Title/index.jsx";
import Card from "./Card/index.jsx";
import TrendCard from "./TrendCard/index.jsx";
import WidgetEmptyState from "../../../../components/common/WidgetEmptyState/index.jsx";

import { parseStatList } from "../helpers.js";
import { parseTrendStatList } from "./trendHelpers.jsx";
import EmptyStateWithSVG from "../../../../pages/PredictiveAnalytics/components/EmptyStateWithSVG/index.jsx";

const TimeProbabilityWidget = ({
  data,
  config
}) => {
  
  // Check if this is trend data (has multiple date entries)
  const isTrendData = config?.useTrendData;
  
  const metrics = useMemo(() => {
    if (!data?.length || !config) return []
    
    // Use trend parsing for new API with trend data
    if (isTrendData) {
      return parseTrendStatList({ data, config })
    }
    
    return parseStatList({ data, config })
  }, [data, config, isTrendData])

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
                  
                  // Use TrendCard for trend data, regular Card otherwise
                  if (isTrendData) {
                    return (
                      <>
                      
                      <TrendCard
                        key={index}
                        subheading={item.title}
                        value={item.value}
                        change={isValueNA ? null : item.change}
                        chartOptions={isValueNA ? null : item.chartOptions}
                      />
                    {index !== metrics.length - 1 && <Divider/>}
                      </>
                    );
                  }
                  
                  // Use subtext from API data
                  const subtext = item.subtext;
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
        !metrics?.length && <EmptyStateWithSVG />
      }
    </TimeProbabilityWidgetContainer>
  );
};

export default TimeProbabilityWidget;

