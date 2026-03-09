import React, { useMemo } from "react";

import {
  ContentContainer,
  Header,
  Row,
  StatListWithChartWidgetContainer,
  StatsContainer
} from "./styles";

import Chart from "../../../../../components/common/Chart";
import StatsCard from "../../../../../components/common/StatsCard";
import Title from "../../../../../components/common/Title";
import WidgetEmptyState from "../../../../../components/common/WidgetEmptyState";

import { parseData } from "./helpers";

const PerformanceOverviewWidget = ({
  data,
  config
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
      </Header>
      {!!breakdownData?.length && (
        <ContentContainer>
          {breakdownData.map((item, index) => (
            <Row key={item.title}>
              <StatsContainer
                orientation={orientation}
                isDescriptionRequired={isDescriptionRequired}
              >
                <StatsCard
                  icon={item.icon}
                  title={item.title}
                  value={item.value}
                  actualValue={item.actualValue}
                  description={item.description}
                  key={index}
                  diffIcon={item.diffIcon || null}
                  iconHeight={config?.iconHeight}
                  iconWidth={config?.iconWidth}
                  titleAtTop
                  showActualValueOnHover={true}
                />
              </StatsContainer>
              <Chart options={item.chart} />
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

export default PerformanceOverviewWidget;