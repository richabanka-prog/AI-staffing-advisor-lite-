import React, { useMemo } from "react";

import {
  StatListWithIconWidgetContainer,
  Header,
  StatsContainer,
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
        diff: value.diff,
        description: `${value.diff} from last month`,
        diffIcon: value.diff > 0 ? "greenUp" : "redDown"
      }
    })
  }, [data])

  const orientation = "vertical";

  return (
    <StatListWithIconWidgetContainer isEmpty={!breakdownData?.length}>
      <Header>
        <Title text="Quality and engagement" />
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
              description={item.description}
              diffIcon={item.diffIcon}
              key={index}
              iconHeight={24}
              iconWidth={24}
              titleAtTop={true}
            />
          ))}
        </StatsContainer>
      )}
      {!breakdownData?.length && <WidgetEmptyState />}
    </StatListWithIconWidgetContainer>
  );
};

export default StatListWithIconWidget;
