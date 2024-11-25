
import React, { useMemo } from 'react';

import {
  ChartContainer,
  Description,
  Legend,
  LegendBullet,
  LegendsContainer,
  LegendText,
  RecruitementSpendContainer
} from './styles';

import Chart from '../../../../components/common/Chart';

import { constructChart, getLegends } from './helpers';

const DESCRIPTION = "This is an estimated recruitment spend calculated using: Number of Job Postings × Number of Clicks × Avg CPC."
const labels = ["Applies", "Hires"]

const RecruitementSpend = ({
  data,
  config,
  type,
  uiConfig
}) => {
  const chartOptions = useMemo(() => {
    return constructChart(data, config, labels, uiConfig, type);
  }, [data, config, uiConfig, type]);

  const legends = getLegends(labels, config)

  return (
    <RecruitementSpendContainer>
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
    </RecruitementSpendContainer>
  );
}

export default RecruitementSpend;
