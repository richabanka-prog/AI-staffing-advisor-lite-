import React from 'react';

import {
  Container,
  MetricsContainer,
  MetricGroup,
  MetricValue,
  MetricLabel,
  InfoContainer,
  InfoBox,
  InsightBox,
  InsightText,
} from './styles';

import Title from '../../../../components/common/Title';
import Icon from '../../../../components/common/Icon';

const MissedOpportunities = () => {
  return (
    <Container>
      <Title text="Missed talent pool opportunities" />

      <InfoContainer>
        <MetricsContainer>
          <MetricGroup>
            <MetricValue>6 candidates</MetricValue>
            <MetricLabel>Sourced externally</MetricLabel>
          </MetricGroup>

          <MetricGroup>
            <MetricValue>
              $540
              <Icon name="lightbulb" />
            </MetricValue>
            <MetricLabel>Estimated wasted spend</MetricLabel>
          </MetricGroup>

          <MetricGroup>
            <MetricValue>2.1 days</MetricValue>
            <MetricLabel>Avg. time lost per role</MetricLabel>
          </MetricGroup>
        </MetricsContainer>

        <InfoBox>
          <Icon name="lightbulb" />
          <span>
            <b>$320</b> was spent on 2 campaigns <b>$220</b> on agency fees for 2 hires with matching profiles in the talent pool.
          </span>
        </InfoBox>

        <InsightBox>
          <Icon name="ai" />
          <InsightText>
            Indeed accounts for 29% of sourcing but delivers 40% higher hire rate than LinkedIn, shifting 15% of LinkedIn’s budget to Indeed could yield 12 more hires/month at 30% lower cost.
          </InsightText>
        </InsightBox>
      </InfoContainer>
    </Container>
  );
};

export default MissedOpportunities; 