import React, { useMemo, useState } from "react";

import {
  FunnelContainer,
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
  constructChart,
  parseFunnelData,
  isNullData,
  getTitleStyles,
  VIEW_MORE_DISABLED_TEXT,
} from "./helpers";

const FunnelWidget = ({
  data,
  config,
  filters,
  onDetailedInisights,
  onDownload
}) => {
  const [isInfoOpen, toggleInfo] = useState(false);
  const [chartWidth, setChartWidth] = useState(0);

  const chartData = useMemo(() => {
    if (!!data?.length && !!config) {
      const nullData = isNullData(data, config);
      if (nullData) {
        return null;
      }

      const parsed = parseFunnelData(data, config?.dataConfig, filters?.sortOrder);
      const stats = parsed.stats;
      const options = constructChart({ data: parsed.parsedData, config, onLoad: setChartWidth });

      return {
        stats,
        options,
      };
    }

    return null;
  }, [data, config, filters?.sortOrder, setChartWidth]);

  const statWidth = (chartWidth / chartData?.stats?.length)

  return (
    <FunnelContainer>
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
              style={{ width: `${chartWidth}px` }}
              isNormalWidget={!!config?.viewMore}
            >
              {
                !!chartData?.stats && (
                  chartData.stats.map((stat, index, self) => (
                    <Stats key={stat.title} style={{ width: `${statWidth}px` }}>
                      <Tooltip text={stat.title} position="bottom">
                        <Title
                          title={stat.title}
                          text={stat.title}
                          styles={getTitleStyles(self.length, statWidth)}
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
      <Footer>
        {
          (!!config?.viewMore && !isNullData(data, config) && !!chartData) && (
            <DetailedInsightsContainer
              onMouseEnter={() => {
                if (filters?.isViewMoreDisabled) {
                  toggleInfo(true);
                }
              }}
              onMouseLeave={() => {
                if (filters?.isViewMoreDisabled) {
                  toggleInfo(false);
                }
              }}
              onClick={() => {
                if (!filters?.isViewMoreDisabled) {
                  onDetailedInisights(DASHBOARD_MAP.hiringFunnel.dashboardKey);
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
              <DetailedInsights disabled={!!filters?.isViewMoreDisabled} />
            </DetailedInsightsContainer>
          )
        }
      </Footer>
    </FunnelContainer>
  );
};

export default FunnelWidget;
