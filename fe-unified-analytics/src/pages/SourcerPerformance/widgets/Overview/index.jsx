import React, { useMemo } from "react";

import {
  OverviewWidgetContainer,
  Header,
  Body,
  StatsContainer,
  Stat,
  StatDescription,
  StatTitle,
  StatValue,
  Label,
  EmptyData,
  CalulatedInfo,
  Description,
} from "./styles";

import Icon from "../../../../components/common/Icon";
import Title from "../../../../components/common/Title";

const OverviewWidget = ({ data }) => {
  const parsedData = useMemo(() => {
    return Object.entries(data).map(([key, value]) => {
      return {
        title: value.title,
        value: value.current_month,
        icon: value.icon,
        diff: value.diff,
      };
    });
  }, [data]);

  return (
    <OverviewWidgetContainer>
      <Header>
        <Title text="Sourcing performance vs goal" />
      </Header>
      <Body>
        <StatsContainer>
          {parsedData.map((item) => (
            <Stat key={item.title}>
              <StatDescription>
                <Icon name={item.icon} />
                <StatTitle>
                  <Label>{item.title}</Label>
                  <CalulatedInfo>
                    <Icon
                      name={
                        item?.title === "Time to source"
                          ? "greenDown"
                          : item.diff > 0
                            ? "greenUp"
                            : "redDown"
                      }
                    />
                    <Description>{`${Math.abs(item.diff)} ${item?.title === "Time to source" ? " days " : ""} from last month`}</Description>
                  </CalulatedInfo>
                </StatTitle>
              </StatDescription>
              <StatValue>{item?.value || <EmptyData>No data</EmptyData>}</StatValue>
            </Stat>
          ))}
        </StatsContainer>
      </Body>
    </OverviewWidgetContainer>
  );
};

export default OverviewWidget;
