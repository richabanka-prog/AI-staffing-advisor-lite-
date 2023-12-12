import React, { useMemo, useState } from "react";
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
  InfoContainer,
  Arrow,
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
import DetailedInsights from "../../components/common/DetailedInsights";

const STATS_TITLE_STYLE = {
  overflow: "hidden",
  textOverflow: "ellipsis",
  display: "-webkit-box",
  WebkitLineClamp: 2,
  WebkitBoxOrient: "vertical",
};

const VIEW_MORE_DISABLED_TEXT =
  "Kindly choose a specific client to access detailed analytics. The Hiring Funnel details cannot be merged across multiple Mojo clients or instances.";

const HiringFunnelWidget = ({
  data,
  config,
  onViewMore,
  sortOrder,
  uiConfig,
}) => {
  const [isInfoOpen, toggleInfo] = useState(false);

  const chartData = useMemo(() => {
    if (!!data?.length && !!config) {
      console.timeEnd("Hiring funnel update run");
      const nullData = isNullData(data, config);
      if (nullData) {
        return null;
      }

      const parsed = parseFunnelData(data, config?.dataConfig, sortOrder);
      const stats = parsed.stats;
      const options = constructFunnelChart(parsed.parsedData);

      return {
        stats,
        options,
      };
    }

    return null;
  }, [data, config, sortOrder]);

  useEffect(() => {
    window.onmessage = (event) => {
      console.log("window message in hiring funnel widget", event.data)
    };
    return () => {
      window.onmessage = null;
    };
  }, [])

  return (
    <HiringFunnelContainer>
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
                  onViewMore(DASHBOARD_MAP.hiringFunnel.dashboardKey);
                }
              }}
            >
              {isInfoOpen && (
                <>
                  <InfoContainer>{VIEW_MORE_DISABLED_TEXT}</InfoContainer>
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
