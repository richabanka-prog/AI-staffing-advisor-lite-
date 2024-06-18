import React, { useMemo } from "react";

import {
  StatListWithChartWidgetContainer,
  Header,
  StatsContainer,
  ContentContainer,
  EmptyContainer,
  Row
} from "./styles";

import Title from "../../../components/common/Title";
import StatsCard from "../../../components/common/StatsCard";
import EmptyText from "../../../components/common/EmptyText";

import { parseData } from "./helpers";
import { constructChart } from "./helpers";
import Chart from "../../../components/common/Chart";

const StatListWithChartWidget = ({ data, config, uiConfig }) => {
  const breakdownData = useMemo(() => {
    return parseData(data, config);
  }, [data, config]);

  const chartOptions = useMemo(() => {
    return constructChart(data, config)
  }, [data, config])

  console.log({ chartOptions })
  const orientation = config?.orientation || "horizontal";

  const isDescriptionRequired = Boolean(
    config?.dataConfig?.[0]?.descriptionTargetKey
  );

  return (
    <StatListWithChartWidgetContainer>
      <Header>
        {!!config?.showTitle && <Title text={config?.title || ""} />}
      </Header>
      {!!breakdownData?.length && (
        <ContentContainer>
          {breakdownData.map((item, index) => (
            <Row>
              <StatsContainer
                orientation={orientation}
                isDescriptionRequired={isDescriptionRequired}
              >
                <StatsCard
                  icon={item.icon}
                  title={item.title}
                  value={item.value}
                  description={item.description}
                  key={index}
                  diffIcon={item.diffIcon || null}
                  iconHeight={config?.iconHeight}
                  iconWidth={config?.iconWidth}
                />
              </StatsContainer>
              <Chart options={chartOptions} />
            </Row>
          ))}
        </ContentContainer>
      )}
      {!breakdownData?.length && (
        <EmptyContainer>
          <EmptyText text="No data available" />
        </EmptyContainer>
      )}
    </StatListWithChartWidgetContainer>
  );
};

export default StatListWithChartWidget;
