import React, { useMemo, useState, useEffect } from 'react';

import {
  LocationWiseChangeWidgetContainer,
  Header,
  TitleContainer,
  Body,
  ChartContainer,
  Dropdowns,
} from './styles';

import Title from '../../../components/common/Title';
import Chart from '../../../components/common/Chart';
import Dropdown from '../../../components/common/Dropdown';
import WidgetEmptyState from '../../../components/common/WidgetEmptyState';
import WidgetDownload from '../../../components/common/WidgetDownload';

import { constructChartOptions, parseOptions } from './helpers';

const LocationWiseChangeWidget = ({
  config,
  data,
  filters,
  onFilterChange,
  onDownload,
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
    return constructChartOptions(data, config)
  }, [data, config])

  const handleFilterChange = (opt, filter) => {
    if (filter?.type !== "trigger") {
      setSelections({ ...selections, [filter?.name]: opt });
    } else if (!!onFilterChange) {
      onFilterChange({
        field: filter?.updateKey,
        value: opt[filter.optionIdKey],
      });
    }
  }

  useEffect(() => {
    if (!!config) {
      if (!!config?.filters?.length && !!Object.keys(filterOptions)?.length) {
        const triggerFilters = config.filters.filter(item => item?.type === "trigger")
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
        <TitleContainer>
          {
            !!config?.showTitle && <Title text={config?.title || ""} />
          }
          {
            !!config?.optionSelection && (
              <Dropdowns>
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
        </TitleContainer>
        {
          (!!onDownload) && (
            <WidgetDownload onDownload={onDownload} />
          )
        }
      </Header>
      <Body>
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
      </Body>
    </LocationWiseChangeWidgetContainer>
  );
}

export default LocationWiseChangeWidget;
