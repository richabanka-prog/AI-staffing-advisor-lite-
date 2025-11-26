import React, { useMemo } from 'react';
import {
  ResponseConfidenceAnalysisWidgetContainer,
  HeaderContainer,
  Body,
  ChartsContainer,
  PieChartSection,
  LineChartSection,
  PieChartTitle,
  Legend,
  Marker,
  LegendContent,
  Label,
  LegendsContainer,
  Value
} from './styles';
import Title from '../../../components/common/Title';
import Chart from '../../../components/common/Chart';
import { constructPieChartOptions, constructLineChartOptions, getLegends } from './helpers';

const ResponseConfidenceAnalysisWidget = ({ config, data, uiConfig }) => {
  const pieChartOptions = useMemo(() => {
    return constructPieChartOptions({ 
      data: data?.pieChartData, 
      config: config?.pieChartConfig,
      totalQuestions: data?.totalQuestions,
      uiConfig 
    });
  }, [data?.pieChartData, data?.totalQuestions, config?.pieChartConfig, uiConfig]);

  const lineChartOptions = useMemo(() => {
    return constructLineChartOptions({ 
      data: data?.lineChartData, 
      config: config?.lineChartConfig,
      uiConfig 
    });
  }, [data?.lineChartData, config?.lineChartConfig, uiConfig]);

  const legends = getLegends({ data: data?.pieChartData, config: config?.pieChartConfig });

  return (
    <ResponseConfidenceAnalysisWidgetContainer>
      <HeaderContainer>
        {config?.showTitle && <Title text={config?.title || ""} />}
      </HeaderContainer>
      <Body>
        <ChartsContainer>
          <PieChartSection>
            {pieChartOptions && <Chart options={pieChartOptions} />}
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
          <LineChartSection>
            {config?.lineChartConfig?.showTitle && (
              <Title text={config.lineChartConfig.title} />
            )}
            {lineChartOptions && <Chart options={lineChartOptions} />}
          </LineChartSection>
        </ChartsContainer>
      </Body>
    </ResponseConfidenceAnalysisWidgetContainer>
  );
};

export default ResponseConfidenceAnalysisWidget;

