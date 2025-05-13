import React, { useMemo, useState } from "react";
import Highcharts from "highcharts";
import HighchartsReact from "highcharts-react-official";

import {
  HiringFunnelContainer,
  TextContainer,
  HeaderContainer,
  Link,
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

import Title from "../../../../components/common/Title";
import EmptyText from "../../../../components/common/EmptyText";
import { DASHBOARD_MAP } from "../../../../constants/AppConstants";
import DetailedInsights from "../../../../components/common/DetailedInsights";
import WidgetEmptyState from "../../../../components/common/WidgetEmptyState";
import Tooltip from "../../../../components/common/Tooltip";
import Download from "../../../../components/common/WidgetDownload";

const getTitleStyles = (count) => {
  if (count <= 4) return {}
  return {
    overflow: "hidden",
    wordBreak: "break-all",
    width: "110px",
    textOverflow: "ellipsis",
    whiteSpace: "nowrap",
  };
}

const VIEW_MORE_DISABLED_TEXT =
  "Kindly choose a specific client to access detailed analytics. The Hiring Funnel details cannot be merged across multiple Mojo clients or instances.";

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
      <TextContainer>
        <HeaderContainer screenWidth={uiConfig?.width}>
          {!!config?.showTitle && <Title text={config.title} />}
          {
            !!onDownload && (
              <Download onDownload={onDownload} />
            )
          }
        </HeaderContainer>
        {
          !!chartData?.stats?.length && (
            <StatsContainer
              screenWidth={uiConfig?.width}
              isNormalWidget={!!config?.viewMore}
            >
              {!!chartData?.stats &&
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
                ))}
            </StatsContainer>
          )
        }
      </TextContainer>
      {!!chartData?.options && (
        <HighchartsReact highcharts={Highcharts} options={chartData.options} />
      )}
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
              <InfoContainer screenWidth={uiConfig?.width}>
                {VIEW_MORE_DISABLED_TEXT}
              </InfoContainer>
              <Arrow />
            </>
          )}
          <DetailedInsights disabled={!!config?.viewMoreDisabled} />
        </Link>
      )}
      {!chartData ? (
        <WidgetEmptyState />
      ) : null}
    </HiringFunnelContainer>
  );
};

export default HiringFunnelWidget;
