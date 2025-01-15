
import React, { useMemo } from 'react';

import {
  ChartContainer,
  Description,
  RecruitementSpendContainer
} from './styles';

import Chart from '../../../../components/common/Chart';
import WidgetEmptyState from '../../../../components/common/WidgetEmptyState';

import { constructChart } from './helpers';

const DESCRIPTION = "This is an estimated recruitment spend calculated using: Number of Job Postings × Number of Clicks × Avg CPC."

const RecruitementSpend = ({
  data,
  config,
  type,
  showDescription = true,
  uiConfig
}) => {
  const chartOptions = useMemo(() => {
    return constructChart({ data, config, uiConfig, type });
  }, [data, config, uiConfig, type]);

  return (
    <RecruitementSpendContainer>
      {
        (showDescription && !!chartOptions) && (
          <Description>{DESCRIPTION}</Description>
        )
      }
      {
        (!!chartOptions) && (
          <ChartContainer>
            <Chart options={chartOptions} />
          </ChartContainer>
        )
      }
      {
        (!chartOptions) && (
          <WidgetEmptyState />
        )
      }
    </RecruitementSpendContainer>
  );
}

export default RecruitementSpend;
