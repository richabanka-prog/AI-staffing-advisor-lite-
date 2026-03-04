import { useMemo, useState, useEffect } from 'react';

import {
  BarChartWidgetContainer,
  Header,
  ChartContainer,
  Body,
  TitleContainer
} from './styles';

import Title from '../../../components/common/Title';
import Chart from '../../../components/common/Chart';
import Dropdown from '../../../components/common/Dropdown';
import WidgetEmptyState from '../../../components/common/WidgetEmptyState';
import WidgetDownload from '../../../components/common/WidgetDownload';

import { constructChart, parseOptions } from './helpers';

const BarChartWidget = ({
  config,
  data,
  filters,
  onFilterChange,
  onDownload
}) => {
  const [selections, setSelections] = useState({});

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
    return constructChart({ data, config, selections })
  }, [data, config, JSON.stringify(selections)])

  const handleFilterChange = (opt, filter) => {
    if (filter?.type !== "trigger") {
      setSelections(sf => ({ ...sf, [filter?.name]: opt }));
    } else if (!!onFilterChange) {
      onFilterChange({
        field: filter?.updateKey,
        value: opt[filter.optionIdKey],
      });
    }
  };

  useEffect(() => {
    if (!!config) {
      if (!!config?.filters?.length && !!Object.keys(filterOptions)?.length) {
        setSelections(prevSelections => {
          const selections = config.filters.reduce((acc, item) => {
            if (item?.type === "trigger") {
              acc[item.name] = filterOptions[item.name]?.find(opt => opt.key === filters?.[item.name]) || filterOptions[item.name][0]
            } else if (!prevSelections?.[item.name]) {
              acc[item.name] = filterOptions[item.name][0]
            }
            return acc
          }, {})
          return {
            ...prevSelections,
            ...selections
          }
        })
      }
    }
  }, [config, filters, filterOptions]);

  return (
    <BarChartWidgetContainer>
      <Header>
        <TitleContainer>
          {
            !!config?.showTitle && <Title text={config?.title || ""} />
          }
          {
            !!config?.optionSelection && (
              !!config?.filters?.length && config.filters.map(item => (
                <Dropdown
                  key={item.name}
                  options={filterOptions?.[item.name] || []}
                  idKey={item?.optionIdKey || "display"}
                  valueKey={item?.optionValueKey || "display"}
                  selected={selections?.[item?.name]}
                  onChange={(opt) => handleFilterChange(opt, item)}
                  customOptionsContainerStyle={{ width: "100%" }}
                />
              ))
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
    </BarChartWidgetContainer>
  );
}

export default BarChartWidget;
