import React, { useMemo, useState, useEffect } from 'react';

import {
  ColumnChartWidgetContainer,
  Header,
  ChartContainer,
  Body,
  TitleContainer,
} from './styles';

import Title from '../../../components/common/Title';
import Chart from '../../../components/common/Chart';
import Dropdown from '../../../components/common/Dropdown';
import WidgetEmptyState from '../../../components/common/WidgetEmptyState';
import WidgetDownload from '../../../components/common/WidgetDownload';

import { constructChart } from './helpers';
import { MIXPANEL_ATTRIBUTES_KEY } from '../../../constants/AppConstants';
import Mixpanel from '../../../services/MixPanel';

const ColumnChartWidget = ({
  config,
  data,
  filters,
  onFilterChange,
  onDownload
}) => {
  const [selection, setSelection] = useState(null)

  const chartOptions = useMemo(() => {
    return constructChart({ data, config, filter: selection, filters })
  }, [JSON.stringify({ data, config, selection, filters })])

  const handleFilterChange = (option) => {
    setSelection(option)
    Mixpanel.trackEvent("Column chart Option selected", {
      [MIXPANEL_ATTRIBUTES_KEY.WIDGET_NAME]: config?.title,
      [MIXPANEL_ATTRIBUTES_KEY.SCREEN_NAME]: config?.screenName || "",
      [MIXPANEL_ATTRIBUTES_KEY.SELECTION_MADE]: option?.display,
    });
  }

  useEffect(() => {
    if (!!config?.options?.length) {
      setSelection(sel => sel || config?.options[0])
    }
  }, [config])

  return (
    <ColumnChartWidgetContainer isEmpty={!data?.length || !chartOptions}>
      <Header>
        <TitleContainer>
          {
            !!config?.showTitle && <Title text={config?.title || ""} />
          }
          {
            (!!config?.optionSelection && !!config?.options?.length) && (
              <Dropdown
                options={config?.options}
                idKey={config?.optionIdKey || "display"}
                valueKey={config?.optionValueKey || "display"}
                selected={selection}
                onChange={handleFilterChange}
              />
            )
          }
        </TitleContainer>
        {
          (!!onDownload) && (
            <WidgetDownload onDownload={onDownload} />
          )
        }
      </Header>
      <Body>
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
      </Body>
    </ColumnChartWidgetContainer >
  );
}

export default ColumnChartWidget;
