import React, { useState } from 'react';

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
  InfoContainer,
  TitleContainer,
} from './styles';

import Title from '../../../../components/common/Title';
import Icon from '../../../../components/common/Icon';

const QualityEngagement = ({ data }) => {
  const [isInfoHovering, toggleHovering] = useState("");

  return (
    <Container>
      <Title text="Quality and engagement" />
      <MetricsContainer>
        <MetricSection>
          <TitleContainer>
            <MetricLabel>Qualified pipeline ratio</MetricLabel>
            <Icon name="info"
              style={{ cursor: "pointer" }}
              onMouseEnter={() => toggleHovering("Qualified pipeline ratio")}
              onMouseLeave={() => toggleHovering("")}
            />
            {isInfoHovering === "Qualified pipeline ratio" && (
              <>
                <InfoContainer>
                  {data.qualified_pipeline_ratio.tooltip}
                </InfoContainer>
              </>
            )}
          </TitleContainer>
          <MetricContent>
            <MetricHeader>
              <MetricValue>
                <Value>{data.qualified_pipeline_ratio.value}</Value>
                <Change>
                  <Icon name={data.qualified_pipeline_ratio.diff > 0 ? "greenUp" : "redDown"} />
                  <span>{data.qualified_pipeline_ratio.diff} from last month</span>
                </Change>
              </MetricValue>
              <Status color="#F57C00">{data.qualified_pipeline_ratio.remarks}</Status>
            </MetricHeader>
            <ProgressBar>
              <Progress width={63} color="#F57C00" />
            </ProgressBar>
          </MetricContent>
        </MetricSection>

        <MetricSection>
          <TitleContainer>
            <MetricLabel>Engagement score</MetricLabel>
            <Icon name="info"
              style={{ cursor: "pointer" }}
              onMouseEnter={() => toggleHovering("Engagement score")}
              onMouseLeave={() => toggleHovering("")}
            />
            {isInfoHovering === "Engagement score" && (
              <>
                <InfoContainer>
                  {data.engagement_score.tooltip}
                </InfoContainer>
              </>
            )}
          </TitleContainer>
          <MetricContent>
            <MetricHeader>
              <MetricValue>
                <Value>{data.engagement_score.value}</Value>
                <Change>
                  <Icon name={data.engagement_score.diff > 0 ? "greenUp" : "redDown"} />
                  <span>{data.engagement_score.diff} from last month</span>
                </Change>
              </MetricValue>
              <Status color="#388E3C">{data.engagement_score.remarks}</Status>
            </MetricHeader>
            <ProgressBar>
              <Progress width={81} color="#388E3C" />
            </ProgressBar>
          </MetricContent>
        </MetricSection>
      </MetricsContainer>
    </Container>
  );
};

export default QualityEngagement;
