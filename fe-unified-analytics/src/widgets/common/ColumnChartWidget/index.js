import React, { useMemo, useState } from 'react';

import {
  ColumnChartWidgetContainer,
  Header,
  ChartContainer,
} from './styles';

import Title from '../../../components/common/Title';
import Chart from '../../../components/common/Chart';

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
          !!config?.optionSelection && (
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
      <ChartContainer>
        <Chart options={chartOptions} />
      </ChartContainer>
    </ColumnChartWidgetContainer>
  );
}

export default ColumnChartWidget;
