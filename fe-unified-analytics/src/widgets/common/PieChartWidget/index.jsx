import React, { useMemo } from 'react';
import {
  PieChartWidgetContainer,
  HeaderContainer,
  Body,
  ChartsContainer,
  PieChartSection,
  Legend,
  Marker,
  LegendContent,
  Label,
  LegendsContainer,
  Value,
} from './styles';
import Title from '../../../components/common/Title';
import Chart from '../../../components/common/Chart';
import { constructPieChartOptions, getLegends } from './helpers';
import WidgetEmptyState from '../../../components/common/WidgetEmptyState';

const PieChartWidget = ({ config, data, uiConfig }) => {
  const pieChartOptions = useMemo(() => {
    return constructPieChartOptions({ 
      data, 
      config: config,
      uiConfig 
    });
  }, [data, config, uiConfig]);

  const legends = getLegends({ data, config: config });

  return (
    <PieChartWidgetContainer>
      {config?.showTitle && <HeaderContainer>
        {config?.showTitle && <Title text={config?.title || ""} />}
      </HeaderContainer>}
      <Body>
       {!!data?.length && <ChartsContainer>
          <PieChartSection orientation={config?.orientation || "row"}>
            {!!pieChartOptions && <Chart options={pieChartOptions} />}
            <LegendsContainer>
            {
              !!legends?.length &&
              legends.map((legend) => (
                <Legend key={legend.label}>
                  <Marker color={legend.color} />
                  <LegendContent>
                     <Value>{legend.value} ({legend.percentage}%)</Value>
                    <Label>{legend.label}</Label>
                  </LegendContent>
                </Legend>
              ))}
          </LegendsContainer>
          </PieChartSection>
        </ChartsContainer>}
        {!data?.length && <WidgetEmptyState />}
      </Body>
    </PieChartWidgetContainer>
  );
};

export default PieChartWidget;

