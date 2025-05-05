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

import Title from "../../../components/common/Title";
import EmptyText from "../../../components/common/EmptyText";
import DetailedInsights from "../../../components/common/DetailedInsights";
import WidgetEmptyState from "../../../components/common/WidgetEmptyState";
import Tooltip from "../../../components/common/Tooltip";
import WidgetDownload from "../../../components/common/WidgetDownload";
import Chart from "../../../components/common/Chart";

import { DASHBOARD_MAP } from "../../../constants/AppConstants";
import {
  constructFunnelChart,
  parseFunnelData,
  isNullData,
  getDrop,
  getTitleStyles,
  VIEW_MORE_DISABLED_TEXT,
} from "./helpers";

const HiringFunnelWidget = ({
  data,
  config,
  onViewMore,
  sortOrder,
  uiConfig,
  onDownload
}) => {
  const [isInfoOpen, toggleInfo] = useState(false);

  const chartData = useMemo(() => {
    if (!!data?.length && !!config) {
      const nullData = isNullData(data, config);
      if (nullData) {
        return null;
      }

      const parsed = parseFunnelData(data, config?.dataConfig, sortOrder);
      const stats = parsed.stats;
      const options = constructFunnelChart(parsed.parsedData, config, uiConfig);

      return {
        stats,
        options,
      };
    }

    return null;
  }, [data, config, sortOrder]);

  return (
    <HiringFunnelContainer>
      <Header>
        {
          !!config?.showTitle && <Title text={config.title} />
        }
        {
          !!onDownload && <WidgetDownload onDownload={onDownload} />
        }
      </Header>
      <Body>
        {
          !!chartData?.stats?.length && (
            <StatsContainer
              screenWidth={uiConfig?.width}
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
                          {index !== 0 ? <Stat>{getDrop(stat.drop)}</Stat> : null}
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
      <Footer>
        {
          (!!config?.viewMore && !isNullData(data, config) && !!chartData) && (
            <DetailedInsightsContainer
              onMouseEnter={() => {
                if (config?.viewMoreDisabled) {
                  toggleInfo(true);
                }
              }}
              onMouseLeave={() => {
                if (config?.viewMoreDisabled) {
                  toggleInfo(false);
                }
              }}
              onClick={() => {
                if (!config?.viewMoreDisabled) {
                  onViewMore(DASHBOARD_MAP.hiringFunnel.dashboardKey, uiConfig);
                }
              }}
            >
              {
                isInfoOpen && (
                  <>
                    <InfoContainer>
                      {VIEW_MORE_DISABLED_TEXT}
                    </InfoContainer>
                    <Arrow />
                  </>
                )
              }
              <DetailedInsights disabled={!!config?.viewMoreDisabled} />
            </DetailedInsightsContainer>
          )
        }
      </Footer>
    </HiringFunnelContainer>
  );
};

export default HiringFunnelWidget;
