import React, { useMemo } from 'react';
import Highcharts from "highcharts";
import HighchartsReact from "highcharts-react-official";

import {
  JobQualityContainer,
  HeaderContainer,
  FooterContainer,
  EmptyContainer,
  Link
} from "./styles"

import DetailedInsights from '../../components/common/DetailedInsights';
import Title from "../../components/common/Title";
import EmptyText from "../../components/common/EmptyText";

import { onViewMore } from '../../Filters';
import { DASHBOARD_MAP } from '../../constants/AppConstants';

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

    return null;
  }, [data, config?.dateKey, uiConfig]);

  return (
    <JobQualityContainer>
      <HeaderContainer screenWidth={uiConfig?.width}>
        {
          config?.showTitle && <Title text={config.title} />
        }
        <FooterContainer screenWidth={uiConfig?.width}>
          {
            config?.viewMore && !!chartData && !!data?.length && (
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
      </HeaderContainer>
      {
        !chartData && (
          <EmptyContainer>
            <EmptyText />
          </EmptyContainer>
        )
      }
      {
        !!chartData?.options && (
          <HighchartsReact highcharts={Highcharts} options={chartData.options} />
        )
      }
    </JobQualityContainer>
  );
}

export default JobQualityWidget;
