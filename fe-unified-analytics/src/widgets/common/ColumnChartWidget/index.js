import React, { useMemo, useState, useEffect } from 'react';

import {
  ColumnChartWidgetContainer,
  Header,
  ChartContainer,
  StatContainer,
  StatLabel,
  StatValue
} from './styles';

import Title from '../../../components/common/Title';
import Chart from '../../../components/common/Chart';
import Dropdown from '../../../components/common/Dropdown';
import WidgetEmptyState from '../../../components/common/WidgetEmptyState';

import { constructChartOptions, getScore } from './helpers';
import { MIXPANEL_ATTRIBUTES_KEY } from '../../../constants/AppConstants';
import { getDropdownOptionsStyles } from '../../../utils/helpers';
import { onTrackMixPanelEvent } from '../../../helpers/eventHandler';

const ColumnChartWidget = ({
  config,
  data,
  uiConfig,
}) => {
  const [selection, setSelection] = useState(null)

  const chartOptions = useMemo(() => {
    return constructChartOptions({ data, config, filter: selection, uiConfig })
  }, [data, config, selection, uiConfig])

  const handleFilterChange = (option) => {
    setSelection(option)
    onTrackMixPanelEvent(
      "Column chart Option Selected",
      {
      [MIXPANEL_ATTRIBUTES_KEY.WIDGET_NAME]: config?.title,
      "Screen name": "Career site",
        "Option Selected": option?.display
      }
    );
  }

  const score = getScore(data, config);

  useEffect(() => {
    if (!!config?.options?.length) {
      setSelection(sel => sel || config?.options[0])
    }
  }, [config])

  return (
    <ColumnChartWidgetContainer isEmpty={!data?.length || !chartOptions}>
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
            onChange={handleFilterChange}
            {...getDropdownOptionsStyles(uiConfig)}
          />
          )
        }
      </Header>
      {(!!config?.showStat && !!data?.length) && (
        <StatContainer>
          <StatValue>{score?.value}</StatValue>
          <StatLabel>45 mins from last month</StatLabel>
        </StatContainer>
      )}
      {
        (!!data?.length && !!chartOptions) && (
        <ChartContainer>
          <Chart options={chartOptions} />
        </ChartContainer>
      )}
      {(!data?.length || !chartOptions) && (
        <WidgetEmptyState/>
      )}
    </ColumnChartWidgetContainer>
  );
}

export default ColumnChartWidget;
