import React, { useMemo, useState, useEffect } from "react";

import {
  HiringFunnelContainer,
  Header,
  Body,
  Stat,
  Stats,
  StatsContainer,
  Value,
  StatTitle,
  ChartContainer,
  StatContainer,
  DropContainer,
  InfoContainer,
  Content,
  InfoValue,
  LegendsContainer,
  Legend,
  Bullet,
  LegendText,
  MetricsContainer,
  MetricHeader,
  MetricLabel,
  MetricValue,
  WidgetsBodyContainer,
  Separator,
  WidgetHeaderContainer,
  TabsContainer,
  Divider,
  IContainer,
  Arrow,
} from "./styles";

import Title from "../../../../components/common/Title";
import EmptyText from "../../../../components/common/EmptyText";
import WidgetEmptyState from "../../../../components/common/WidgetEmptyState";
import Tooltip from "../../../../components/common/Tooltip";
import Chart from "../../../../components/common/Chart";
import Dropdown from "../../../../components/common/Dropdown";
import Icon from "../../../../components/common/Icon";
import Tab from "../../../../components/common/Tab";

import {
  constructFunnelChart,
  constructFunnelStats,
  constructSourceChart,
  constructSourceLegends,
  DATE_RANGE_FUNNEL_INFO_TEXT,
  getLegendOption,
  parseMetrics,
  TABS,
  UP_TO_DATE_FUNNEL_INFO_TEXT,
} from "./helpers";
import {
  formatNumberThousandSeparatedWithoutCurrency,
  getCurrencyKey,
} from "../../../../utils/helpers";
import DropdownWithMultiSelect from "../../../../components/common/DropdownWithMultiSelect";
import { css } from "styled-components";
import Checkbox from "../../../../components/common/Checkbox";

const CUSTOM_OPTIONS_CONTAINER_STYLE = {
  left: 0,
  right: "auto",
  maxHeight: "30vh",
};

const tabOptionsStyle = () => {
  return css`
    padding: 0.5rem 1rem;
    background-color: #ffffff;
    color: ${(props) =>
      props.active ? "#283593" : props.disabled ? "#252F3F66" : "#252F3F"};
    border-bottom: ${(props) =>
      props.active
        ? "2px solid #283593"
        : props.disabled
          ? "none"
          : "2px solid #FFFFFF"};
  `;
};

