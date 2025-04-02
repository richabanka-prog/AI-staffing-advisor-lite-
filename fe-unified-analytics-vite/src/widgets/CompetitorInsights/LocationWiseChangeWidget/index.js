import React, { useMemo, useState, useEffect } from 'react';

import {
  LocationWiseChangeWidgetContainer,
  Header,
  ChartContainer,
  Dropdowns,
} from './styles';

import Title from '../../../components/common/Title';
import Chart from '../../../components/common/Chart';
import Dropdown from '../../../components/common/Dropdown';
import WidgetEmptyState from '../../../components/common/WidgetEmptyState';

import { constructChartOptions, parseOptions } from './helpers';

const LocationWiseChangeWidget = ({
  config,
  data,
  uiConfig,
  filters,
  onTriggerLocalFilter
}) => {
  const [selections, setSelections] = useState(null);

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
    <LocationWiseChangeWidgetContainer screenWidth={uiConfig?.width}>
      <Header screenWidth={uiConfig?.width}>
        {
          !!config?.showTitle && <Title text={config?.title || ""} />
        }
        {
          !!config?.optionSelection && (
            <Dropdowns screenWidth={uiConfig?.width}>
              {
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
              }
            </Dropdowns>
          )
        }
      </Header>
      {
        (!!chartOptions) && (
          <ChartContainer>
            <Chart options={chartOptions} />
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
