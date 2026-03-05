import { useMemo, useState, useEffect } from 'react';

import {
  PerformanceAnalysisContainer,
  Header,
  Body,
  ChartContainer,
  TitleContainer,
  LegendsContainer,
  LegendItem,
  Bullet,
  LegendLabel,
} from './styles';

import Title from '../../../../components/common/Title';
import Dropdown from '../../../../components/common/Dropdown';
import Chart from '../../../../components/common/Chart';
import WidgetEmptyState from '../../../../components/common/WidgetEmptyState';
import EmptyStateWithSVG from '../../../../pages/PredictiveAnalytics/components/EmptyStateWithSVG';

import { constructChart, LEGENDS } from './helpers';
import EmptyStateWithSVG from '../../../../pages/PredictiveAnalytics/components/EmptyStateWithSVG';

const CUSTOM_OPTIONS_CONTAINER_STYLE = {
  left: 0,
  right: "auto",
  maxHeight: "30vh",
};

const PerformanceAnalysis = ({
  data,
  config,
  filters,
  onFilterChange
}) => {
  const [selectedDimension, setSelectedDimension] = useState(null);

  const chartOptions = useMemo(() => {
    if (!data?.length || !config) return null
    return constructChart({ data, config, dimension: selectedDimension })
  }, [data, config, selectedDimension])

  const handleFilterChange = (option) => {
    onFilterChange({
      field: config.dimensionUpdateKey,
      value: option.key
    })
  }

  useEffect(() => {
    if (!!filters?.dimension) {
      if (config?.options?.length) {
        const option = config?.options?.find(o => o.key === filters?.dimension)
        setSelectedDimension(option || null)
      }
    }
  }, [JSON.stringify(config), JSON.stringify(filters)])

  return (
    <PerformanceAnalysisContainer isEmpty={!data?.length || !chartOptions}>
      <Header>
        <TitleContainer>
          <Title text={config?.title || ""} />
          {
            !!config?.options?.length && (
              <Dropdown
                idKey="display"
                valueKey="display"
                options={config?.options || []}
                selected={selectedDimension}
                onChange={handleFilterChange}
                customOptionsContainerStyle={CUSTOM_OPTIONS_CONTAINER_STYLE}
              />
            )
          }
        </TitleContainer>
        <LegendsContainer>
          {
            LEGENDS.map(legend => (
              <LegendItem key={legend.key}>
                <Bullet color={legend.color} />
                <LegendLabel>{legend.label}</LegendLabel>
              </LegendItem>
            ))
          }
        </LegendsContainer>
      </Header>
      <Body>
        {
          !!chartOptions && (
            <ChartContainer>
              <Chart options={chartOptions} />
            </ChartContainer>
          )
        }
        {
          (!chartOptions && !data?.length) && <EmptyStateWithSVG />
        }
      </Body>
    </PerformanceAnalysisContainer>
  );
}

export default PerformanceAnalysis;