const SourceAndFunnelWidget = ({
  dataSource,
  dataFunnel,
  configSource,
  configFunnel,
  filters,
  onFilterChange,
}) => {
  const [selectedMetric, setSelectedMetric] = useState(null);
  const [selectedFilters, setSelectedFilters] = useState(null);
  const [activeTab, setActiveTab] = useState(TABS[0]);
  const [showBackfill, toggleBackfill] = useState(false);
  const [isInfoHovering, toggleHovering] = useState(false);

  const funnelChartOptions = useMemo(() => {
    if (!dataFunnel?.length || !configFunnel) return null;
    return constructFunnelChart({ data: dataFunnel, config: configFunnel, showBackfill });
  }, [dataFunnel, configFunnel, showBackfill]);

  const funnelStats = useMemo(() => {
    if (!dataFunnel?.length || !configFunnel) return null;
    return constructFunnelStats({ data: dataFunnel, config: configFunnel });
  }, [dataFunnel, configFunnel]);

  const withdraws = useMemo(() => {
    if (!dataFunnel?.length || !configFunnel) return null;
    return dataFunnel.find(
      (item) => item[configFunnel.titleKey] === configFunnel.withdrawsKey
    )?.[configFunnel.statKey];
  }, [dataFunnel, configFunnel]);

  const sourceMetrics = useMemo(() => {
    if (!dataSource?.length || !configSource) return [];
    return parseMetrics({
      data: dataSource,
      config: configSource,
      filters: selectedFilters,
      type: "standard",
    });
  }, [dataSource, configSource, selectedFilters]);

  const sourceChartOptions = useMemo(() => {
    if (!dataSource?.length || !configSource) return null;
    return constructSourceChart({
      data: dataSource,
      config: configSource,
      filters: selectedFilters,
    });
  }, [dataSource, configSource, selectedFilters]);

  const legends = useMemo(() => {
    if (!selectedMetric) return [];
    return constructSourceLegends({ selectedFilters });
  }, [selectedFilters]);

  const handleTabChange = (tab) => {
    setActiveTab(tab);
    onFilterChange([
      {
        field: configSource.sourceUpdateKey,
        value: tab.key,
      },
      {
        field: configSource.tableSourceUpdateKey,
        value: tab.key,
      },
    ]);
  };

  const handleSourceFilterChange = (option) => {
    setSelectedFilters(option);
  };

  useEffect(() => {
    if (!!configSource?.options?.length) {
      setSelectedMetric(configSource?.options[0]);
    }
  }, [JSON.stringify(configSource)]);

  useEffect(() => {
    if (!!filters?.source) {
      const tab = TABS?.find((o) => o.key === filters?.source);
      setActiveTab(tab || TABS[2]);
    } else {
      setActiveTab(TABS[2]);
    }
  }, [JSON.stringify(filters)]);

  useEffect(() => {
    if (!!configSource?.options?.length) {
      setSelectedFilters(configSource?.options?.slice(0, 2));
    }
  }, [configSource]);

  return (
    <HiringFunnelContainer isEmpty={!dataFunnel?.length || !funnelChartOptions}>
      <Header>
        <TabsContainer>
          <Tab
            options={TABS}
            selected={activeTab.title}
            onTabChange={handleTabChange}
            tabOptionStyle={tabOptionsStyle}
          />
        </TabsContainer>
        <Divider />
      </Header>
      <WidgetsBodyContainer>
        <Body>
          <WidgetHeaderContainer>
            <Title text={configSource?.title || ""} />
            <DropdownWithMultiSelect
              idKey="display"
              valueKey="display"
              selected={selectedFilters}
              options={configSource?.options}
              displayFormatter={() => getLegendOption(selectedFilters)}
              onChange={handleSourceFilterChange}
              customOptionsContainerStyle={{
                padding: "4px",
                zIndex: "4"
              }}
              customOptionStyle={{
                gap: "0",
              }}
              maxSelectionLimit={2}
              minSelectionLimit={2}
              disabledTextColor="#A0AEC0"
            />
          </WidgetHeaderContainer>
          {!!sourceChartOptions && (
            <>
              <MetricsContainer>
                {sourceMetrics.map((item) => (
                  <MetricHeader key={item.name}>
                    <MetricLabel>{item.name}</MetricLabel>
                    <MetricValue>{item.value}</MetricValue>
                  </MetricHeader>
                ))}
              </MetricsContainer>
              <ChartContainer>
                <div style={{ width: "100%", marginTop: "4rem" }}>
                  <Chart options={sourceChartOptions} />
                </div>
              </ChartContainer>
              <LegendsContainer>
                {legends.map((legend, idx) => (
                  <Legend key={idx}>
                    <Bullet color={legend.color} />
                    <LegendText>{legend.label}</LegendText>
                  </Legend>
                ))}
              </LegendsContainer>
            </>
          )}
          {!sourceChartOptions && <WidgetEmptyState />}
        </Body>
        <Separator />
        <Body>
          <WidgetHeaderContainer>
            <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
              <Title text={configFunnel?.title || ""} />
              <Icon
                name="info"
                width={20}
                height={20}
                onMouseEnter={() => toggleHovering(true)}
                onMouseLeave={() => toggleHovering(false)}
              />
              {
                isInfoHovering && (
                  <>
                    <IContainer>
                      {filters?.upToDateParam === "yes" ? UP_TO_DATE_FUNNEL_INFO_TEXT : DATE_RANGE_FUNNEL_INFO_TEXT}
                    </IContainer>
                    <Arrow />
                  </>
                )
              }
            </div>
            <Checkbox
              label="Show backfill"
              checked={showBackfill}
              onChange={() => toggleBackfill(!showBackfill)}
              onClick={() => toggleBackfill(!showBackfill)}
            />
          </WidgetHeaderContainer>
          {!!dataFunnel?.length && (
            <InfoContainer>
              Total application withdrawals :
              <InfoValue>{withdraws?.toLocaleString()}</InfoValue>
            </InfoContainer>
          )}
          {!!dataFunnel?.length &&
            funnelStats?.length &&
            !!funnelChartOptions && (
              <Content>
                {!!funnelChartOptions && (
                  <ChartContainer>
                    <Chart options={funnelChartOptions} />
                  </ChartContainer>
                )}
                {!!funnelStats?.length && !!funnelChartOptions && (
                  <StatsContainer
                    style={{ height: `${funnelChartOptions?.chart?.height}px` }}
                  >
                    {funnelStats.map((stat, index, self) => (
                      <Stats key={stat.name}>
                        {/* <Tooltip text={stat.name} position="bottom"> */}
                        <StatTitle>{stat.name}</StatTitle>
                        {/* </Tooltip> */}
                        {stat.value !== 0 ? (
                          <StatContainer>
                            <Value>
                              {formatNumberThousandSeparatedWithoutCurrency(
                                stat.value,
                                "compact"
                              )}
                            </Value>
                            <DropContainer>
                              {!!stat?.drop && <Icon name="redDown" />}
                              <Stat>{stat.drop}</Stat>
                            </DropContainer>
                          </StatContainer>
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
              </Content>
            )}
          {!funnelChartOptions && <WidgetEmptyState />}
        </Body>
      </WidgetsBodyContainer>
    </HiringFunnelContainer>
  );
};

export default SourceAndFunnelWidget;
