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

const Summary = ({ data }) => {
  return (
    <SummaryContainer>
      <TopRow>
        <TopCol>
          <Icon name="building" />
          <TextContainer>
            <TopLabel>Clients</TopLabel>
            <TopValue>{Object.keys(data.client_order_map).length} Active Clients Affected</TopValue>
          </TextContainer>
        </TopCol>
        <span style={{ width: '1px', height: '50%', background: '#E2E8F0' }} />
        <TopCol>
          <Icon name="building" />
          <TextContainer>
            <TopLabel>Job category</TopLabel>
            <TopValue>{data.job_categories_affected.length} Job categories affected</TopValue>
          </TextContainer>
        </TopCol>
      </TopRow>
      <Section>
        <SectionContent>
          <SectionTitle>What happened:</SectionTitle>
          <SectionText>{data.what_happened}</SectionText>
        </SectionContent>
        <SectionContent>
          <SectionTitle>Why it happened:</SectionTitle>
          <SectionText>Perfect storm of factors:</SectionText>
          <List>
            {
              data.why_happened.map((item, idx) => (
                <li key={idx}>{item}</li>
              ))
            }
          </List>
        </SectionContent>
      </Section>
      <RecommendationsSection>
        <RecommendationsTitle>Recommendations</RecommendationsTitle>
        {data.recommendations.actions.map((rec, idx) => (
          <RecommendationCard key={idx}>
            <RecommendationIcon><Icon name="ai" /></RecommendationIcon>
            <RecommendationContent>
              <RecommendationTitle>{rec}</RecommendationTitle>
              {/* <RecommendationText>{rec.text}</RecommendationText> */}
            </RecommendationContent>
          </RecommendationCard>
        ))}
      </RecommendationsSection>
      <RecommendationsSection>
        <RecommendationsTitle>Expected outcome</RecommendationsTitle>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <RecommendationIcon><Icon name="check-circle" /></RecommendationIcon>
          <RecommendationText>{data.recommendations.expected_outcome}</RecommendationText>
        </div>
      </RecommendationsSection>
    </SummaryContainer>
  );
};

export default Summary;