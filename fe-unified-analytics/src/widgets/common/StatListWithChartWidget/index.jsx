import React, { useMemo } from "react";

import {
  StatListWithChartWidgetContainer,
  Header,
  StatsContainer,
  ContentContainer,
  Row,
  ChartContainer
} from "./styles";

import Title from "../../../components/common/Title";
import StatsCard from "../../../components/common/StatsCard";
import Chart from "../../../components/common/Chart";
import WidgetEmptyState from "../../../components/common/WidgetEmptyState";
import Download from "../../../components/common/WidgetDownload";

import { parseData } from "./helpers";

const StatListWithChartWidget = ({
  data,
  config,
  onDownload
}) => {
  const breakdownData = useMemo(() => {
    return parseData(data, config);
  }, [data, config]);

  const orientation = config?.orientation || "horizontal";

  const isDescriptionRequired = Boolean(
    config?.dataConfig?.[0]?.descriptionKey
  );

  return (
    <StatListWithChartWidgetContainer isEmpty={!breakdownData?.length}>
      <Header>
        {!!config?.showTitle && <Title text={config?.title || ""} />}
        {
          !!onDownload && (
            <Download onDownload={onDownload} />
          )
        }
      </Header>
      {!!breakdownData?.length && (
        <ContentContainer>
          {breakdownData.map((item, index) => (
            <Row key={item.title} 
              style={{ 
                 flexDirection: orientation === "horizontal" ? "row" : "column" ,
                 alignItems: "start",
                 justifyContent: orientation === "horizontal" ? "space-between" : "start",
                 gap: orientation === "horizontal" ? "1rem" : "0"
                }}>
              <StatsContainer
                orientation={orientation}
                isDescriptionRequired={isDescriptionRequired}
              >
                <StatsCard
                  icon={item.icon}
                  title={item.title}
                  value={item.value}
                  actualValue={item.actualValue}
                  subMetricValue={item.subMetricValue}
                  description={item.description}
                  key={index}
                  diffIcon={item.diffIcon || null}
                  iconHeight={config?.iconHeight}
                  iconWidth={config?.iconWidth}
                  titleAtTop
                  showActualValueOnHover={true}
                  infoText={item.infoText}
                  tooltipStyle={config?.tooltipStyle || {}}
                />
              </StatsContainer>
              <ChartContainer orientation={orientation}>
                <Chart options={item.chart} />
              </ChartContainer>
            </Row>
          ))}
        </ContentContainer>
      )}
      {!breakdownData?.length && (
        <WidgetEmptyState />
      )}
    </StatListWithChartWidgetContainer>
  );
};

export default StatListWithChartWidget;