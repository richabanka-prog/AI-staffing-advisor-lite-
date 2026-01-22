import React, { useMemo } from "react";
import {
  SummaryWidgetContainer,
  Header,
  MetricsGrid,
  MetricCard,
  MetricTitle,
  MetricValue,
  MetricChange
} from "./styles";

import Title from "../../../../../components/common/Title";
import WidgetEmptyState from "../../../../../components/common/WidgetEmptyState";
import { parseData } from "./helpers";
import { getTrendIcon } from "./helpers";
import Icon from "../../../../../components/common/Icon";

const SummaryWidget = ({ data, config }) => {
  const metrics = useMemo(() => {
    return parseData({ data, config });
  }, [data, config]); 
  
  if (!metrics?.length) {
    return (
      <SummaryWidgetContainer>
        <WidgetEmptyState />
      </SummaryWidgetContainer>
    );
  }
  
  return (
    <SummaryWidgetContainer>
      {config?.showTitle && (
        <Header>
          <Title text={config?.title || "Summary"} />
        </Header>
      )}
      
      <MetricsGrid>
        {metrics.map((metric, index) => (
          <MetricCard key={index}>
            <MetricTitle>{metric.title}</MetricTitle>
            <MetricValue>{metric.value}</MetricValue>
            {metric.showTrend && metric.change && (
              <MetricChange trendType={metric.trendType}>
                {metric.showIcon && <Icon name={getTrendIcon(metric.trendType)} />}
                {metric.change}
              </MetricChange>
            )}
          </MetricCard>
        ))}
      </MetricsGrid>
    </SummaryWidgetContainer>
  );
};

export default SummaryWidget;
