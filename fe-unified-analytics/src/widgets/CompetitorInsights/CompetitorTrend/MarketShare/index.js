
import React, { useMemo } from 'react';

import {
  ChartContainer,
  Description,
  MarketShareContainer,
  BarChartContainer
} from './styles';

import Chart from '../../../../components/common/Chart';
import WidgetEmptyState from '../../../../components/common/WidgetEmptyState';
import BarChartWidget from '../../../common/BarChartWidget';

import { constructChart, getDescription, processMarketShareData } from './helpers';
import { CHART_TYPES } from '../helpers';

const MarketShare = ({
  data,
  config,
  type,
  uiConfig
}) => {
  const processedData = useMemo(() => {
    return processMarketShareData(data, config, type)
  }, [data, config, type])

  const chartOptions = useMemo(() => {
    if (type === CHART_TYPES[0]) return null
    return constructChart({ data: processedData, config, uiConfig, type });
  }, [processedData, config, uiConfig, type]);

  if (type === CHART_TYPES[0]) {
    return (
      <BarChartContainer>
        <Description>{getDescription(data, config)}</Description>
        <BarChartWidget
          data={processedData}
          config={{ ...config, chartHeight: config?.chartHeight?.comparison, chartHeightMobile: config?.chartHeightMobile?.comparison }}
          uiConfig={uiConfig}
        />
      </BarChartContainer>
    )
  }

  return (
    <MarketShareContainer>
      {
        (!!chartOptions) && (
          <ChartContainer>
            <Chart options={chartOptions} />
          </ChartContainer>
        )
      }
      {
        !chartOptions && (
          <WidgetEmptyState />
        )
      }
    </MarketShareContainer>
  );
}

export default MarketShare;
