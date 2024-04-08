import React, { useMemo, useState } from 'react';

import {
  TrafficAndReachWidgetContainer,
  Header,
  ContentContainer,
  StatsContainer,
  ChartContainer
} from "./styles"

import Title from '../../../components/common/Title';
import Dropdown from '../../../components/common/Dropdown';
import StatsCard from '../../../components/common/StatsCard';
import { constructChart } from './helpers';
import Chart from '../../../components/common/Chart';

const LOCATIONS = [
  {
    name: "Unique visitors"
  },
  {
    name: "Mumbai"
  }
]

const TrafficAndReachWidget = ({
  data,
  config
}) => {
  const [selection, setSelection] = useState(null)

  const chartOptions = useMemo(() => {
    return constructChart(data, config)
  }, [data, config])

  return (
    <TrafficAndReachWidgetContainer>
      <Header>
        {
          config?.showTitle && <Title text={config?.title || ""} />
        }
        {
          !!config?.optionSelection && (
            <Dropdown
              options={LOCATIONS}
              idKey="name"
              valueKey="name"
              selected={selection}
              onChange={setSelection}
              customOptionsContainerStyle={{ width: "100%" }}
            />
          )
        }
      </Header>
      <ContentContainer>
        <StatsContainer>
          <StatsCard
            title="Total unique visitors"
            value="8654"
            description="5.4% from last month"
          />
        </StatsContainer>
        <ChartContainer>
          <Chart options={chartOptions} />
        </ChartContainer>
      </ContentContainer>
    </TrafficAndReachWidgetContainer>
  );
}

export default TrafficAndReachWidget;
