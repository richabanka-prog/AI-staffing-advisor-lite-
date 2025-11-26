import React, { useMemo, useState } from 'react';
import { 
  EngagementComparisionWidgetContainer, 
  HeaderContainer, 
  Body,
  ChartsContainer,
  BarChartSection,
  LineChartSection,
  ChartTitle,
  ChartHeader
} from './styles';
import Title from '../../../components/common/Title';
import Dropdown from '../../../components/common/Dropdown';
import { constructBarChartOptions, constructLineChartOptions, getBarChartData, getLineChartData } from './helpers';
import Chart from '../../../components/common/Chart';

const EngagementComparisionWidget = ({ config, data, uiConfig}) => {
  const [selectedMetric, setSelectedMetric] = useState(config?.metrics?.[0] || null);

  const barChartData = useMemo(() => {
    return getBarChartData({ data, config, selectedMetric });
  }, [data, config, selectedMetric]);

  const lineChartData = useMemo(() => {
    return getLineChartData({ data, config, selectedMetric });
  }, [data, config, selectedMetric]);

  const barChartOptions = useMemo(() => {
    return constructBarChartOptions({ data: barChartData, config, uiConfig });
  })

  const lineChartOptions = useMemo(() => {
    return constructLineChartOptions({ data: lineChartData, config, uiConfig });
  })

  return (
    <EngagementComparisionWidgetContainer>
      <HeaderContainer>
        {config?.showTitle && <Title text={config?.title || ""} />}
        {config?.metrics?.length > 0 && (
          <Dropdown
            options={config.metrics}
            idKey="key"
            valueKey="label"
            selected={selectedMetric}
            onChange={setSelectedMetric}
            customOptionsContainerStyle={{ width: "100%" }}
          />
        )}
      </HeaderContainer>
      <Body>
        <ChartsContainer>
          <BarChartSection>
            <ChartHeader>
              <ChartTitle>{config?.barChartTitle || ""}</ChartTitle>
            </ChartHeader>
            <Chart options={barChartOptions} />
          </BarChartSection>
          <LineChartSection>
            <ChartHeader>
              <ChartTitle>{config?.lineChartTitle || ""}</ChartTitle>
            </ChartHeader>
            <Chart options={lineChartOptions} />
          </LineChartSection>
        </ChartsContainer>
      </Body>
    </EngagementComparisionWidgetContainer>
  );
};

export default EngagementComparisionWidget;