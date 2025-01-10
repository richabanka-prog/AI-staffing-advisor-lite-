import React, { useMemo, useState, useEffect, useCallback } from 'react';

import {
  LocationWiseChangeWidgetContainer,
  Header,
  ChartContainer,
} from './styles';

import Title from '../../../components/common/Title';
import Chart from '../../../components/common/Chart';
import Dropdown from '../../../components/common/Dropdown';
import Tooltip from './Tooltip';
import WidgetEmptyState from '../../../components/common/WidgetEmptyState';

import { constructChartOptions, parseOptions } from './helpers';
import { HighchartsReact } from 'highcharts-react-official';
import Highcharts from "highcharts";

const LocationWiseChangeWidget = ({
  config,
  data,
  uiConfig,
  filters,
  onTriggerLocalFilter
}) => {
  const [selections, setSelections] = useState(null);
  const [chart, setChart] = useState(null);

  const callback = useCallback((chart) => {
    setChart(chart);
  }, []);

  const filterOptions = useMemo(() => {
    if (!!config?.filters?.length && !!filters) {
      const options = config.filters.reduce((acc, item) => {
        let opt = []
        if (!!item?.getOptionsFromFilters) {
          opt = parseOptions(filters[item.optionsTargetKey], item)
        } else if (item?.options?.length) {
          opt = item.options
        }
        return {
          ...acc,
          [item.name]: opt
        }
      }, {})
      return options
    }
    return {}
  }, [config, filters])

  const chartOptions = useMemo(() => {
    return constructChartOptions(data, config, uiConfig)
  }, [data, config, uiConfig])

  const handleFilterChange = (opt, filter) => {
    if (!filter?.isTrigger) {
      setSelections({ ...selections, [filter?.name]: opt });
    } else if (!!onTriggerLocalFilter) {
      onTriggerLocalFilter({
        field: filter?.updateKey,
        value: opt[filter.optionIdKey],
      });
    }
  }

  useEffect(() => {
    if (!!config) {
      if (!!config?.filters?.length && !!Object.keys(filterOptions)?.length) {
        const triggerFilters = config.filters.filter(item => !!item?.isTrigger)
        const selections = triggerFilters.reduce((acc, item) => {
          const selection = filterOptions[item.name]?.find(opt => opt.key === filters?.[item.name]) || filterOptions[item.name][0]
          return {
            ...acc,
            [item.name]: selection || null
          }
        }, {})
        setSelections(selections)
      }
    }
  }, [config, filters, filterOptions]);

  return (
    <LocationWiseChangeWidgetContainer>
      <Header>
        {
          !!config?.showTitle && <Title text={config?.title || ""} />
        }
        {
          !!config?.optionSelection && (
            !!config?.filters?.length && config.filters.map(item => (
              <Dropdown
                key={item.name}
                options={filterOptions?.[item.name] || []}
                idKey={item?.optionIdKey || "name"}
                valueKey={item?.optionValueKey || "name"}
                selected={selections?.[item?.name]}
                onChange={(opt) => handleFilterChange(opt, item)}
                customOptionsContainerStyle={{ width: "100%", zIndex: 5 }}
              />
            ))
          )
        }
      </Header>
      {
        (!!chartOptions) && (
          <ChartContainer>
            {/* <Chart options={chartOptions} callback={callback} /> */}
            <HighchartsReact highcharts={Highcharts} options={chartOptions} callback={callback} />
            <Tooltip data={data} config={config} chart={chart} />
          </ChartContainer>
        )
      }
      {
        (!chartOptions) && (
          <WidgetEmptyState />
        )
      }
    </LocationWiseChangeWidgetContainer>
  );
}

export default LocationWiseChangeWidget;
