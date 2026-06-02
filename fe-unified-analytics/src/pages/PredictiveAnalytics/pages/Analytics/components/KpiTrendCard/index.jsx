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
  ChangeRow,
  BenchmarkLine,
  BenchmarkValue,
  ChartContainer,
  EmptyMsg,
} from "./styles";
import { buildSparklineOptions, parseKpi } from "./helpers";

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
    const { valueRaw, previousRaw } = stat;
    if (
      valueRaw === null ||
      previousRaw === null ||
      previousRaw === 0 ||
      !Number.isFinite(valueRaw) ||
      !Number.isFinite(previousRaw)
    ) {
      return null;
    }
    const pct = ((valueRaw - previousRaw) / Math.abs(previousRaw)) * 100;
    const absPct = Math.abs(pct);
    // Rounded display value; if it rounds to 0 there is effectively no change.
    const display = absPct < 1 ? absPct.toFixed(1) : Math.round(absPct).toString();
    const noChange = parseFloat(display) === 0;
    const isUp = pct > 0;
    const direction = noChange
      ? "neutral"
      : diffType === "reverse"
        ? isUp
          ? "bad"
          : "good"
        : isUp
          ? "good"
          : "bad";
    return { isUp, direction, display, noChange };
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
          <Value>{stat.value}</Value>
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
