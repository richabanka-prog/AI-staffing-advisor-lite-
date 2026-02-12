import React, { useMemo, useState } from 'react';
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
  Value,
  Footer,
  DetailedInsightsContainer,
  TitleContainer
} from './styles';
import Title from '../../../components/common/Title';
import Chart from '../../../components/common/Chart';
import { constructPieChartOptions, constructLineChartOptions, getLegends } from './helpers';
import WidgetEmptyState from '../../../components/common/WidgetEmptyState';
import DetailedInsights from '../../../components/common/DetailedInsights';
import WidgetDownload from '../../../components/common/WidgetDownload';
import Tooltip from '../../../components/common/Tooltip';
import Icon from '../../../components/common/Icon';

const ResponseConfidenceAnalysisWidget = ({ config, data, uiConfig, onDetailedInsights , filters, onDownload }) => {
  const [isInfoOpen, toggleInfo] = useState(false);
  const pieChartOptions = useMemo(() => {
    return constructPieChartOptions({ 
      data, 
      config: config?.pieChartConfig,
      uiConfig 
    });
  }, [data, config?.pieChartConfig, uiConfig]);

  const lineChartOptions = useMemo(() => {
    return constructLineChartOptions({ 
      data, 
      config: config?.lineChartConfig,
      uiConfig 
    });
  }, [data, config?.lineChartConfig, uiConfig]);

  const legends = getLegends({ data, config: config?.pieChartConfig });

  return (
    <ResponseConfidenceAnalysisWidgetContainer>
      <HeaderContainer>
        <TitleContainer>
          {config?.showTitle && <Title text={config?.title || ""} />}
          {!!config?.infoText && (
            <Tooltip text={config?.infoText} position={config?.tooltipStyle?.position} tooltipStyle={config?.tooltipStyle}>
              <Icon name="info" height={14} width={14} />
            </Tooltip>
          )}
        </TitleContainer>
        {
          (!!onDownload) && (
            <WidgetDownload onDownload={onDownload} />
          )
        }
      </HeaderContainer>
      <Body>
       {!!data?.length && <ChartsContainer>
          <PieChartSection>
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
          <LineChartSection>
            {config?.lineChartConfig?.showTitle && (
              <Title text={config.lineChartConfig.title} />
            )}
            {lineChartOptions && <Chart options={lineChartOptions} />}
          </LineChartSection>
        </ChartsContainer>}
        {!data?.length && <WidgetEmptyState />}
      </Body>
      {config?.viewMore && !!data?.length && <Footer>
        {
          (!!config?.viewMore && data?.length) && (
            <DetailedInsightsContainer
              onMouseEnter={() => {
                if (filters?.isViewMoreDisabled) {
                  toggleInfo(true);
                }
              }}
              onMouseLeave={() => {
                if (filters?.isViewMoreDisabled) {
                  toggleInfo(false);
                }
              }}
              onClick={() => {
                if (!filters?.isViewMoreDisabled) {
                  onDetailedInsights(config?.widgetId);
                }
              }}
            >
              {
                isInfoOpen && (
                  <>
                    <InfoContainer>
                      {VIEW_MORE_DISABLED_TEXT}
                    </InfoContainer>
                    <Arrow />
                  </>
                )
              }
              <DetailedInsights disabled={!!filters?.isViewMoreDisabled} />
            </DetailedInsightsContainer>
          )
        }
      </Footer>}
    </ResponseConfidenceAnalysisWidgetContainer>
  );
};

export default ResponseConfidenceAnalysisWidget;

