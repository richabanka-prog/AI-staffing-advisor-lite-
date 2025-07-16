import React, { useState } from 'react';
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

import Icon from '../../../../components/common/Icon';
import Title from '../../../../components/common/Title';

const TABS = [
  { key: 'all', label: 'All', count: 12 },
  { key: 'critical', label: 'Critical' },
  { key: 'conversion', label: 'Conversion drop' },
  { key: 'quick', label: 'Quick wins' },
  { key: 'proactive', label: 'Proactive' },
];

const CARDS = [
  {
    type: 'critical',
    icon: 'critical',
    title: '678 jobs require immediate intervention due to high risk scores',
    description: '156 high risk positions need restructuring or closure within 48 hours to prevent position closures.',
    tag: 'Critical',
    tagColor: 'red',
  },
  {
    type: 'conversion',
    icon: 'trend-down-yellow',
    title: 'Manufacturing conversion rates dropped 15% this month',
    description: 'Fill probability decreased from 3.2% to 2.7% across 485 manufacturing positions, requiring immediate optimization.',
    tag: 'Conversion drop',
    tagColor: 'orange',
  },
  {
    type: 'quick',
    icon: 'check-circle',
    title: '12 high-probability positions identified for quick wins',
    description: 'Centralized Delivery & MSP Partnership positions show >4% fill probability and can be closed within 2 weeks.',
    tag: 'Quick wins',
    tagColor: 'green',
  },
  {
    type: 'critical',
    icon: 'critical',
    title: 'Average time-to-fill exceeds benchmark by 5.5 days',
    description: 'Current 23.5 days vs industry standard 18 days. Automation could reduce time-to-fill by 30%.',
    tag: 'Critical',
    tagColor: 'red',
  },
  {
    type: 'conversion',
    icon: 'trend-down-yellow',
    title: 'Manufacturing conversion rates dropped 15% this month',
    description: 'Fill probability decreased from 3.2% to 2.7% across 485 manufacturing positions, requiring immediate optimization.',
    tag: 'Conversion drop',
    tagColor: 'orange',
  },
];

const InsightsRecommendations = ({
  onDetailedInsights
}) => {
  const [selectedTab, setSelectedTab] = useState('all');

  const filteredCards = selectedTab === 'all'
    ? CARDS
    : CARDS.filter(card => card.type === selectedTab || card.tag.toLowerCase().replace(/ /g, '') === selectedTab);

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
        {TABS.map(tab => (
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
        {filteredCards.map((card, idx) => (
          <Card key={idx}>
            <CardIcon type={card.type}>
              <Icon name={card.icon} />
            </CardIcon>
            <CardContent onClick={() => onDetailedInsights(card)}>
              <CardTitle>{card.title}</CardTitle>
              <CardDescription>{card.description}</CardDescription>
              <CardTag color={card.tagColor}>{card.tag}</CardTag>
            </CardContent>
            <Icon name="arrow-right" />
          </Card>
        ))}
      </CardList>
    </Container>
  );
};

export default InsightsRecommendations;
