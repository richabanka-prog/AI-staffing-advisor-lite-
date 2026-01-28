import React, { useEffect, useMemo, useState } from 'react';
import {
  TopHealthContainer,
  Header,
  TabsContainer,
  Tab,
  Body,
  CardList,
  Card,
  CardContent,
  CardTitle,
  CardTag,
  CardHeader,
  CardValueContainer,
  CardValue,
  MetricsContainer,
  ColumnHeaders,
  ColumnHeader,
} from './styles';

import Icon from '../../../../components/common/Icon';
import WidgetEmptyState from '../../../../components/common/WidgetEmptyState';

import { METRICS, parseTopHealthEntities, TABS } from './helpers';
import { HEALTH_ICON_MAP } from '../../../../pages/PredictiveAnalytics/constants';
import EmptyStateWithSVG from '../../../../pages/PredictiveAnalytics/components/EmptyStateWithSVG';

const TopHealth = ({
  data,
  config,
  filters,
  onFilterChange,
  onGlobalFilterChange
}) => {
  const [activeTab, setActiveTab] = useState(null)

  const entities = useMemo(() => {
    if (!data?.length || !config) return []
    return parseTopHealthEntities({ data, config })
  }, [data, config])

  const handleCardClick = (entity) => {
    const actualEntity = data.find(item => item[config.titleKey].toLocaleLowerCase() === entity.title.toLocaleLowerCase())
    onGlobalFilterChange({ [config[activeTab.updateKey]]: actualEntity[config.titleKey] })
  }

  useEffect(() => {
    const entityType = filters?.type
    setActiveTab(TABS.find(item => item.filterKey === entityType))
  }, [JSON.stringify(filters)])

  return (
    <TopHealthContainer>
      <Header>
        <TabsContainer>
          {
            TABS.map((tab) => (
              <Tab
                key={tab.title}
                isActive={activeTab?.title === tab.title}
                onClick={() => {
                  onFilterChange({
                    field: config.typeUpdateKey,
                    value: tab.filterKey
                  })
                }}
              >
                {tab?.title}
              </Tab>
            ))
          }
        </TabsContainer>
      </Header>
      <Body>
        <ColumnHeaders style={{ position: "sticky", top: 0, zIndex: 10 }}>
          {
            (!!entities?.length && !!activeTab) && [activeTab?.columnHeader, ...METRICS.map(metric => metric.title)].map(title => (
              <ColumnHeader key={title}>{title}</ColumnHeader>
            ))
          }
        </ColumnHeaders>
        {
          !!entities?.length && (
            <CardList>
              {
                entities.map((client, index) => (
                  <Card key={client.title} onClick={() => handleCardClick(client)}>
                    <CardHeader>
                      <CardTitle style={{ flex: 2 }}>{client.title}</CardTitle>
                      <MetricsContainer>
                        {
                          client.metrics.map((metric, index) => (
                            <CardContent key={metric?.title}>
                              <CardValueContainer>
                                <Icon name={metric.icon} style={{ marginTop: index === 2 ? "-3px" : "0px" }} />
                                <CardValue>{metric.value}</CardValue>
                              </CardValueContainer>
                            </CardContent>
                          ))
                        }
                      </MetricsContainer>
                    </CardHeader>
                    <CardTag
                      bgColor={HEALTH_ICON_MAP[client.healthStatus].bgColor}
                      color={HEALTH_ICON_MAP[client.healthStatus].color}>
                      {client.healthExplanation}
                    </CardTag>
                  </Card>
                ))
              }
            </CardList>
          )
        }
        {
          !entities?.length && <EmptyStateWithSVG />
        }
      </Body>
    </TopHealthContainer>
  );
};

export default TopHealth;
