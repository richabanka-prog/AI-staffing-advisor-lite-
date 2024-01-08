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
  IconContainer
} from "./styles"
import ScoreScale from "../../assets/icons/scoreProgressBar.svg"

import DetailedInsights from '../../components/common/DetailedInsights';
import Title from "../../components/common/Title";
import EmptyText from "../../components/common/EmptyText";
import Icon from "../../components/common/Icon";
import Guage from './Guage';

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
      // const metrics = parseMetrics(
      //   data,
      //   filter.targetKey,
      //   filter.valueKey,
      //   config?.dateKey
      // );
      // const currencyKey = getCurrencyKey(data);
      // const options = constructChartOptions(
      //   metrics,
      //   currencyKey,
      //   filter.display,
      //   uiConfig
      // );
      // const legends = metrics.map((metric) => ({
      //   name: metric.source,
      //   color: metric.color,
      // }));
      // return { options, legends, metrics };
    }

    return {};
  }, [data, config?.dateKey, uiConfig]);

  return (
    <JobQualityContainer>
      <HeaderContainer screenWidth={uiConfig?.width}>
        {
          config?.showTitle && <Title text={config.title} />
        }
      </HeaderContainer>
      <ScoreBanner>
        <IconContainer>
          <Icon name="info" width="100%" />
        </IconContainer>
        <BannerText>{`Scores are derived from ${getJobCount(data, config)} sample data points`}</BannerText>
      </ScoreBanner>
      <Guage value={getOriginalScore(data, config)} />
      <ScoreComparisonBanner>
        <img src={ScoreScale} width="100%" />
        <Labels>
          <LabelText>Low</LabelText>
          <LabelText>High</LabelText>
        </Labels>
        <BannerText>{`Optimisation can increase your original score up to  ${getOptimisedScore(data, config)} 🚀`}</BannerText>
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
