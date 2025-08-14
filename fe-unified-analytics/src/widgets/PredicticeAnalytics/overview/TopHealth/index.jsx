import React, { useMemo } from 'react';
import {
  TopHealthContainer,
  Header,
  Body,
  CardList,
  Card,
  CardContent,
  CardTitle,
  CardDescription,
  CardTag,
  CardHeader,
  CardValueContainer,
  CardValue,
  MetricsContainer,
  ColumnHeaders,
  ColumnHeader,
} from './styles';

import Icon from '../../../../components/common/Icon';
import Title from '../../../../components/common/Title';
import WidgetEmptyState from '../../../../components/common/WidgetEmptyState';

import { METRICS, parseTopHealthEntities } from './helpers';
import { HEALTH_ICON_MAP } from '../../../../pages/PredictiveAnalytics/constants';

const TopHealth = ({
  data,
  config,
  onFilterChange
}) => {
  const clients = useMemo(() => {
    if (!data?.length || !config) return []
    return parseTopHealthEntities({ data, config })
  }, [data, config])

  const handleCardClick = (client) => {
    const actualClient = data.find(item => item[config.titleKey].toLocaleLowerCase() === client.title.toLocaleLowerCase())
    onFilterChange({ [config.clientFilterKey]: actualClient[config.titleKey] })
  }

  return (
    <TopHealthContainer>
      <Header>
        <Title text={config?.title || ""} />
      </Header>
      <Body>
        <ColumnHeaders style={{ position: "sticky", top: 0, zIndex: 10 }}>
          {
            !!clients?.length && ["Client", ...METRICS.map(metric => metric.title)].map(title => (
              <ColumnHeader key={title}>{title}</ColumnHeader>
            ))
          }
        </ColumnHeaders>
        {
          !!clients?.length && (
            <CardList>
              {
                clients.map((client, index) => (
                  <Card key={client.title} onClick={() => handleCardClick(client)}>
                    <CardHeader>
                      <CardTitle style={{ flex: 2 }}>{client.title}</CardTitle>
                      <MetricsContainer>
                        {
                          client.metrics.map((metric, index) => (
                            <CardContent key={metric.title}>
                              <CardValueContainer>
                                <Icon name={metric.icon} style={{ marginTop: index === 2 ? "-3px" : "0px" }} />
                                <CardValue>{metric.value}</CardValue>
                              </CardValueContainer>
                              {/* <CardDescription>{metric.title}</CardDescription> */}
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
          !clients?.length && <WidgetEmptyState />
        }
      </Body>
    </TopHealthContainer>
  );
};

export default TopHealth;
