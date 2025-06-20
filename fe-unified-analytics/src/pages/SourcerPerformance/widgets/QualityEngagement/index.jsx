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

const QualityEngagement = ({ data }) => {
  return (
    <Container>
      <Title text="Quality and engagement" />
      <MetricsContainer>
        <MetricSection>
          <MetricLabel>Qualified pipeline ratio</MetricLabel>
          <MetricContent>
            <MetricHeader>
              <MetricValue>
                <Value>{data.qualified_pipeline_ratio.current_month}%</Value>
                <Change>
                  <Icon name={data.qualified_pipeline_ratio.last_month_delta > 0 ? "greenUp" : "redDown"} />
                  <span>{Math.abs(data.qualified_pipeline_ratio.last_month_delta)} from last month</span>
                </Change>
              </MetricValue>
              <Status color="#F57C00">{data.qualified_pipeline_ratio.remarks}</Status>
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
                <Value>{data.engagement_score.current_month}</Value>
                <Change>
                  <Icon name={data.engagement_score.last_month_delta > 0 ? "greenUp" : "redDown"} />
                  <span>{Math.abs(data.engagement_score.last_month_delta)} from last month</span>
                </Change>
              </MetricValue>
              <Status color="#388E3C">{data.engagement_score.remarks}</Status>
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
