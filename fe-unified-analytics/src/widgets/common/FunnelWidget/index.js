import React, { useMemo } from "react";

import {
  FunnelWidgetContainer,
  ContentContainer,
  HeaderContainer,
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
} from "./helpers";

import Title from "../../../components/common/Title";
import EmptyText from "../../../components/common/EmptyText";
import Chart from "../../../components/common/Chart";

const STATS_TITLE_STYLE = {
  overflow: "hidden",
  display: "-webkit-box",
  WebkitBoxOrient: "vertical",
  wordBreak: "break-all",
  width: "max-content",
};

const FunnelWidget = ({
  data,
  config,
  onViewMore,
  uiConfig,
}) => {
  const chartData = useMemo(() => {
    if (!!data?.length && !!config) {
      const nullData = isNullData(data, config);
      if (nullData) {
        return null;
      }

      const parsed = parseFunnelData(data, config?.dataConfig);
      const stats = parsed.stats;
      const options = constructFunnelChart(parsed?.parsedData);

      return {
        stats,
        options,
      };
    }

    return null;
  }, [data, config]);

  return (
    <FunnelWidgetContainer>
      <HeaderContainer screenWidth={uiConfig?.width}>
        {
          !!config?.showTitle && <Title text={config.title} />
        }
      </HeaderContainer>
      {
        !!data?.length && (
          <ContentContainer>
            {
              !!chartData?.stats?.length && (
                <StatsContainer
                  screenWidth={uiConfig?.width}
                  isNormalWidget={!!config?.viewMore}
                >
                  {
                    !!chartData?.stats &&
                    chartData.stats.map((stat, index) => (
                      <Stats key={stat.title}>
                        <Title
                          title={stat.title}
                          text={stat.title}
                          styles={STATS_TITLE_STYLE}
                        />
                        {
                          stat.value !== 0 ? (
                            <>
                              <Value>{stat.value.toLocaleString("en-US")}</Value>
                              {index !== 0 ? <Stat>{getDrop(stat.drop)}</Stat> : null}
                            </>
                          ) : (
                            <EmptyText text="No data" style={{ width: "max-content" }} />
                          )
                        }
                      </Stats>
                    ))
                  }
                </StatsContainer>
              )
            }
            {
              !!chartData?.options && (
                <Chart options={chartData?.options} />
              )
            }
          </ContentContainer>
        )
      }
      {
        (!data?.length || !chartData) && (
          <EmptyContainer>
            <EmptyText />
          </EmptyContainer>
        )
      }
    </FunnelWidgetContainer>
  );
};

export default FunnelWidget;
