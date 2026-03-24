import React from "react";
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
} from "./styles";

import Icon from "../../../../components/common/Icon";
import Title from "../../../../components/common/Title";

const EngagementBreakdown = ({ data }) => {
  const metrics = [
    {
      icon: "CRM__applyToHire",
      value: data.summary.engagement_score,
      label: "Engagement score",
    },
    {
      icon: "CRM__email",
      value: data.summary.emails_sms_sent,
      label: "Email/SMS sent",
    },
    {
      icon: "CRM__outreachToApply",
      value: data.summary.open_rate,
      label: "Open rate",
      percentage: data.summary.open_rate,
      progress: data.summary.open_rate,
    },
    {
      icon: "send",
      value: data.summary.response_rate,
      label: "Response rate",
      percentage: data.summary.response_rate,
      progress: data.summary.response_rate,
    },
  ];

  return (
    <Container>
      <Title text="My Engagement breakdown" />
      <MetricsContainer>
        {metrics.map((metric, index) => (
          <MetricRow key={index}>
            <IconWrapper>
              <Icon
                name={metric.icon}
                style={{ filter: index == 3 ? "invert(0.3)" : "none" }}
                height={18}
                width={18}
              />
            </IconWrapper>
            <MetricContent hasProgress={!!metric.progress}>
              <Value>{metric.value}</Value>
              <MetricDetails>
                <Label>{metric.label}</Label>
                {metric.percentage && <Label>{metric.percentage}%</Label>}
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
