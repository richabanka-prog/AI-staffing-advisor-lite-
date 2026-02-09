import { useMemo } from "react";

import {
  SourcingEfficiencyWidgetContainer,
  Header,
  Body,
  ChartContainer,
  StatsContainer,
  LegendsContainer,
  Legend,
  Banner,
  LegendBullet,
  LegendText
} from "./styles";

import Title from "../../../components/common/Title";
import Chart from "../../../components/common/Chart";
import StatsCard from "../../../components/common/StatsCard";
import Icon from "../../../components/common/Icon";
import WidgetEmptyState from "../../../components/common/WidgetEmptyState";
import WidgetDownload from "../../../components/common/WidgetDownload";

import {
  constructChart,
  getStats,
  getLegends,
  getBannerText,
  isDataValid
} from "./helpers";

const SourcingEfficiencyWidget = ({
  config,
  data,
  onDownload
}) => {
  const isValid = isDataValid(data, config)
  const stats = getStats(data, config)

  const chartOptions = useMemo(() => {
    return constructChart({ data, config });
  }, [data, config]);

  const legends = getLegends(config)

  return (
    <SourcingEfficiencyWidgetContainer isEmpty={!data?.length || !chartOptions}>
      <Header>
        {!!config?.showTitle && <Title text={config?.title || ""} />}
        {
          (!!onDownload) && (
            <WidgetDownload onDownload={onDownload} />
          )
        }
      </Header>
      <Body>
        {
          (!!chartOptions && !!data?.length && !!isValid) && (
            <>
              <StatsContainer>
                <StatsCard
                  title={stats?.[0].title}
                  value={stats?.[0].value || "N/A"}
                  diff={stats?.[0].diff?.text}
                  diffIcon={stats?.[0].diff?.icon}
                  showDiff={!!stats?.[0].diff?.text}
                />
                <StatsCard
                  title={stats?.[1].title}
                  value={stats?.[1].value || "N/A"}
                  diff={stats?.[1].diff?.text}
                  diffIcon={stats?.[1].diff?.icon}
                  showDiff={!!stats?.[1].diff?.text}
                />
              </StatsContainer>
              <ChartContainer>
                <Chart options={chartOptions} />
              </ChartContainer>
            </>
          )
        }
        {
          (!!legends?.length && !!data?.length) && (
            <LegendsContainer>
              {
                legends.map((legend) => (
                  <Legend key={legend.name}>
                    <LegendBullet color={legend.color} />
                    <LegendText>{legend.name}</LegendText>
                  </Legend>
                ))
              }
            </LegendsContainer>
          )
        }
        {
          (!!data?.length && !!chartOptions && !!isValid) && (
            <Banner>
              <Icon name="info" alt="info" />
              {getBannerText(data, config)}
            </Banner>
          )
        }
        {
          (!data?.length || !chartOptions || !isValid) && (
            <WidgetEmptyState />
          )
        }
      </Body>
    </SourcingEfficiencyWidgetContainer>
  );
};

export default SourcingEfficiencyWidget;
