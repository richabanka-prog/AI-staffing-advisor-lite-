import React, { useMemo, useState } from 'react';

import {
  SupplyDemandWidgetContainer,
  Header,
  ContentContainer,
  StatsContainer,
  ChartContainer,
  Label,
} from "./styles"

import Chart from '../../../components/common/Chart';
import Title from '../../../components/common/Title';

import Stat from './Stat';
import { constructChartOptions } from './helpers';

const SupplyDemandWidget = ({
  data,
  config
}) => {
  const [isRatioChecked, toggleRatio] = useState(false);

  const chartOptions = useMemo(() => {
    return constructChartOptions(data, config, isRatioChecked)
  }, [data, config, isRatioChecked])

  return (
    <SupplyDemandWidgetContainer>
      <Header>
        {
          config?.showTitle && <Title text={config?.title || ""} />
        }
      </Header>
      <ContentContainer>
        <StatsContainer>
          <Stat
            icon="cpc"
            title="Supply"
            count={513}
            label="Profiles"
            diffIcon="greenUp"
            description="2% from last month"
          />
          <Stat
            icon="cpa"
            title="Demand"
            count={243}
            label="Job postings"
            diffIcon="greenUp"
            description="2% from last month"
          />
        </StatsContainer>
        <ChartContainer>
          {
            !!config?.plotRatio && !!chartOptions && !!data?.length && (
              <Label>
                <input
                  type="checkbox"
                  onChange={(e) => {
                    toggleRatio(e.target.checked);
                  }}
                />
                Plot Supply/Demand ratio
              </Label>
            )
          }
          {
            !!chartOptions && (
              <Chart options={chartOptions} />
            )
          }
        </ChartContainer>
      </ContentContainer>
    </SupplyDemandWidgetContainer>
  );
}

export default SupplyDemandWidget;
