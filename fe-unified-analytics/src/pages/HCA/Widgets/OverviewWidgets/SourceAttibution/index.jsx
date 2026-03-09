import React, { useMemo, useState, useEffect } from 'react';

import {
  BarChartWidgetContainer,
  Header,
  ChartContainer,
  ContentContainer
} from './styles';

import Title from '../../../../../components/common/Title';
import Chart from '../../../../../components/common/Chart';
import Dropdown from '../../../../../components/common/Dropdown';
import WidgetEmptyState from '../../../../../components/common/WidgetEmptyState';

import { constructChartOptions } from './helpers';

const SourceAttributionWidget = ({
  config,
  data
}) => {
  const [selectedMetric, setSelectedMetric] = useState(null);

  const metricOptions = useMemo(() => {
   if(!!config?.metricOptions?.length) {
    return config.metricOptions.map(item => ({
      title: item.title,
      key: item.key
    }))
   }
   return []; // Add this default return
  }, [config])

  const chartOptions = useMemo(() => {
    return constructChartOptions({ data, config, selectedMetric })
  }, [data, config, selectedMetric])

  const handleFilterChange = (option) => {
    setSelectedMetric(option);
  }

  useEffect(() => {
    setSelectedMetric(metricOptions?.[0])
  }, [config, metricOptions]);

  return (
    <BarChartWidgetContainer>
      {
        (!!config?.showTitle || !!config?.optionSelection) && (
          <Header>
            {
              !!config?.showTitle && <Title text={config?.title || ""} />
            }
            {
              !!config?.optionSelection && (
                !!metricOptions?.length && (
                  <Dropdown
                    options={metricOptions || []}
                    idKey={"key"}
                    valueKey={"title"}
                    selected={selectedMetric}
                    onChange={(opt) => handleFilterChange(opt)}
                    customOptionsContainerStyle={{ width: "100%" }}
                  />
                )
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

export default SourceAttributionWidget;