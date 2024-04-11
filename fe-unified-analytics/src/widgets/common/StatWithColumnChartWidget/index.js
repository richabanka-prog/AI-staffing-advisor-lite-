import React, { useMemo, useState } from 'react';

import {
  StatWithColumnChartWidgetContainer,
  Header,
  ContentContainer,
  StatsContainer,
  ChartContainer,
} from "./styles"

import Chart from '../../../components/common/Chart';
import Title from '../../../components/common/Title';
import Dropdown from '../../../components/common/Dropdown';
import StatsCard from '../../../components/common/StatsCard';

import { constructChart } from "./helpers"

const StatWithColumnChartWidget = ({
  data,
  config
}) => {
  const [selection, setSelection] = useState(null)

  const chartOptions = useMemo(() => {
    return constructChart(data, config)
  }, [data, config])

  // const stat = (() => {
  //   if (!data?.length || !config) return ""
  //   return data[0][config.statTargetKey][[config.statValueKey]]
  // })()

  return (
    <StatWithColumnChartWidgetContainer>
      <Header>
        {
          !!config?.showTitle && <Title text={config?.title || ""} />
        }
        {
          !!config?.optionSelection && (
            <Dropdown
              options={config?.options || []}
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
            // icon={item.icon}
            value="8654"
            title="Total unique visitors"
            description="5.4% up from last month"
          />
        </StatsContainer>
        <ChartContainer>
          <Chart options={chartOptions} />
        </ChartContainer>
      </ContentContainer>
    </StatWithColumnChartWidgetContainer>
  );
}

export default StatWithColumnChartWidget;
