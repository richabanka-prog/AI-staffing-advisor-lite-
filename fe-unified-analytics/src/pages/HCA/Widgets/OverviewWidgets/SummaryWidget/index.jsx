import React from "react";
import {
  Container,
  Header,
  Title,
  MoreInsights,
  Content,
  Column,
  Value,
  Label,
  MoreInsightsText,
} from "./styles";
import Icon from "../../../../../components/common/Icon";
import { HCA_TABS } from "../../../constants";

const SummaryWidget = ({ data, setSelectedTab }) => {
  const { title, columns, id } = data[0];

  const handleMoreInsights = () => {
    const tabs = HCA_TABS;
    const selectedTab = tabs.find((tab) => tab.key === id);
    setSelectedTab(selectedTab);
  };

  return (
    <Container>
      <Header>
        <Title>{title}</Title>
        <MoreInsights onClick={handleMoreInsights}>
          <MoreInsightsText>More insights</MoreInsightsText>
          <Icon name="blueLeft" />
        </MoreInsights>
      </Header>
      <Content>
        {columns.map((column, index) => (
          <Column key={index}>
            <Label>{column.key}</Label>
            <Value>{column.value}</Value>
          </Column>
        ))}
      </Content>
    </Container>
  );
};

export default SummaryWidget;
