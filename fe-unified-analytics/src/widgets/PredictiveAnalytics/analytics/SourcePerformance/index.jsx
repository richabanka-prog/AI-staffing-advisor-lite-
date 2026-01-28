import React, { useState, useMemo, useEffect } from 'react';

import {
  SourcePerformanceBreakdownContainer,
  Header,
  Body,
  MetricsContainer,
  MetricHeader,
  MetricLabel,
  MetricValue,
  ChangeIndicator,
  ChartContainer,
  TabsContainer,
  Tab,
  LegendsContainer,
  Legend,
  Bullet,
  LegendText,
} from './styles';

import Dropdown from '../../../../components/common/Dropdown';
import Chart from '../../../../components/common/Chart';
import WidgetEmptyState from '../../../../components/common/WidgetEmptyState';

import { constructChart, parseMetrics, TABS, constructLegends } from './helpers';
import EmptyStateWithSVG from '../../../../pages/PredictiveAnalytics/components/EmptyStateWithSVG';

const CUSTOM_OPTIONS_CONTAINER_STYLE = {
  left: 0,
  right: "auto",
  maxHeight: "30vh",
};

const SourcePerformanceBreakdown = ({
  data,
  config,
  filters,
  onFilterChange
}) => {
  const [activeTab, setActiveTab] = useState(TABS[0]);
  const [selectedMetric, setSelectedMetric] = useState(null)

  const metrics = useMemo(() => {
    if (!data?.length || !config) return []
    return parseMetrics({ data, config, metric: selectedMetric, type: activeTab.title })
  }, [data, config, selectedMetric, activeTab.title])

  const chartOptions = useMemo(() => {
    if (!data?.length || !config) return null
    return constructChart({ data, config, metric: selectedMetric, type: activeTab.title })
  }, [data, config, selectedMetric, activeTab.title])

  const legends = useMemo(() => {
    if (!selectedMetric) return []
    return constructLegends({ metric: selectedMetric })
  }, [selectedMetric])

  const handleTabChange = (tab) => {
    onFilterChange([
      {
        field: config.sourceUpdateKey,
        value: tab.key
      },
      {
        field: config.tableSourceUpdateKey,
        value: tab.key
      }
    ])
  }

  useEffect(() => {
    if (!!config?.options?.length) {
      setSelectedMetric(config?.options[0])
    }
  }, [JSON.stringify(config)])

  useEffect(() => {
    if (!!filters?.source) {
      const tab = TABS.find(o => o.key === filters?.source)
      setActiveTab(tab || null)
    }
  }, [JSON.stringify(config), JSON.stringify(filters)])

  return (
    <SourcePerformanceBreakdownContainer isEmpty={!data?.length || !chartOptions}>
      <Header>
        <TabsContainer>
          {
            TABS.map((tab) => (
              <Tab
                key={tab.title}
                isActive={activeTab.title === tab.title}
                onClick={() => handleTabChange(tab)}
              >
                {tab?.title}
              </Tab>
            ))
          }
        </TabsContainer>
        {
          !!config?.options?.length && (
            <Dropdown
              idKey="display"
              valueKey="display"
              options={config?.options || []}
              selected={selectedMetric}
              onChange={setSelectedMetric}
              customOptionsContainerStyle={CUSTOM_OPTIONS_CONTAINER_STYLE}
            />
          )
        }
      </Header>
      <Body>
        {
          !!chartOptions && (
            <>
              <MetricsContainer>
                {
                  metrics.map(item => (
                    <MetricHeader key={item.name}>
                      <MetricLabel>{item.name}</MetricLabel>
                      <MetricValue>{item.value}</MetricValue>
                    </MetricHeader>
                  ))
                }
              </MetricsContainer>
              <ChartContainer>
                <div style={{ width: "100%" }}>
                  <Chart options={chartOptions} />
                </div>
              </ChartContainer>
              <LegendsContainer>
                {
                  legends.map((legend, idx) => (
                    <Legend key={idx}>
                      <Bullet color={legend.color} />
                      <LegendText>{legend.label}</LegendText>
                    </Legend>
                  ))
                }
              </LegendsContainer>
            </>
          )
        }
        {
          !chartOptions && <EmptyStateWithSVG />
        }
      </Body>
    </SourcePerformanceBreakdownContainer>
  );
};

export default SourcePerformanceBreakdown;