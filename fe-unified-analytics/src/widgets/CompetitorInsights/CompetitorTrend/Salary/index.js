
import React, { useMemo } from 'react';

import {
  ChartContainer,
  Description,
  Legend,
  LegendBullet,
  LegendsContainer,
  LegendText,
  SalaryContainer
} from './styles';

import Chart from '../../../../components/common/Chart';
import PieChartWithLegendsWidget from '../../../common/PiechartWithLegendsWidget';

import { constructChart, getLegends } from './helpers';
import { CHART_TYPES } from '../helpers';

const DESCRIPTION = "This is an estimated recruitment spend calculated using: Number of Job Postings × Number of Clicks × Avg CPC."
const labels = ["Applies", "Hires"]

const Salary = ({
  data,
  config,
  type,
  uiConfig
}) => {
  const chartOptions = useMemo(() => {
    return constructChart(data, config, labels, uiConfig, type);
  }, [data, config, uiConfig, type]);

  const legends = getLegends(labels, config)

  if (type === CHART_TYPES[0]) {
    return (
      <PieChartWithLegendsWidget
        data={data}
        config={{ ...config, showTitle: false }}
        uiConfig={uiConfig}
      />
    )
  }

  return (
    <SalaryContainer>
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
    </SalaryContainer>
  );
}

export default Salary;
