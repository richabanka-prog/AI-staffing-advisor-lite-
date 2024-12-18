import React, { useMemo, useState } from 'react';

import {
  BarChartWidgetContainer,
  Header,
  ChartContainer,
} from './styles';

import Title from '../../../components/common/Title';
import Chart from '../../../components/common/Chart';

import { constructChartOptions } from './helpers';
import Dropdown from '../../../components/common/Dropdown';

const LOCATIONS = [
  {
    name: "Unique visitors"
  },
  {
    name: "Mumbai"
  }
]

const BarChartWidget = ({
  config,
  data,
  uiConfig,
}) => {
  const [selection, setSelection] = useState(null)

  const chartOptions = useMemo(() => {
    return constructChartOptions(data, config, uiConfig)
  }, [data, config, uiConfig])

  return (
    <BarChartWidgetContainer>
      <Header>
        {
          !!config?.showTitle && <Title text={config?.title || ""} />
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
      <ChartContainer>
        <Chart options={chartOptions} />
      </ChartContainer>
    </BarChartWidgetContainer>
  );
}

export default BarChartWidget;
