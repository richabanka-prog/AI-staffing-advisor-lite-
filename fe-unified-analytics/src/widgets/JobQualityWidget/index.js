import React, { useMemo } from 'react';
import Highcharts from "highcharts";
import HighchartsReact from "highcharts-react-official";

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
  OptimisationText,
  IconContainer,
  ScoreTitle,
} from "./styles"
import ScoreScale from "../../assets/icons/scoreProgressBar.svg"
import OgScore from "../../assets/icons/originalScore.svg"
import OptScore from "../../assets/icons/optimisedScore.svg"

import DetailedInsights from '../../components/common/DetailedInsights';
import Title from "../../components/common/Title";
import EmptyText from "../../components/common/EmptyText";
import Icon from "../../components/common/Icon";
import Guage from './Guage';
import { default as ScoreIndicator } from "../../pages/JobQuality/ScoreBanner"

import { onViewMore } from '../../Filters';
import { DASHBOARD_MAP } from '../../constants/AppConstants';
import { getOptimisedScore, getJobCount, getOriginalScore } from './helpers';

const JobQualityWidget = ({
  data,
  config,
  uiConfig
}) => {
  const chartData = useMemo(() => {
    if (!!data?.length && !!config) {
    }

    return {};
  }, [data, config?.dateKey, uiConfig]);

  return (
    <JobQualityContainer>
      {
        config?.showTitle && (
          <HeaderContainer screenWidth={uiConfig?.width}>
            <Title text={config.title} />
          </HeaderContainer>
        )
      }
      <ScoreBanner>
        <IconContainer>
          <Icon name="info" width="100%" />
        </IconContainer>
        <BannerText>{`Scores are derived from ${getJobCount(data?.[0], config)} sample data points`}</BannerText>
      </ScoreBanner>
      <ScoreTitle>Overall score</ScoreTitle>
      <Guage value={getOriginalScore(data?.[0], config)} />
      <ScoreComparisonBanner>
        <img src={ScoreScale} width="100%" />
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
          config?.viewMore && !!chartData && (
            <Link
              screenWidth={uiConfig?.width}
              onClick={() => {
                onViewMore(DASHBOARD_MAP.sourceWise.dashboardKey);
              }}
            >
              <DetailedInsights />
            </Link>
          )
        }
      </FooterContainer>
    </JobQualityContainer>
  );
}

export default JobQualityWidget;
