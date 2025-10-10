import React, { useMemo, useState } from "react";

import {
  HiringFunnelContainer,
  Header,
  Body,
  Footer,
  DetailedInsightsContainer,
  Stat,
  Stats,
  StatsContainer,
  Value,
  InfoContainer,
  Arrow,
} from "./styles";

import Title from "../../../../../components/common/Title";
import EmptyText from "../../../../../components/common/EmptyText";
import DetailedInsights from "../../../../../components/common/DetailedInsights";
import WidgetEmptyState from "../../../../../components/common/WidgetEmptyState";
import Tooltip from "../../../../../components/common/Tooltip";
import WidgetDownload from "../../../../../components/common/WidgetDownload";
import Chart from "../../../../../components/common/Chart";

import { DASHBOARD_MAP } from "../../../../../constants/AppConstants";
import {
  constructFunnelChart,
  parseFunnelData,
  isNullData,
  getTitleStyles,
  VIEW_MORE_DISABLED_TEXT,
  constructTimeChart,
  parseTimeData,
} from "./helpers";

const HistoricHiringFunnelWidget = ({
  data,
  config,
  uiConfig
}) => {

   console.log({ data, config, uiConfig });
  const [isInfoOpen, toggleInfo] = useState(false);

  const funnelChartData = useMemo(() => {
    if (!!data?.length && !!config) {
      const nullData = isNullData(data, config);
      if (nullData) {
        return null;
      }

      const parsed = parseFunnelData(data, config?.dataConfig);
      const stats = parsed.stats;
      const options = constructFunnelChart(parsed.parsedData, config, uiConfig);

      return {
        stats,
        options,
      };
    }

    return null;
  }, [data, config]);

  const timeChartData = useMemo(() => {
    if (!!data?.length && !!config?.timeToFillKey) {
      const timeChartOptions = constructTimeChart(data, config, uiConfig);
      const timeData = parseTimeData(data, config);
      
      return {
        options: timeChartOptions,
        data: timeData
      };
    }
    return null;
  }, [data, config, uiConfig]);

  return (
    <HiringFunnelContainer>
      <Header>
        {
          !!config?.showTitle && <Title text={config.title} />
        }
      </Header>
      <Body>
        {
          !!funnelChartData?.stats?.length && (
            <StatsContainer
              screenWidth={uiConfig?.width}
              isNormalWidget={!!config?.viewMore}
            >
              {
                !!funnelChartData?.stats && (

                  funnelChartData.stats.map((stat, index, self) => (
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
          !!funnelChartData?.options && <Chart options={funnelChartData.options} />
        }
        {
          !!timeChartData?.options && (
            <> 
            <Header>
              <Title text="Time taken in each step" />
            </Header>
            <Body>
              {
                !!timeChartData?.options && <Chart options={timeChartData.options} />
              }
            </Body>
            </>
          )
        }
        {
          !funnelChartData && <WidgetEmptyState />
        }
      </Body>
    </HiringFunnelContainer>
  );
};

export default HistoricHiringFunnelWidget;
