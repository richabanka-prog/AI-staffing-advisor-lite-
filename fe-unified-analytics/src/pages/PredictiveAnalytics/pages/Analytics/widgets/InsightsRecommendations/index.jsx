import React, { useState, useMemo } from 'react';
import {
  Container,
  Header,
  TabsRow,
  Tab,
  CardList,
  Card,
  CardIcon,
  CardContent,
  CardTitle,
  CardDescription,
  CardTag,
  InfoContainer,
} from './styles';

import Icon from '../../../../../../components/common/Icon';
import Title from '../../../../../../components/common/Title';

const ICON_MAP = {
  "Critical": "critical",
  "Conversion drop": "trend-down-yellow",
  "Quick wins": "check-circle",
  "Proactive": "proactive",
}

const InsightsRecommendations = ({
  data,
  onDetailedInsights
}) => {
  const [selectedTab, setSelectedTab] = useState('All');

  const tabs = useMemo(() => {
    const all = {
      label: "All",
      key: "All",
      count: data.length
    }
    const others = []
    data.forEach(insight => {
      const tag = insight.tags
      if (!others.some(other => other.label === tag)) {
        others.push({ label: tag, key: tag, count: 1 })
      } else {
        others.find(other => other.label === tag).count++
      }
    })
    return [all, ...others]
  }, [data])

  const filteredInsights = useMemo(() => {
    if (selectedTab === "All") return data
    return data.filter(insight => insight.tags.includes(selectedTab))
  }, [data, selectedTab])

  return (
    <Container>
      <Header>
        <Title text="Insights and Recommendations" />
        <InfoContainer>
          <Icon name="ai" />
          <span>Powered by AI</span>
        </InfoContainer>
      </Header>
      <TabsRow>
        {tabs.map(tab => (
          <Tab
            key={tab.key}
            selected={selectedTab === tab.key}
            onClick={() => setSelectedTab(tab.key)}
          >
            {tab.label}
            {tab.count && <span className="tab-count">{` (${tab.count})`}</span>}
          </Tab>
        ))}
      </TabsRow>
      <CardList>
        {filteredInsights.map((insight, idx) => (
          <Card key={idx}>
            <CardIcon type={insight.tags}>
              <Icon name={ICON_MAP[insight.tags]} />
            </CardIcon>
            <CardContent onClick={() => onDetailedInsights(insight)}>
              <CardTitle>{insight.title}</CardTitle>
              <CardDescription>{insight.description}</CardDescription>
              <CardTag color={insight.tags}>{insight.tags}</CardTag>
            </CardContent>
            <Icon name="arrow-right" />
          </Card>
        ))}
      </CardList>
    </Container>
  );
};

export default InsightsRecommendations;
