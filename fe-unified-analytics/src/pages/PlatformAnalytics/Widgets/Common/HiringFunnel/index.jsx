import React, { useMemo, useState } from "react";

import {
  Body,
  Header,
  HiringFunnelContainer,
  Stat,
  Stats,
  StatsContainer,
  Value
} from "./styles";

import Chart from "../../../../../components/common/Chart";
import EmptyText from "../../../../../components/common/EmptyText";
import Title from "../../../../../components/common/Title";
import Tooltip from "../../../../../components/common/Tooltip";
import WidgetEmptyState from "../../../../../components/common/WidgetEmptyState";

import {
  constructFunnelChart,
  getTitleStyles,
  isNullData,
  parseFunnelData
} from "./helpers";

const HiringFunnelWidget = ({
  data,
  config
}) => {
  const [isInfoOpen, toggleInfo] = useState(false);

  const chartData = useMemo(() => {
    if (!!data?.length && !!config) {
      const nullData = isNullData(data, config);
      if (nullData) {
        return null;
      }

      const parsed = parseFunnelData(data, config?.dataConfig);
      const stats = parsed.stats;
      const options = constructFunnelChart(parsed.parsedData, config);

      return {
        stats,
        options,
      };
    }

    return null;
  }, [data, config]);

  return (
    <HiringFunnelContainer>
      <Header>
        {
          !!config?.showTitle && <Title text={config.title} />
        }
      </Header>
      <Body>
        {
          !!chartData?.stats?.length && (
            <StatsContainer
              isNormalWidget={!!config?.viewMore}
            >
              {
                !!chartData?.stats && (

                  chartData.stats.map((stat, index, self) => (
                    <Stats key={stat.title}>
                      <Tooltip text={stat.title} position="bottom">
                        <Title
                          title={stat.title}
                          text={stat.title}
                          styles={getTitleStyles(self.length)}
                        />
                      </Tooltip>
                      {stat.value !== 0 ? (
                        <>
                          <Value>{stat.value.toLocaleString("en-US")}</Value>
                          {index !== 0 ? <Stat>{stat.drop}</Stat> : null}
                        </>
                      ) : (
                        <EmptyText text="No data" style={{ width: "max-content" }} />
                      )}
                    </Stats>
                  ))
                )
              }
            </StatsContainer>
          )
        }
        {
          !!chartData?.options && <Chart options={chartData.options} />
        }
        {
          !chartData && <WidgetEmptyState />
        }
      </Body>
    </HiringFunnelContainer>
  );
};

export default HiringFunnelWidget;
