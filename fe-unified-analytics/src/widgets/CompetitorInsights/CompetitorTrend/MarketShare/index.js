
import React, { useMemo } from 'react';

import {
  ChartContainer,
  Description,
  Legend,
  LegendBullet,
  LegendsContainer,
  LegendText,
  MarketShareContainer
} from './styles';

import Chart from '../../../../components/common/Chart';
import PieChartWithLegendsWidget from '../../../common/PiechartWithLegendsWidget';
import WidgetEmptyState from '../../../../components/common/WidgetEmptyState';

import { constructChart, getLegends, processMarketShareData } from './helpers';
import { CHART_TYPES } from '../helpers';

const DESCRIPTION = "This is an estimated recruitment spend calculated using: Number of Job Postings × Number of Clicks × Avg CPC."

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
      <PieChartWithLegendsWidget
        data={processedData}
        config={{ ...config, showTitle: false }}
        uiConfig={uiConfig}
      />
    )
  }

  return (
    <MarketShareContainer>
      <Description>{DESCRIPTION}</Description>
      {
        (!!chartOptions) && (
          <>
            <ChartContainer>
              <Chart options={chartOptions} />
            </ChartContainer>
            {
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
            }
          </>
        )
      }
      {
        !chartOptions?.length && (
          <WidgetEmptyState />
        )
      }
    </MarketShareContainer>
  );
}

export default MarketShare;
