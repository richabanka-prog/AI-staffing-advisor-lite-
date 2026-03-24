import React from "react";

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
} from "./styles";

import Title from "../../../../components/common/Title";
import Icon from "../../../../components/common/Icon";

const MissedOpportunities = ({ data }) => {
  return (
    <Container>
      <Title text="Missed talent pool opportunities" />

      <InfoContainer>
        <MetricsContainer>
          <MetricGroup>
            <MetricValue>{data.candidates_sourced_externally} candidates</MetricValue>
            <MetricLabel>Sourced externally</MetricLabel>
          </MetricGroup>

          <MetricGroup>
            <MetricValue>
              ${data.estimated_wasted_spend}
              <Icon name="lightbulb" />
            </MetricValue>
            <MetricLabel>Estimated wasted spend</MetricLabel>
          </MetricGroup>

          <MetricGroup>
            <MetricValue>{data.avg_time_lost_per_role_days} days</MetricValue>
            <MetricLabel>Avg. time lost per role</MetricLabel>
          </MetricGroup>
        </MetricsContainer>

        <InfoBox>
          <Icon name="lightbulb" />
          <span>
            <b>${data.estimated_wasted_spend_to_hires}</b> was spent on 2 campaigns,{" "}
            <b>${data.estimated_wasted_spend_to_agency_fees}</b> on agency fees for 2 hires with
            matching profiles in the talent pool.
          </span>
        </InfoBox>

        <InsightBox>
          <Icon name="ai" />
          <InsightText>{data.insight}</InsightText>
        </InsightBox>
      </InfoContainer>
    </Container>
  );
};

export default MissedOpportunities;
