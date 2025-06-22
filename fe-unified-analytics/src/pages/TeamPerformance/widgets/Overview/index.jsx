import React, { useMemo } from "react";

import {
  StatListWithIconWidgetContainer,
  Header,
  StatsContainer,
  Insight,
} from "./styles";

import Title from "../../../../components/common/Title";
import StatsCard from "./Card";
import WidgetEmptyState from "../../../../components/common/WidgetEmptyState";


const StatListWithIconWidget = ({ data }) => {
  const breakdownData = useMemo(() => {
    return Object.entries(data.summary).map(([key, value]) => {
      return {
        title: value.title,
        value: value.value,
        icon: value.icon,
      }
    })
  }, [data])

  const orientation = "vertical";

  return (
    <StatListWithIconWidgetContainer isEmpty={!breakdownData?.length}>
      <Header>
        <Title text="Overview" />
      </Header>
      {!!breakdownData?.length && (
        <StatsContainer
          orientation={orientation}
        >
          {breakdownData.map((item, index) => (
            <StatsCard
              icon={item.icon}
              title={item.title}
              value={item.value}
              key={index}
              iconHeight={24}
              iconWidth={24}
            />
          ))}
          <Insight>{data.insight}</Insight>
        </StatsContainer>
      )}
      {!breakdownData?.length && <WidgetEmptyState />}
    </StatListWithIconWidgetContainer>
  );
};

export default StatListWithIconWidget;
