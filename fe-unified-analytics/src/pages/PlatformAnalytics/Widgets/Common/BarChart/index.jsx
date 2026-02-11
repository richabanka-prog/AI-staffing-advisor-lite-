import React, { useMemo, useState, useEffect } from 'react';

import {
  BarChartWidgetContainer,
  Header,
  ChartContainer,
  ContentContainer,
  TextContainer,
  Text
} from './styles';

import Title from '../../../../../components/common/Title';
import Chart from '../../../../../components/common/Chart';
import WidgetEmptyState from '../../../../../components/common/WidgetEmptyState';
import Dropdown from '../../../../../components/common/Dropdown';

import { constructChartOptions } from './helpers';

const BarChart = ({
  config,
  data
}) => {
  const [selectedFilter, setSelectedFilter] = useState(null)

  const chartOptions = useMemo(() => {
    return constructChartOptions({ data, config })
  }, [data, config])

  useEffect(() => {
    if (!!config?.options && !!config?.options?.length) {
      setSelectedFilter(config?.options[0])
    }
  }, [config?.options])

  return (
    <BarChartWidgetContainer>
      <Header>
        {
          !!config?.showTitle && <Title text={config?.title || ""} />
        }
        {
          !!config?.optionSelection && (
            <Dropdown
              options={config?.options}
              selected={selectedFilter}
              idKey="key"
              valueKey="title"
              onChange={(option) => setSelectedFilter(option)}
            />
          )
        }
      </Header>
      <ContentContainer>
        {
          (!!data?.length && !!chartOptions) && (
            <ChartContainer>
              <Chart options={chartOptions} />
            </ChartContainer>
          )
        }
        {
          (!data?.length || !chartOptions) && (
            <WidgetEmptyState />
          )
        }
        {
          !!config?.text && (
            <TextContainer>
              <Text>{config?.text}</Text>
            </TextContainer>
          )
        }
      </ContentContainer>
    </BarChartWidgetContainer>
  );
}

export default BarChart;