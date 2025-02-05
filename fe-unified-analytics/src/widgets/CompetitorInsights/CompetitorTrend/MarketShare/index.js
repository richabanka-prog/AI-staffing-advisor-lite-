
import React, { useMemo } from 'react';

import {
  ChartContainer,
  Description,
  MarketShareContainer,
} from './styles';

import Chart from '../../../../components/common/Chart';
import WidgetEmptyState from '../../../../components/common/WidgetEmptyState';

import { constructChart, getDescription } from './helpers';

const MarketShare = ({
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
    <MarketShareContainer>
      {
        (showDescription && !!chartOptions) && (
          <Description>{getDescription(data, config)}</Description>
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
    </MarketShareContainer>
  );
}

export default MarketShare;
