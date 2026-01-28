import { useMemo } from 'react';

import {
  QuickWinsContainer,
  Header,
  Body,
  ChartContainer,
  TitleContainer,
  LegendsContainer,
  LegendItem,
  Bullet,
  LegendLabel,
  LabelLegends,
  PlotlineLegends,
  PlotlineLegendItem,
  PlotlineLegend
} from './styles';

import Title from '../../../../components/common/Title';
import Chart from '../../../../components/common/Chart';
import WidgetEmptyState from '../../../../components/common/WidgetEmptyState';

import { constructChart, PLOT_LEGENDS } from './helpers';
import EmptyStateWithSVG from '../../../../pages/PredictiveAnalytics/components/EmptyStateWithSVG';

const QuickWins = ({
  data,
  insight,
  config,
}) => {
  const chartOptions = useMemo(() => {
    if (!data?.length || !config) return null
    return constructChart({ data, config, insight })
  }, [data, config, insight])

  return (
    <QuickWinsContainer isEmpty={!data?.length || !chartOptions}>
      <Header>
        <TitleContainer>
          <Title text={config?.title || ""} />
        </TitleContainer>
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
          !chartOptions && <EmptyStateWithSVG />
        }
        {
          !!data?.length && (
            <LegendsContainer>
              <LabelLegends>
                {
                  config.legends.map(legend => (
                    <LegendItem key={legend.key}>
                      <Bullet color={legend.color} />
                      <LegendLabel>{legend.label}</LegendLabel>
                    </LegendItem>
                  ))
                }
              </LabelLegends>
              {/* <PlotlineLegends>
                {
                  PLOT_LEGENDS.map(legend => (
                    <PlotlineLegend key={legend.label}>
                      <PlotlineLegendItem color={legend.color} />
                      <PlotlineLegendItem color={legend.color} />
                      <LegendLabel>{legend.label}</LegendLabel>
                    </PlotlineLegend>
                  ))
                }
              </PlotlineLegends> */}
            </LegendsContainer>
          )
        }
      </Body>
    </QuickWinsContainer>
  );
}

export default QuickWins;