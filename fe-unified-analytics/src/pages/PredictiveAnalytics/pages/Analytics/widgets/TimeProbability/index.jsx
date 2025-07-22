import React, { useMemo } from "react";

import {
  TimeProbabilityWidgetContainer,
  Header,
  StatsContainer,
  Insight,
} from "./styles";

import Title from "../../../../../../components/common/Title";
import Card from "./Card";
import WidgetEmptyState from "../../../../../../components/common/WidgetEmptyState";

const TimeProbability = ({ data }) => {
  const breakdownData = useMemo(() => {
    return data.data.map((item) => {
      return {
        title: item.title,
        value: item.value,
        icon: item.icon,
        change: item.change,
        changeIcon: item.changeIcon,
      }
    })
  }, [data])

  const orientation = "vertical";

  return (
    <TimeProbabilityWidgetContainer isEmpty={!breakdownData?.length}>
      <Header>
        <Title text="Time & Probability" />
      </Header>
      {!!breakdownData?.length && (
        <StatsContainer
          orientation={orientation}
        >
          {breakdownData.map((item, index) => (
            <Card
              key={index}
              icon={item.icon}
              title={item.title}
              value={item.value}
              iconHeight={24}
              iconWidth={24}
              change={item.change}
              changeIcon={item.changeIcon}
            />
          ))}
          <Insight>{data.insight}</Insight>
        </StatsContainer>
      )}
      {!breakdownData?.length && <WidgetEmptyState />}
    </TimeProbabilityWidgetContainer>
  );
};

export default TimeProbability;