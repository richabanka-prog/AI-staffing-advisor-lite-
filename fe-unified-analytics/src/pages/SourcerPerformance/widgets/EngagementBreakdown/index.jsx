import React from 'react';
import {
  Container,
  MetricsContainer,
  MetricRow,
  IconWrapper,
  MetricContent,
  Value,
  Label,
  MetricDetails,
  ProgressBar,
  Progress,
} from './styles';

import Icon from '../../../../components/common/Icon';
import Title from '../../../../components/common/Title';

const EngagementBreakdown = () => {
  const metrics = [
    {
      icon: 'CRM__applyToHire',
      value: '83',
      label: 'Engagement score',
    },
    {
      icon: 'CRM__email',
      value: '27',
      label: 'Email/SMS sent',
    },
    {
      icon: 'CRM__outreachToApply',
      value: '16',
      label: 'Open rate',
      percentage: '59',
      progress: 59,
    },
    {
      icon: 'send',
      value: '9',
      label: 'Response rate',
      percentage: '33',
      progress: 33,
    },
  ];

  return (
    <Container>
      <Title text="My Engagement breakdown" />
      <MetricsContainer>
        {metrics.map((metric, index) => (
          <MetricRow key={index}>
            <IconWrapper>
              <Icon name={metric.icon} style={{ filter: index == 3 ? 'invert(1)' : 'none' }} height={18} width={18} />
            </IconWrapper>
            <MetricContent hasProgress={!!metric.progress}>
              <Value>{metric.value}</Value>
              <MetricDetails>
                <Label>{metric.label}</Label>
                {metric.percentage && (
                  <Label>{metric.percentage}%</Label>
                )}
              </MetricDetails>
              {metric.progress && (
                <ProgressBar>
                  <Progress value={metric.progress} />
                </ProgressBar>
              )}
            </MetricContent>
          </MetricRow>
        ))}
      </MetricsContainer>
    </Container>
  );
};

export default EngagementBreakdown;
