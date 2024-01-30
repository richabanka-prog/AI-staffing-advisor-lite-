import React from 'react';

import {
  JobQualityContainer,
  HeaderContainer,
  FooterContainer,
  Link,
  ScoreBanner,
  BannerText,
  ScoreComparisonBanner,
  Labels,
  LabelText,
  EmptyContainer,
  IconContainer,
  ScoreTitle,
} from "./styles"
import ScoreScale from "../../assets/icons/scoreProgressBar.svg"

import DetailedInsights from '../../components/common/DetailedInsights';
import Title from "../../components/common/Title";
import EmptyText from "../../components/common/EmptyText";
import Icon from "../../components/common/Icon";
import { default as ScoreIndicator } from "../../components/common/ScoreBanner"
import GaugeChart from '../../components/common/GaugeChart';
import Loader from '../../components/common/Loader';

import { getOptimisedScore, getJobCount, getOriginalScore } from './helpers';

const JobQualityWidget = ({
  data,
  config,
  uiConfig,
  isLoading = false,
  onViewMore
}) => {
  return (
    <JobQualityContainer>
      {
        config?.showTitle && (
          <HeaderContainer screenWidth={uiConfig?.width}>
            <Title text={config.title} />
          </HeaderContainer>
        )
      }
      {
        isLoading && (
          <EmptyContainer>
            <Loader />
          </EmptyContainer>
        )
      }
      {
        (!isLoading && !data?.[0]) && (
          <EmptyContainer>
            <EmptyText />
          </EmptyContainer>
        )
      }
      {
        (!isLoading && !!data?.[0]) && (
          <>
            <ScoreBanner>
              <IconContainer>
                <Icon name="info" width="100%" />
              </IconContainer>
              <BannerText>{`Scores are derived from ${getJobCount(data?.[0], config)} sample data points`}</BannerText>
            </ScoreBanner>
            <ScoreTitle>Overall score</ScoreTitle>
            <GaugeChart value={getOriginalScore(data?.[0], config)} />
            <ScoreComparisonBanner>
              <img src={ScoreScale} width="100%" alt="Score scale" />
              <Labels>
                <LabelText>Low</LabelText>
                <LabelText>High</LabelText>
              </Labels>
              <BannerText>{`Optimisation can increase your original score up to  ${getOptimisedScore(data?.[0], config)} 🚀`}</BannerText>
              <ScoreIndicator type="original" className="JobQuality__ScoreBanner-og" style={{ left: getOriginalScore(data?.[0], config) }} />
              <ScoreIndicator type="optimised" className="JobQuality__ScoreBanner-opt" style={{ left: getOptimisedScore(data?.[0], config) }} />
            </ScoreComparisonBanner>
            <FooterContainer screenWidth={uiConfig?.width}>
              {
                config?.viewMore && !!data?.[0] && (
                  <Link
                    screenWidth={uiConfig?.width}
                    onClick={() => {
                      onViewMore();
                    }}
                  >
                    <DetailedInsights />
                  </Link>
                )
              }
            </FooterContainer>
          </>
        )
      }
    </JobQualityContainer>
  );
}

export default JobQualityWidget;
