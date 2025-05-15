import React, { useState } from 'react';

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
  InfoContainer,
  Arrow
} from "./styles"

import DetailedInsights from '../../../components/common/DetailedInsights';
import Title from "../../../components/common/Title";
import Icon from "../../../components/common/Icon";
import { default as ScoreIndicator } from "../../../components/common/ScoreBanner"
import GaugeChart from '../../../components/common/GaugeChart';
import Loader from '../../../components/common/Loader';
import WidgetEmptyState from '../../../components/common/WidgetEmptyState';
import WidgetDownload from "../../../components/common/WidgetDownload";

import { getOptimisedScore, getJobCount, getOriginalScore } from './helpers';

const VIEW_MORE_DISABLED_TEXT =
  "Kindly choose a specific client to access detailed analytics. The Job quality details cannot be merged across multiple Mojo clients or instances.";

const JobQualityWidget = ({
  data,
  config,
  filters,
  uiConfig,
  isLoading = false,
  onDetailedInisights,
  onDownload
}) => {
  const [isInfoOpen, toggleInfo] = useState(false);

  const originalScore = getOriginalScore(data?.[0], config)
  const optimisedScore = getOptimisedScore(data?.[0], config)
  const originalLeft = (() => {
    const val = originalScore.split("%")[0]
    if (val >= 0 && val <= 50) return `calc(${val}% - 16px)`
    if (val >= 50 && val <= 85) return `calc(${val}% - 32px)`
    return `calc(${originalScore} - 58px)`
  })()
  const optimisedLeft = (() => {
    const val = optimisedScore.split("%")[0]
    if (val >= 0 && val <= 50) return `calc(${val}% - 16px)`
    if (val >= 50 && val <= 85) return `calc(${val}% - 32px)`
    return `calc(${optimisedScore} - 58px)`
  })()
  const jobCount = getJobCount(data?.[0], config)

  return (
    <JobQualityContainer>
      {
        config?.showTitle && (
          <HeaderContainer screenWidth={uiConfig?.width}>
            <Title text={config.title} />
            {
              (!!onDownload) && (
                <WidgetDownload onDownload={onDownload} />
              )
            }
          </HeaderContainer>
        )
      }
      {
        (config?.showSubtitle && !isLoading) && <ScoreTitle>Overall score</ScoreTitle>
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
          <WidgetEmptyState />
        )
      }
      {
        (!isLoading && !!data?.[0]) && (
          <>
            {
              !uiConfig?.width && (
                <ScoreBanner>
                  <IconContainer>
                    <Icon name="info" width="100%" />
                  </IconContainer>
                  <BannerText>{`Scores are derived from ${jobCount} sample data points`}</BannerText>
                </ScoreBanner>
              )
            }
            {
              !uiConfig?.width && (
                <>
                  <GaugeChart value={originalScore} width={uiConfig?.width} height={140} />
                  <ScoreComparisonBanner>
                    <Icon name="scoreProgressBar" width="100%" alt="Score scale" />
                    <Labels>
                      <LabelText>Low</LabelText>
                      <LabelText>High</LabelText>
                    </Labels>
                    <BannerText>{`Optimisation can increase your original score up to  ${optimisedScore} 🚀`}</BannerText>
                    <ScoreIndicator type="original" className="JobQuality__ScoreBanner-og" style={{ left: originalLeft }} />
                    <ScoreIndicator type="optimised" className="JobQuality__ScoreBanner-opt" style={{ left: optimisedLeft }} />
                  </ScoreComparisonBanner>
                </>
              )
            }
            <FooterContainer screenWidth={uiConfig?.width}>
              {
                !!uiConfig?.width && (
                  <>
                    <ScoreBanner>
                      <IconContainer>
                        <Icon name="info" width="100%" />
                      </IconContainer>
                      <BannerText>{`Scores are derived from ${jobCount} sample data points`}</BannerText>
                    </ScoreBanner>
                    <GaugeChart value={originalScore} width={uiConfig?.width} height={140} />
                    <ScoreComparisonBanner>
                      <Icon name="scoreProgressBar" width="100%" alt="Score scale" />
                      <Labels>
                        <LabelText>Low</LabelText>
                        <LabelText>High</LabelText>
                      </Labels>
                      <BannerText>{`Optimisation can increase your original score up to  ${optimisedScore} 🚀`}</BannerText>
                      <ScoreIndicator type="original" className="JobQuality__ScoreBanner-og" style={{ left: originalLeft }} />
                      <ScoreIndicator type="optimised" className="JobQuality__ScoreBanner-opt" style={{ left: optimisedLeft }} />
                    </ScoreComparisonBanner>
                  </>
                )
              }
              {
                config?.viewMore && !!data?.[0] && (
                  <Link
                    screenWidth={uiConfig?.width}
                    onMouseEnter={() => {
                      if (filters?.isViewMoreDisabled) {
                        toggleInfo(true);
                      }
                    }}
                    onMouseLeave={() => {
                      if (filters?.isViewMoreDisabled) {
                        toggleInfo(false);
                      }
                    }}
                    onClick={() => {
                      if (!filters?.isViewMoreDisabled) {
                        onDetailedInisights("jobQuality");
                      }
                    }}
                  >
                    {isInfoOpen && (
                      <>
                        <InfoContainer screenWidth={uiConfig?.width}>{VIEW_MORE_DISABLED_TEXT}</InfoContainer>
                        <Arrow />
                      </>
                    )}
                    <DetailedInsights disabled={filters?.isViewMoreDisabled} />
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
