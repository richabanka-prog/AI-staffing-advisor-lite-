import React, { useMemo, useState } from "react";

import {
  FunnelWidgetContainer,
  TextContainer,
  HeaderContainer,
  Link,
  EmptyContainer,
  Stat,
  Stats,
  StatsContainer,
  Value,
  InfoContainer,
  Arrow,
} from "./styles";
import {
  constructFunnelChart,
  parseFunnelData,
  isNullData,
  getDrop,
} from "./helpers";

import Title from "../../../components/common/Title";
import EmptyText from "../../../components/common/EmptyText";
import { DASHBOARD_MAP } from "../../../constants/AppConstants";
import DetailedInsights from "../../../components/common/DetailedInsights";
import Chart from "../../../components/common/Chart";

const STATS_TITLE_STYLE = {
  overflow: "hidden",
  display: "-webkit-box",
  WebkitBoxOrient: "vertical",
  wordBreak: "break-all",
  width: "max-content",
};

const VIEW_MORE_DISABLED_TEXT =
  "Kindly choose a specific client to access detailed analytics. The Hiring Funnel details cannot be merged across multiple Mojo clients or instances.";

const FunnelWidget = ({
  data,
  config,
  onViewMore,
  uiConfig,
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
      const options = constructFunnelChart(parsed.parsedData);

      return {
        stats,
        options,
      };
    }

    return null;
  }, [data, config]);

  return (
    <FunnelWidgetContainer>
      <TextContainer>
        <HeaderContainer screenWidth={uiConfig?.width}>
          {!!config?.showTitle && <Title text={config.title} />}
          {!!config?.viewMore && !isNullData(data, config) && !!chartData && (
            <Link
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
              {isInfoOpen && (
                <>
                  <InfoContainer screenWidth={uiConfig?.width}>{VIEW_MORE_DISABLED_TEXT}</InfoContainer>
                  <Arrow />
                </>
              )}
              <DetailedInsights disabled={!!config?.viewMoreDisabled} />
            </Link>
          )}
        </HeaderContainer>
        {!chartData ? (
          <EmptyContainer>
            <EmptyText />
          </EmptyContainer>
        ) : null}
        <StatsContainer
          screenWidth={uiConfig?.width}
          isNormalWidget={!!config?.viewMore}
        >
          {!!chartData?.stats &&
            chartData.stats.map((stat, index) => (
              <Stats key={stat.title}>
                <Title
                  title={stat.title}
                  text={stat.title}
                  styles={STATS_TITLE_STYLE}
                />
                {stat.value !== 0 ? (
                  <>
                    <Value>{stat.value.toLocaleString("en-US")}</Value>
                    {index !== 0 ? <Stat>{getDrop(stat.drop)}</Stat> : null}
                  </>
                ) : (
                  <EmptyText text="No data" style={{ width: "max-content" }} />
                )}
              </Stats>
            ))}
        </StatsContainer>
      </TextContainer>
      <Chart options={chartData?.options} />
    </FunnelWidgetContainer>
  );
};

export default FunnelWidget;
