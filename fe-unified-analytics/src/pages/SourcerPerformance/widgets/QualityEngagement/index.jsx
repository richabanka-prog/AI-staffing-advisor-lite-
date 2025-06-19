import React from 'react';

import {
  Container,
  MetricsContainer,
  MetricSection,
  MetricLabel,
  MetricContent,
  MetricHeader,
  MetricValue,
  Value,
  Change,
  Status,
  ProgressBar,
  Progress,
} from './styles';

import Title from '../../../../components/common/Title';
import Icon from '../../../../components/common/Icon';

const QualityEngagement = () => {
  return (
    <Container>
      <Title text="Quality and engagement" />
      <MetricsContainer>
        <MetricSection>
          <MetricLabel>Qualified pipeline ratio</MetricLabel>
          <MetricContent>
            <MetricHeader>
              <MetricValue>
                <Value>71%</Value>
                <Change>
                  <Icon name="greenUp" />
                  <span>2 from last month</span>
                </Change>
              </MetricValue>
              <Status color="#F57C00">Moderate</Status>
            </MetricHeader>
            <ProgressBar>
              <Progress width={71} color="#F57C00" />
            </ProgressBar>
          </MetricContent>
        </MetricSection>

        <MetricSection>
          <MetricLabel>Engagement score</MetricLabel>
          <MetricContent>
            <MetricHeader>
              <MetricValue>
                <Value>83</Value>
                <Change>
                  <Icon name="greenUp" />
                  <span>0.3% from last month</span>
                </Change>
              </MetricValue>
              <Status color="#388E3C">Good</Status>
            </MetricHeader>
            <ProgressBar>
              <Progress width={83} color="#388E3C" />
            </ProgressBar>
          </MetricContent>
        </MetricSection>
      </MetricsContainer>
    </Container>
  );
};

export default QualityEngagement;
