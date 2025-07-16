import React from 'react';
import {
  SummaryContainer,
  TopRow,
  TopCol,
  TopLabel,
  TopValue,
  Section,
  SectionTitle,
  SectionText,
  List,
  RecommendationsSection,
  RecommendationsTitle,
  RecommendationCard,
  RecommendationIcon,
  RecommendationContent,
  RecommendationTitle,
  RecommendationText,
  TextContainer,
  SectionContent,
} from './styles';
import Icon from '../../../../components/common/Icon';

const recommendations = [
  {
    icon: 'ai',
    title: 'Emergency Triage and Prioritization',
    text: 'Immediately categorize all 678 positions into Save (top 200), Restructure (300), and Close (178) based on client priority and fill probability.',
  },
  {
    icon: 'ai',
    title: 'Rapid Recruiter Reallocation',
    text: 'Redistribute workload by moving 40% of high-risk positions from overloaded recruiters (15+ jobs) to available team members.',
  },
  {
    icon: 'ai',
    title: 'Client Emergency Meetings',
    text: 'Schedule immediate calls with 47 affected clients to discuss position modifications, timeline adjustments, or strategic closures.',
  },
];

const Summary = () => {
  return (
    <SummaryContainer>
      <TopRow>
        <TopCol>
          <Icon name="building" />
          <TextContainer>
            <TopLabel>Client</TopLabel>
            <TopValue>47 Active Clients Affected</TopValue>
          </TextContainer>
        </TopCol>
        <span style={{ width: '1px', height: '50%', background: '#E2E8F0' }} />
        <TopCol>
          <Icon name="building" />
          <TextContainer>
            <TopLabel>Job group</TopLabel>
            <TopValue>Technology, Manufacturing, Healthcare, Admin</TopValue>
          </TextContainer>
        </TopCol>
      </TopRow>
      <Section>
        <SectionContent>
          <SectionTitle>What happened:</SectionTitle>
          <SectionText>
            AI risk assessment algorithm has flagged 678 positions with risk scores above 7.5/10 based on multiple failure indicators including extended open periods (avg 35+ days), minimal candidate pipeline movement, recruiter capacity constraints, and client feedback delays.
          </SectionText>
        </SectionContent>
        <SectionContent>
          <SectionTitle>Why it happened:</SectionTitle>
          <SectionText>Perfect storm of factors:</SectionText>
          <List>
            <li>Market talent shortage in key skill areas</li>
            <li>23% of positions have below-market compensation</li>
            <li>Top recruiters are handling 15+ high-complexity roles simultaneously</li>
            <li>Client decision-making delays averaging 8+ days post-interview</li>
            <li>Sourcing channels underperforming in competitive markets.</li>
          </List>
        </SectionContent>
      </Section>
      <RecommendationsSection>
        <RecommendationsTitle>Recommendations</RecommendationsTitle>
        {recommendations.map((rec, idx) => (
          <RecommendationCard key={idx}>
            <RecommendationIcon><Icon name={rec.icon} /></RecommendationIcon>
            <RecommendationContent>
              <RecommendationTitle>{rec.title}</RecommendationTitle>
              <RecommendationText>{rec.text}</RecommendationText>
            </RecommendationContent>
          </RecommendationCard>
        ))}
      </RecommendationsSection>
    </SummaryContainer>
  );
};

export default Summary;