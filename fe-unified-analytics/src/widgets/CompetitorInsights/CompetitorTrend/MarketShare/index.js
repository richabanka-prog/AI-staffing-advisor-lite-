
import React, { useMemo } from 'react';

import {
  ChartContainer,
  Description,
  Legend,
  LegendBullet,
  LegendsContainer,
  LegendText,
  MarketShareContainer,
  BarChartContainer
} from './styles';

import Chart from '../../../../components/common/Chart';
import PieChartWithLegendsWidget from '../../../common/PiechartWithLegendsWidget';
import WidgetEmptyState from '../../../../components/common/WidgetEmptyState';

import { constructChart, getDescription, getLegends, processMarketShareData } from './helpers';
import { CHART_TYPES } from '../helpers';
import BarChartWidget from '../../../common/BarChartWidget';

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

  const legends = getLegends(data, config)

  if (type === CHART_TYPES[0]) {
    return (
      <BarChartContainer>
        <Description>{getDescription(data, config)}</Description>
        <BarChartWidget
          data={processedData}
          config={{ ...config, chartHeight: config?.chartHeight?.comparison }}
          uiConfig={uiConfig}
        />
      </BarChartContainer>
    )
  }

  return (
    <MarketShareContainer>
      {/* {
        (!!chartOptions) && (
          <Description>{DESCRIPTION}</Description>
        )
      } */}
      {
        (!!chartOptions) && (
          <>
            <ChartContainer>
              <Chart options={chartOptions} />
            </ChartContainer>
            {/* {
              !!legends?.length && (
                <LegendsContainer>
                  {
                    legends.map(legend => (
                      <Legend key={legend.name}>
                        <LegendBullet color={legend.color} />
                        <LegendText>{legend.name}</LegendText>
                      </Legend>
                    ))
                  }
                </LegendsContainer>
              )
            } */}
          </>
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
