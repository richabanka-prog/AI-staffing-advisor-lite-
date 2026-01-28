import { useMemo } from "react";

import {
  RecruiterOverloadContainer,
  Header,
  Body,
  ChartContainer,
  LegendsContainer,
  LegendItem,
  LegendLabel,
  LegendValue,
  Bullet,
} from "./styles";

import Title from "../../../../components/common/Title";
import WidgetEmptyState from "../../../../components/common/WidgetEmptyState";
import Chart from "../../../../components/common/Chart";

import { constructChart, LEGENDS } from "./helpers";
import { formatPredictiveMetrics } from "../../../../utils/predictiveAnalyticsFormatters";
import EmptyStateWithSVG from "../../../../pages/PredictiveAnalytics/components/EmptyStateWithSVG";

const RecruiterOverload = ({ data, config }) => {
  const chartOptions = useMemo(() => {
    if (!data?.length || !config) return null;
    return constructChart({ data, config });
  }, [data, config]);

  return (
    <RecruiterOverloadContainer>
      <Header>
        <Title text={config.title || ""} />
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
          !!chartOptions && (
            <LegendsContainer>
              {
                LEGENDS.map(legend => (
                  <LegendItem key={legend.label}>
                    <Bullet color={legend.color} />
                    <LegendLabel>{legend.label}</LegendLabel>
                    <LegendValue>{formatPredictiveMetrics({ value: data?.[0]?.[config.entityWithdrawalKey], column: "withdrawal" })}</LegendValue>
                  </LegendItem>
                ))
              }
            </LegendsContainer>
          )
        }
        {
          !chartOptions && <EmptyStateWithSVG />
        }
      </Body>
    </RecruiterOverloadContainer>
  );
}

export default RecruiterOverload;