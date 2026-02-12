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
  DropContainer,
  DropValue,
  DiffContainer,
  DiffValue,
  ValueContainer,
  TitleContainer,
} from "./styles";

import Title from "../../../components/common/Title";
import EmptyText from "../../../components/common/EmptyText";
import DetailedInsights from "../../../components/common/DetailedInsights";
import WidgetEmptyState from "../../../components/common/WidgetEmptyState";
import Tooltip from "../../../components/common/Tooltip";
import WidgetDownload from "../../../components/common/WidgetDownload";
import Chart from "../../../components/common/Chart";
import Icon from "../../../components/common/Icon";

import {
  constructFunnelChart,
  parseFunnelData,
  isNullData,
  getTitleStyles,
  VIEW_MORE_DISABLED_TEXT,
} from "./helpers";

const HiringFunnelWidget = ({
  data,
  config,
  filters,
  uiConfig,
  onDetailedInisights,
  onDownload
}) => {
  const [isInfoOpen, toggleInfo] = useState(false);

  const chartData = useMemo(() => {
    if (!!data?.length && !!config) {
      const nullData = isNullData(data, config);
      if (nullData) {
        return null;
      }

      const currentData = (config?.prevCurrentKey && config?.showDiff) ? data.filter(item => item[config?.prevCurrentKey] === "Current") : data;
      const parsed = parseFunnelData(currentData, config?.dataConfig, filters?.sortOrder);
      const stats = parsed.stats;
      const options = constructFunnelChart(parsed.parsedData, config, uiConfig);

      return {
        stats,
        options,
      };
    }

    return null;
  }, [data, config, filters?.sortOrder]);

  return (
    <HiringFunnelContainer isWidgetCombined={config?.isWidgetCombined}>
      <Header>
        {!!config?.showTitle && <Title text={config.title} />}
        {!!onDownload && <WidgetDownload onDownload={onDownload} />}
      </Header>
      <Body>
        {!!chartData?.stats?.length && (
          <StatsContainer
            screenWidth={uiConfig?.width}
            isNormalWidget={!!config?.viewMore}
          >
            {!!chartData?.stats &&
              chartData.stats.map((stat, index, self) => (
                <Stats key={stat.title}>
                  <TitleContainer>
                    <Tooltip text={stat.title} position="bottom">
                      <Title
                        text={stat.title}
                        styles={getTitleStyles(self.length)}
                      />
                    </Tooltip>
                    {!!stat.infoText && (
                      <Tooltip text={stat.infoText} position={config?.tooltipStyle?.position || "bottom"} tooltipStyle={config?.tooltipStyle || {}}>
                        <Icon name="info" height={14} width={14} />
                      </Tooltip>
                    )}
                  </TitleContainer>
                  {stat.value !== 0 ? (
                    <>
                      {!!config?.showDiff ? (
                        <>
                          <ValueContainer>
                            <Value>{stat.value.toLocaleString("en-US")}</Value>
                            {index !== 0 && (!!stat.drop || !!stat.conversion) && (
                              <DropContainer>
                                {!config?.showConversion ? <Icon name="arrow-down-red" /> : null}
                                <DropValue>{config?.showConversion ? stat?.conversion : stat?.drop}</DropValue>
                              </DropContainer>
                            )}
                          </ValueContainer>
                          {!!stat.diffValue && (
                            <DiffContainer>
                              <Icon name={stat?.diffIcon} />
                              <DiffValue>{stat.diffValue}</DiffValue>
                            </DiffContainer>
                          )}
                        </>
                      ) : (
                        <>
                          <Value>{stat.value.toLocaleString("en-US")}</Value>
                          {index !== 0 ? <Stat>{stat.drop}</Stat> : null}
                        </>
                      )}
                    </>
                  ) : (
                    <EmptyText
                      text="No data"
                      style={{ width: "max-content" }}
                    />
                  )}
                </Stats>
              ))}
          </StatsContainer>
        )}
        {!!chartData?.options && <Chart options={chartData.options} />}
        {!chartData && <WidgetEmptyState />}
      </Body>
      <Footer>
        {!!config?.viewMore && !isNullData(data, config) && !!chartData && (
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
                onDetailedInisights();
              }
            }}
          >
            {isInfoOpen && (
              <>
                <InfoContainer>{VIEW_MORE_DISABLED_TEXT}</InfoContainer>
                <Arrow />
              </>
            )}
            <DetailedInsights disabled={!!filters?.isViewMoreDisabled} />
          </DetailedInsightsContainer>
        )}
      </Footer>
    </HiringFunnelContainer>
  );
};

export default HiringFunnelWidget;
