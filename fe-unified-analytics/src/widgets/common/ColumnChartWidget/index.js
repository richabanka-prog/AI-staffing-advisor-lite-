import React, { useMemo, useState } from 'react';

import {
  ColumnChartWidgetContainer,
  Header,
  ChartContainer,
  EmptyContainer
} from './styles';

import Title from '../../../components/common/Title';
import Chart from '../../../components/common/Chart';
import EmptyText from '../../../components/common/EmptyText';

import { constructChartOptions } from './helpers';
import Dropdown from '../../../components/common/Dropdown';
import { useEffect } from 'react';

const ColumnChartWidget = ({
  config,
  data,
  uiConfig
}) => {
  const [selection, setSelection] = useState(null)

  const chartOptions = useMemo(() => {
    return constructChartOptions({ data, config, filter: selection })
  }, [data, config, selection])

  useEffect(() => {
    if (!!config?.options?.length) {
      setSelection(sel => sel || config?.options[0])
    }
  }, [config])

  return (
    <ColumnChartWidgetContainer>
      <Header>
        {
          !!config?.showTitle && <Title text={config?.title || ""} />
        }
        {
          (!!config?.optionSelection && !!data?.length) && (
            <Dropdown
              options={config?.options}
              idKey="display"
              valueKey="display"
              selected={selection}
              onChange={setSelection}
              customOptionsContainerStyle={{ width: "100%" }}
            />
          )
        }
      </Header>
      {
        (!!data?.length && !!chartOptions) && (
          <ChartContainer>
            <Chart options={chartOptions} />
          </ChartContainer>
        )
      }
      {
        (!data?.length || !chartOptions) && (
          <EmptyContainer>
            <EmptyText text="No data available" />
          </EmptyContainer>
        )
      }
    </ColumnChartWidgetContainer>
  );
}

export default ColumnChartWidget;
