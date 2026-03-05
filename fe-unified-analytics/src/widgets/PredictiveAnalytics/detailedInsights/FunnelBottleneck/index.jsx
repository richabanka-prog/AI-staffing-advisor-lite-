import { useMemo, useState } from "react";

import {
  FunnelBottleneckContainer,
  Header,
  Subtitle,
  Body,
  ChartContainer,
  TitleContainer,
  LegendsContainer,
  LegendItem,
  Bullet,
  LegendLabel,
  StatsContainer,
  Stats,
  Value,
  Drop,
  ValueContainer,
  DropContainer,
  OverallValue,
  InfoContainer,
  Arrow,
} from "./styles";

import Title from "../../../../components/common/Title";
import Chart from "../../../../components/common/Chart";
import WidgetEmptyState from "../../../../components/common/WidgetEmptyState";
import Icon from "../../../../components/common/Icon";

import {
  BOTTLENECK_MESSAGE,
  constructChart,
  constructStats,
  LEGENDS,
} from "./helpers";
import EmptyStateWithSVG from "../../../../pages/PredictiveAnalytics/components/EmptyStateWithSVG";
import { fontGrid } from "@mui/material/styles/cssUtils";
import { Box, Tooltip, Typography } from "@mui/material";
import MagicAiIcon from "../../../../pages/PredictiveAnalytics/components/MagicAiIcon";
import LightTooltip from "../../../../pages/PredictiveAnalytics/components/LightTooltip";

const FunnelBottleneck = ({ data, insight, config }) => {
  console.log({ data, insight, config }, "data, insight, config");
  const [chartWidth, setChartWidth] = useState(0);
  const [isInfoHovering, toggleHovering] = useState(false);

  const stats = useMemo(() => {
    if (!data?.length || !config) return null;
    return constructStats({ data, config, insight });
  }, [data, config, insight]);

  const chartOptions = useMemo(() => {
    if (!data?.length || !config) return null;
    return constructChart({ data, config, onLoad: setChartWidth });
  }, [data, config]);

  const statWidth = chartWidth / stats?.length;

  console.log(stats, "statststs");

  return (
    <FunnelBottleneckContainer isEmpty={!data?.length || !chartOptions}>
      <Header>
        <TitleContainer>
          <Title text={config?.title || ""} />
          <Subtitle>
            This chart compares the average funnel metrics for orders with
            funnel bottlenecks against those without.
          </Subtitle>
        </TitleContainer>
      </Header>
      <Body>
        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            gap: "8px",
          }}
        >
          {!!stats?.length &&
            stats?.map((stat) =>
              stat?.isBottleneck ? (
                <Box
                  sx={{
                    padding: "12px",
                    borderRadius: "8px",
                    backgroundColor: "#E8EAF640",
                    display: "flex",
                    flexDirection: "column",
                    gap: "8px",
                  }}
                >
                  <Box
                    key={stat?.title}
                    sx={{
                      display: "flex",
                      flexDirection: "row",
                      gap: "4px",
                      alignItems: "center",
                    }}
                  >
                    <MagicAiIcon width={17} height={20} />
                    {/* <Icon name="ai-large" height={12} width={12} /> */}
                    <Typography
                      variant="body1SemiBold"
                      sx={{
                        background:
                          "linear-gradient(to right, #1976D2, #283593, #EC407A)",
                        WebkitBackgroundClip: "text",
                        backgroundClip: "text",
                        color: "transparent",
                      }}
                    >
                      {stat.title}
                    </Typography>
                    <Typography variant="body1Regular" color="text.dark">
                      : This stage has significantly lower conversion rate
                      compared to the funnel of healthy orders
                    </Typography>
                  </Box>
                  <Box
                    sx={{
                      display: "flex",
                      flexDirection: "row",
                      alignItems: "center",
                      gap: "48px",
                      width: "100%",
                    }}
                  >
                    <Typography variant="body1Regular" color="text.main">
                      Affected orders avg:&nbsp;
                      <Typography
                        variant="body1Regular"
                        color="error.main"
                        component={"span"}
                      >
                        {stat.drop} drop
                      </Typography>
                    </Typography>
                    <Typography variant="body1Regular" color="text.main">
                      <Typography
                        variant="body1Regular"
                        color="#CBD5E0"
                        component={"span"}
                      >
                        ──
                      </Typography>
                      Vs
                      <Typography
                        variant="body1Regular"
                        color="#CBD5E0"
                        component={"span"}
                      >
                        ──
                      </Typography>
                    </Typography>
                    <Typography variant="body1Regular" color="text.main">
                      Healthy orders avg:&nbsp;
                      <Typography
                        variant="body1Regular"
                        color="text.darker"
                        component={"span"}
                      >
                        {stat.overallDrop} drop
                      </Typography>
                    </Typography>
                  </Box>
                </Box>
              ) : null,
            )}

          {!!stats?.length && (
            <StatsContainer style={{ width: `${chartWidth}px` }}>
              {stats.map((stat, index, self) => (
                <Stats
                  key={stat.title}
                  style={{ width: `${statWidth}px` }}
                  onMouseEnter={() => {
                    if (stat.isBottleneck) {
                      toggleHovering(true);
                    }
                  }}
                  onMouseLeave={() => {
                    if (stat.isBottleneck) {
                      toggleHovering(false);
                    }
                  }}
                >
                  <LightTooltip title={stat.title} placement="bottom" arrow>
                    <Typography
                      variant="body1SemiBold"
                      sx={{
                        overflow: "hidden",
                        wordBreak: "break-all",
                        textOverflow: "ellipsis",
                        whiteSpace: "nowrap",
                        ...(stat.isBottleneck
                          ? {
                              background:
                                "linear-gradient(to right, #1976D2, #283593, #EC407A)",
                              WebkitBackgroundClip: "text",
                              backgroundClip: "text",
                              color: "transparent",
                            }
                          : { color: "#374151" }),
                        cursor: stat.isBottleneck ? "pointer" : "default",
                      }}
                    >
                      {stat.title}
                    </Typography>
                  </LightTooltip>
                  {isInfoHovering && stat.isBottleneck && (
                    <>
                      <InfoContainer
                        isFirst={index === 0}
                        isLast={index === self.length - 1}
                      >
                        {`The ${stat.title} ${BOTTLENECK_MESSAGE} ${stat.title} issue`}
                      </InfoContainer>
                      {/* <Arrow /> */}
                    </>
                  )}
                </Stats>
              ))}
            </StatsContainer>
          )}
        </Box>
        {!!chartOptions && (
          <ChartContainer>
            <Chart options={chartOptions} />
          </ChartContainer>
        )}
        {!chartOptions && <EmptyStateWithSVG />}
        {!!data?.length && (
          <LegendsContainer>
            {LEGENDS.map((legend) => (
              <LegendItem key={legend.label}>
                <Bullet color={legend.color} />
                <LegendLabel>{legend.label}</LegendLabel>
              </LegendItem>
            ))}
          </LegendsContainer>
        )}
      </Body>
    </FunnelBottleneckContainer>
  );
};

export default FunnelBottleneck;
