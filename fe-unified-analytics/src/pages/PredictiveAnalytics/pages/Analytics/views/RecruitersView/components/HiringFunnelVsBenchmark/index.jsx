import { useMemo, useState } from "react";

import Chart from "../../../../../../../../components/common/Chart";
import WidgetLoader from "../../../../../../../../components/common/WidgetLoader";
import { SectionCard, SectionHeader, SectionTitle, SectionSubtitle } from "../../styles";

import {
  TopBar,
  HeaderInfo,
  StatsRow,
  StatCol,
  StageTitle,
  PairRow,
  Dot,
  PairValue,
  PairDrop,
  ChartHolder,
  ToggleLabel,
  Toggle,
  Legend,
  LegendItem,
  LegendDot,
  EmptyMsg,
} from "./styles";
import { constructFunnelChart, constructFunnelStats } from "./helpers";

const COLOR_YOURS = "#A5D6A7";
const COLOR_BENCH = "#525DC2";
const COLOR_MISSED = "#388E3C";

const HiringFunnelVsBenchmark = ({ data, isLoading = false }) => {
  const [showMissed, setShowMissed] = useState(true);

  // Filter out the "Withdrawn" stage and sort by Sort By.
  const stages = useMemo(() => {
    if (!data?.length) return [];
    return [...data]
      .filter((s) => String(s["Funnel Stage"]).toLowerCase() !== "withdrawn")
      .filter((s) => s["Sort By"] !== null && s["Sort By"] !== undefined)
      .sort((a, b) => (a["Sort By"] || 0) - (b["Sort By"] || 0));
  }, [data]);

  const stats = useMemo(() => constructFunnelStats({ data: stages }), [stages]);

  const chartOptions = useMemo(
    () =>
      stages.length ? constructFunnelChart({ data: stages, showMissedEvents: showMissed }) : null,
    [stages, showMissed]
  );

  return (
    <SectionCard>
      <TopBar>
        <HeaderInfo>
          <SectionHeader>
            <SectionTitle>Your Hiring funnel vs benchmark</SectionTitle>
          </SectionHeader>
          <SectionSubtitle>
            Values are normalized to compare stage-wise drop rates. They do not represent absolute
            candidate counts.
          </SectionSubtitle>
        </HeaderInfo>
        <ToggleLabel>
          <Toggle
            type="checkbox"
            checked={showMissed}
            onChange={(e) => setShowMissed(e.target.checked)}
          />
          Show missed events
        </ToggleLabel>
      </TopBar>

      {isLoading ? (
        <WidgetLoader style={{ flex: 1, minHeight: 280 }} />
      ) : stats.length ? (
        <>
          <StatsRow $count={stats.length}>
            {stats.map((s) => (
              <StatCol key={s.title}>
                <StageTitle title={s.title}>{s.title}</StageTitle>
                <PairRow>
                  <Dot $color={COLOR_YOURS} />
                  <PairValue>{s.yourValue}%</PairValue>
                  {s.yourDrop ? <PairDrop>{s.yourDrop} ↓</PairDrop> : null}
                </PairRow>
                <PairRow>
                  <Dot $color={COLOR_BENCH} />
                  <PairValue $muted>{s.benchValue}%</PairValue>
                  {s.benchDrop ? <PairDrop>{s.benchDrop} ↓</PairDrop> : null}
                </PairRow>
              </StatCol>
            ))}
          </StatsRow>
          {chartOptions ? (
            <ChartHolder>
              <Chart options={chartOptions} />
            </ChartHolder>
          ) : null}
        </>
      ) : (
        <EmptyMsg>No funnel data available</EmptyMsg>
      )}

      <Legend>
        <LegendItem>
          <LegendDot $color={COLOR_BENCH} /> Benchmark
        </LegendItem>
        <LegendItem>
          <LegendDot $color={COLOR_YOURS} /> Your hiring funnel
        </LegendItem>
        {showMissed && (
          <LegendItem>
            <LegendDot $color={COLOR_MISSED} /> Missed events
          </LegendItem>
        )}
      </Legend>
    </SectionCard>
  );
};

export default HiringFunnelVsBenchmark;
