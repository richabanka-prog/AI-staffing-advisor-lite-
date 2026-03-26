import { useMemo } from "react";

import {
  WithdrawalContainer,
  Header,
  Body,
  ChartContainer,
  LegendsContainer,
  LegendItem,
  LegendLabel,
  LegendValue,
  Bullet,
  ViewDetailsLink,
} from "./styles";

import Title from "../../../../components/common/Title";
import WidgetEmptyState from "../../../../components/common/WidgetEmptyState";
import Chart from "../../../../components/common/Chart";

import { constructChart, PLOT_LEGENDS } from "./helpers";
import { formatPredictiveMetrics } from "../../../../utils/predictiveAnalyticsFormatters";
import EmptyStateWithSVG from "../../../../pages/PredictiveAnalytics/components/EmptyStateWithSVG";
import { ChevronRight, Icon } from "lucide-react";

const Withdrawal = ({ data, config, setShouldScrollToTable }) => {
  const chartOptions = useMemo(() => {
    if (!data?.length || !config) return null;
    return constructChart({ data, config });
  }, [data, config]);

  return (
    <WithdrawalContainer>
      <Header>
        <Title text={config.title || ""} />
        <ViewDetailsLink onClick={() => setShouldScrollToTable?.(true)}>
          View Withdrawal Details
          <ChevronRight size={20} />
        </ViewDetailsLink>
      </Header>
      <Body>
        {!!chartOptions && (
          <ChartContainer>
            <Chart options={chartOptions} />
          </ChartContainer>
        )}
        {!chartOptions && <EmptyStateWithSVG />}

        {!!data?.[0]?.[config.entityWithdrawalKey] && (
          <LegendsContainer>
            <LegendItem>
              <LegendLabel>Average withdrawal rate: </LegendLabel>
              <LegendValue>
                {formatPredictiveMetrics({
                  value: data?.[0]?.[config.entityWithdrawalKey],
                  column: "withdrawal",
                })}
              </LegendValue>
            </LegendItem>
          </LegendsContainer>
        )}
      </Body>
    </WithdrawalContainer>
  );
};

export default Withdrawal;
