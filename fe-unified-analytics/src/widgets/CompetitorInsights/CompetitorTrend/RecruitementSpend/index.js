
import React, { useMemo } from 'react';

import {
  ChartContainer,
  Description,
  RecruitementSpendContainer
} from './styles';

import Chart from '../../../../components/common/Chart';
import WidgetEmptyState from '../../../../components/common/WidgetEmptyState';

import { constructChart } from './helpers';

const RecruitementSpend = ({
  data,
  config,
  type,
  description,
  uiConfig
}) => {
  const chartOptions = useMemo(() => {
    return constructChart({ data, config, uiConfig, type });
  }, [data, config, uiConfig, type]);

  return (
    <RecruitementSpendContainer>
      {
        (!!description && !!chartOptions) && (
          <Description>{description}</Description>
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
