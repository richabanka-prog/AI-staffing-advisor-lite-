import { useMemo } from "react";
import { ArrowUp, ArrowDown } from "lucide-react";

import Chart from "../../../../../../components/common/Chart";
import WidgetLoader from "../../../../../../components/common/WidgetLoader";

import {
  Card,
  HeaderRow,
  IconWrapper,
  Title,
  Value,
  ValueUnit,
  ChangeRow,
  BenchmarkLine,
  BenchmarkValue,
  ChartContainer,
  EmptyMsg,
} from "./styles";
import { buildSparklineOptions, parseKpi } from "./helpers";
import { computeMetricDelta } from "../../../../metricDelta";

const KpiTrendCard = ({
  data,
  isLoading = false,
  title,
  icon,
  iconColor,
  fillIcon = false,
  valueKey,
  dateKey = "event Date",
  prevCurrentKey = "prev_current",
  benchmarkKey,
  showBenchmark = false,
  hideBenchmarkSeries = false,
  hideDiff = false,
  overallKey,
  format = "number",
  aggregation = "latest",
  diffType = "normal",
  // Optional unit shown after the value (e.g. "days" for Average time to fill).
  unit = "",
}) => {
  const stat = useMemo(
    () =>
      parseKpi({
        data,
        valueKey,
        dateKey,
        prevCurrentKey,
        benchmarkKey: showBenchmark ? benchmarkKey : null,
        overallKey,
        format,
        aggregation,
      }),
    [
      data,
      valueKey,
      dateKey,
      prevCurrentKey,
      benchmarkKey,
      showBenchmark,
      overallKey,
      format,
      aggregation,
    ]
  );

  const sparkline = useMemo(
    () =>
      buildSparklineOptions({
        data,
        valueKey,
        dateKey,
        benchmarkKey: showBenchmark && !hideBenchmarkSeries ? benchmarkKey : null,
        metricTitle: title,
      }),
    [data, valueKey, dateKey, benchmarkKey, showBenchmark, hideBenchmarkSeries, title]
  );

  const diff = useMemo(() => {
    // Math + edge cases are shared with the Overview ChangeIndicator (single source of truth).
    const delta = computeMetricDelta(stat.valueRaw, stat.previousRaw, { diffType });
    if (!delta) return null;
    // Analytics presentation uses `display` for the percentage label.
    return {
      isUp: delta.isUp,
      direction: delta.direction,
      display: delta.percentDisplay,
      noChange: delta.noChange,
    };
  }, [stat, diffType]);

  const ChangeArrow = diff?.isUp ? ArrowUp : ArrowDown;
  const arrowColor = diff?.direction === "good" ? "#16a34a" : "#dc2626";

  const hasData = stat.valueRaw !== null && Number.isFinite(stat.valueRaw);

  return (
    <Card>
      <HeaderRow>
        <IconWrapper $color={iconColor} $fillIcon={fillIcon}>
          {icon}
        </IconWrapper>
        <Title>{title}</Title>
      </HeaderRow>

      {isLoading ? (
        <WidgetLoader style={{ flex: 1, minHeight: 80 }} />
      ) : hasData ? (
        <>
          <Value>
            {stat.value}
            {unit ? <ValueUnit>{unit}</ValueUnit> : null}
          </Value>
          {!hideDiff && diff ? (
            <ChangeRow $direction={diff.direction}>
              {diff.noChange ? (
                <span>No change</span>
              ) : (
                <>
                  <ChangeArrow size={12} color={arrowColor} />
                  <span>{diff.display}% from last period</span>
                </>
              )}
            </ChangeRow>
          ) : null}

          {showBenchmark && stat.benchmarkRaw !== null ? (
            <BenchmarkLine>
              Benchmark: <BenchmarkValue>{stat.benchmark}</BenchmarkValue>
            </BenchmarkLine>
          ) : null}

          {sparkline ? (
            <ChartContainer>
              <Chart options={sparkline} />
            </ChartContainer>
          ) : null}
        </>
      ) : (
        <EmptyMsg>No data available</EmptyMsg>
      )}
    </Card>
  );
};

export default KpiTrendCard;
