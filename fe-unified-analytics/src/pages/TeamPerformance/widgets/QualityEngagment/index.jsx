import React, { useMemo, useState } from "react";

import {
  StatListWithIconWidgetContainer,
  Header,
  StatsContainer,
  StatCard,
  StatTitle,
  Value,
  Description,
  TitleContainer,
  InfoContainer,
  Arrow,
} from "./styles";

import Title from "../../../../components/common/Title";
import WidgetEmptyState from "../../../../components/common/WidgetEmptyState";
import Icon from "../../../../components/common/Icon";

const StatListWithIconWidget = ({ data }) => {
  const [isInfoHovering, toggleHovering] = useState("");

  const breakdownData = useMemo(() => {
    return Object.entries(data.summary).map(([key, value]) => {
      return {
        title: value.title,
        value: value.value,
        icon: value.icon,
        diff: value.diff,
        description: `${value.diff} from last month`,
        diffIcon: value.diff > 0 ? "greenUp" : "redDown",
        tooltip: value.tooltip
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
            <StatCard>
              <TitleContainer>
                <StatTitle>{item.title}</StatTitle>
                <Icon
                  name="info"
                  style={{ marginTop: "0.2rem", cursor: "pointer" }}
                  onMouseEnter={() => toggleHovering(item.title)}
                  onMouseLeave={() => toggleHovering("")}
                />
                {isInfoHovering === item.title && (
                  <>
                    <InfoContainer>
                      {item.tooltip}
                    </InfoContainer>
                    {/* <Arrow /> */}
                  </>
                )}
              </TitleContainer>
              <Value>{item.value}</Value>
              <Description>
                <Icon name={item.diffIcon} />
                {"  "}
                {item.description}
              </Description>
            </StatCard>
          ))}
        </StatsContainer>
      )}
      {!breakdownData?.length && <WidgetEmptyState />}
    </StatListWithIconWidgetContainer>
  );
};

export default StatListWithIconWidget;
