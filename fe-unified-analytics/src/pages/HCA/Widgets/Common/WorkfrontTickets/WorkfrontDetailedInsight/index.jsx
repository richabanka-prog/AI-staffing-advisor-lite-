import React, { useMemo } from "react";
import Chart from "../../../../../../components/common/Chart";
import { getIconUrl } from "../../../../../../constants/ApiRoutes";
import SimpleTableWidget from "../../SimpleTableWidget";
import { getLegends } from "../helpers";
import {
   BreadownByTableData,
   StatsData,
   constructStackedAreaChart,
   getStackedAreaChartData,
} from "./helpers";
import {
   ChartContainer,
   ContentContainer,
   DescriptionIcon,
   DetailedInsightContainer,
   Row,
   SkeletonContainer,
   StatCard,
   StatDiff,
   StatTitle,
   StatValue,
   StatsContainer
} from "./styles";

const WorkfrontDetailedInsight = () => {
  const chartData = getStackedAreaChartData();
  const chartOptions = useMemo(() => {
    if (!chartData?.length) return null;

    // Use stacked area chart for this widget
    return constructStackedAreaChart({
      data: chartData,
    });
  }, [chartData]);

  const legends = getLegends({ data: chartData });

  return (
    <DetailedInsightContainer>
      <StatsContainer>
        {StatsData.map((stat) => (
          <StatCard key={stat.title}>
            <StatTitle>{stat.title}</StatTitle>
            <StatValue style={{ color: stat.color }}>{stat.value}</StatValue>
            <StatDiff>
              {stat.showDiffIcon && (
                <DescriptionIcon
                  src={getIconUrl(stat.diffValue > 0 ? "greenUp" : "redDown")}
                  alt={stat.title}
                />
              )}
              {stat.diff}
            </StatDiff>
          </StatCard>
        ))}
      </StatsContainer>
      <ContentContainer className="content-container">
          <Row>
              <SkeletonContainer
                style={{ flex: 1 }}
              >
                <Chart options={chartOptions} />
              </SkeletonContainer>
          </Row>
      </ContentContainer>
      <ContentContainer>
        <Row>
          <SkeletonContainer
            style={{ flex: 1 }}
          >
            <SimpleTableWidget data={BreadownByTableData} />
          </SkeletonContainer>
        </Row>
      </ContentContainer>
    </DetailedInsightContainer>
  );
};

export default WorkfrontDetailedInsight;
