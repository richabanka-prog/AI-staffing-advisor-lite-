import React, { useMemo } from "react";
import Highcharts from "highcharts";
import HighchartsReact from "highcharts-react-official";

import {
  HiringFunnelContainer,
  TextContainer,
  HeaderContainer,
  Link,
  EmptyContainer,
  Stat,
  Stats,
  StatsContainer,
  Value,
} from "./styles";
import {
  constructFunnelChart,
  parseFunnelData,
  isNullData,
  getDrop,
} from "./helper";

import Title from "../../components/common/Title";
import EmptyText from "../../components/common/EmptyText";
import { DASHBOARD_MAP } from "../../constants/AppConstants";

const HiringFunnelWidget = ({ data, config, filters, onViewMore }) => {
  const chartData = useMemo(() => {
    if (!!data?.length) {
      const nullData = isNullData(data);
      if (nullData) {
        return null;
      }

      const parsed = parseFunnelData(data, config?.dataConfig, filters);
      const stats = parsed.stats;
      const options = constructFunnelChart(parsed.parsedData);

      return {
        stats,
        options,
      };
    }

    return null;
  }, [data, config, filters]);

  return (
    <HiringFunnelContainer>
      <TextContainer>
        <HeaderContainer>
          {config.showTitle && <Title text={config.title} />}
          {config.viewMore && !isNullData(data) && (
            <Link
              onClick={() =>
                onViewMore(DASHBOARD_MAP.hiringFunnel.dashboardKey)
              }
            >
              View more
            </Link>
          )}
        </HeaderContainer>
        {!chartData ? (
          <EmptyContainer>
            <EmptyText />
          </EmptyContainer>
        ) : null}
        <StatsContainer>
          {!!chartData?.stats &&
            chartData.stats.map((stat) => (
              <Stats key={stat.title}>
                <Title text={stat.title} />
                {stat.value !== 0 ? (
                  <>
                    <Value>{stat.value.toLocaleString("en-US")}</Value>
                    <Stat>{getDrop(stat.drop)}</Stat>
                  </>
                ) : (
                  <EmptyText text="No data" />
                )}
              </Stats>
            ))}
        </StatsContainer>
      </TextContainer>
      {!!chartData?.options && (
        <HighchartsReact highcharts={Highcharts} options={chartData.options} />
      )}
    </HiringFunnelContainer>
  );
};

export default HiringFunnelWidget;
