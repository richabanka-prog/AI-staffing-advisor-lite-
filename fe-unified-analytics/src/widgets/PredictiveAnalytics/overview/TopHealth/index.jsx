import React, { useEffect, useMemo, useState } from 'react';
import {
  TopHealthContainer,
  Header,
  TabsContainer,
  Tab,
  Body,
  SegmentedFilterContainer,
  SegmentedFilterButton,
  CardList,
  Card,
  CardTopSection,
  CardTitleRow,
  CardTitle,
  StatusBadge,
  MetricsRow,
  MetricItem,
  MetricValue,
  ExplanationPanel,
  ExplanationLine,
} from './styles';

import Icon from '../../../../components/common/Icon';

import { METRICS, parseTopHealthEntities, TABS } from './helpers';
import { HEALTH_ICON_MAP } from '../../../../pages/PredictiveAnalytics/constants';
import EmptyStateWithSVG from '../../../../pages/PredictiveAnalytics/components/EmptyStateWithSVG';

const ALL_FILTER = 'All';

const SparkleIcon = () => (
  <svg
    width="12"
    height="12"
    viewBox="0 0 12 12"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    style={{ flexShrink: 0, marginTop: '4px' }}
  >
    <path
      d="M6 0L7.41 4.59L12 6L7.41 7.41L6 12L4.59 7.41L0 6L4.59 4.59L6 0Z"
      fill="#303F9F"
    />
  </svg>
);

const splitExplanation = (text) => {
  if (!text) return [];
  const parts = text
    .split(/(?<=\.)\s+/)
    .map(s => s.replace(/\.+$/, '').trim())
    .filter(Boolean);
  return parts;
};

const TopHealth = ({
  data,
  config,
  filters,
  onFilterChange,
  onGlobalFilterChange
}) => {
  const [activeTab, setActiveTab] = useState(null);
  const [activeStatusFilter, setActiveStatusFilter] = useState(ALL_FILTER);

  const entities = useMemo(() => {
    if (!data?.length || !config) return [];
    return parseTopHealthEntities({ data, config });
  }, [data, config]);

  const statusCounts = useMemo(() => {
    const counts = {};
    entities.forEach(entity => {
      const status = entity.healthStatus;
      if (status) {
        counts[status] = (counts[status] || 0) + 1;
      }
    });
    return counts;
  }, [entities]);

  const statusFilters = useMemo(() => {
    const statuses = Object.keys(statusCounts);
    return [ALL_FILTER, ...statuses];
  }, [statusCounts]);

  const filteredEntities = useMemo(() => {
    if (activeStatusFilter === ALL_FILTER) return entities;
    return entities.filter(e => e.healthStatus === activeStatusFilter);
  }, [entities, activeStatusFilter]);

  const handleCardClick = (entity) => {
    const actualEntity = data.find(item => item[config.titleKey].toLocaleLowerCase() === entity.title.toLocaleLowerCase());
    onGlobalFilterChange({ [config[activeTab.updateKey]]: actualEntity[config.titleKey] });
  };

  useEffect(() => {
    const entityType = filters?.type;
    setActiveTab(TABS.find(item => item.filterKey === entityType));
  }, [JSON.stringify(filters)]);

  useEffect(() => {
    setActiveStatusFilter(ALL_FILTER);
  }, [activeTab]);

  return (
    <TopHealthContainer>
      <Header>
        <TabsContainer>
          {TABS.map((tab) => (
            <Tab
              key={tab.title}
              isActive={activeTab?.title === tab.title}
              onClick={() => {
                onFilterChange({
                  field: config.typeUpdateKey,
                  value: tab.filterKey,
                });
              }}
            >
              {tab?.title}
            </Tab>
          ))}
        </TabsContainer>
      </Header>
      <Body>
        {!!entities?.length && (
          <SegmentedFilterContainer>
            {statusFilters.map((status) => (
              <SegmentedFilterButton
                key={status}
                isActive={activeStatusFilter === status}
                onClick={() => setActiveStatusFilter(status)}
              >
                {status === ALL_FILTER
                  ? 'All'
                  : `${status}(${statusCounts[status] || 0})`}
              </SegmentedFilterButton>
            ))}
          </SegmentedFilterContainer>
        )}
        {!!filteredEntities?.length && (
          <CardList>
            {filteredEntities.map((client) => (
              <Card key={client.title} onClick={() => handleCardClick(client)}>
                <CardTopSection>
                  <CardTitleRow>
                    <CardTitle>{client.title}</CardTitle>
                    {HEALTH_ICON_MAP[client.healthStatus] && (
                      <StatusBadge
                        bgColor={HEALTH_ICON_MAP[client.healthStatus].bgColor}
                        color={HEALTH_ICON_MAP[client.healthStatus].color}
                      >
                        {client.healthStatus}
                      </StatusBadge>
                    )}
                  </CardTitleRow>
                  <MetricsRow>
                    {client.metrics.map((metric, index) => (
                      <MetricItem key={metric.title}>
                        <Icon
                          name={metric.icon}
                          style={{ marginTop: index === 2 ? '-3px' : '0px' }}
                        />
                        <MetricValue>{metric.value}</MetricValue>
                      </MetricItem>
                    ))}
                  </MetricsRow>
                </CardTopSection>
                {client.healthExplanation && (
                  <ExplanationPanel>
                    {splitExplanation(client.healthExplanation).map((line, idx) => (
                      <ExplanationLine key={idx}>
                        <SparkleIcon />
                        <span>{line}</span>
                      </ExplanationLine>
                    ))}
                  </ExplanationPanel>
                )}
              </Card>
            ))}
          </CardList>
        )}
        {!entities?.length && <EmptyStateWithSVG />}
      </Body>
    </TopHealthContainer>
  );
};

export default TopHealth;
