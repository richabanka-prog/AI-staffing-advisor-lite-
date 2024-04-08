import React, { useMemo } from 'react';

import {
  PieChartWithLabelWidgetContainer,
  Header,
  ContentContainer,
  ChartContainer,
} from './styles';

import Title from '../../../components/common/Title';
import Chart from '../../../components/common/Chart';

import { constructChartData, parseData } from './helpers';

const PieChartWithLabelWidget = ({
  config,
  data,
}) => {
  const chartOptions = useMemo(() => {
    const parsedData = parseData(data, config)
    return constructChartData(parsedData)
  }, [data, config])

  console.log({ chartOptions })

  return (
    <PieChartWithLabelWidgetContainer>
      <Header>
        {
          !!config?.showTitle && <Title text={config?.title || ""} />
        }
      </Header>
      <ContentContainer>
        <ChartContainer>
          <Chart options={chartOptions} />
        </ChartContainer>
      </ContentContainer>
    </PieChartWithLabelWidgetContainer>
  );
}

export default PieChartWithLabelWidget;