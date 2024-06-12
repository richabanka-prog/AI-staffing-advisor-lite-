import React, { useMemo, useState, useEffect } from 'react';

import {
  ColumnChartWidgetContainer,
  Header,
  ChartContainer,
  EmptyContainer
} from './styles';

import Title from '../../../components/common/Title';
import Chart from '../../../components/common/Chart';
import EmptyText from '../../../components/common/EmptyText';
import Dropdown from '../../../components/common/Dropdown';

import { constructChartOptions } from './helpers';
import { DEVICE_SIZES_PX } from '../../../constants/AppConstants';
import { getDropdownOptionsStyles } from '../../../utils/helpers';

const ColumnChartWidget = ({
  config,
  data,
  uiConfig
}) => {
  const [selection, setSelection] = useState(null)

  const chartOptions = useMemo(() => {
    return constructChartOptions({ data, config, filter: selection, uiConfig })
  }, [data, config, selection, uiConfig])

  useEffect(() => {
    if (!!config?.options?.length) {
      setSelection(sel => sel || config?.options[0])
    }
  }, [config])

  return (
    <ColumnChartWidgetContainer>
      <Header screenWidth={uiConfig?.width}>
        {
          !!config?.showTitle && <Title text={config?.title || ""} />
        }
        {
          (!!config?.optionSelection && !!config?.options?.length) && (
            <Dropdown
              options={config?.options}
              idKey="display"
              valueKey="display"
              selected={selection}
              onChange={setSelection}
              {...getDropdownOptionsStyles(uiConfig)}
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
