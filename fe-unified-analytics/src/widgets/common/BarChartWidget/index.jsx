import React, { useMemo, useState, useEffect } from 'react';

import {
  BarChartWidgetContainer,
  Header,
  ChartContainer,
  ContentContainer
} from './styles';

import Title from '../../../components/common/Title';
import Chart from '../../../components/common/Chart';
import WidgetEmptyState from '../../../components/common/WidgetEmptyState';
import WidgetDownload from '../../../components/common/WidgetDownload';

import { constructChartOptions } from './helpers';

const BarChartWidget = ({
  config,
  data,
  onDownload
}) => {

  const chartOptions = useMemo(() => {
    return constructChartOptions({ data, config })
  }, [data, config])


  return (
    <BarChartWidgetContainer>
      {
        (!!config?.showTitle) && (
          <Header>
            {
              !!config?.showTitle && <Title text={config?.title || ""} />
            }
            {
              (!!onDownload) && (
                <WidgetDownload onDownload={onDownload} />
              )
            }
          </Header>
        )
      }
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
      </ContentContainer>
    </BarChartWidgetContainer>
  );
}

export default BarChartWidget;