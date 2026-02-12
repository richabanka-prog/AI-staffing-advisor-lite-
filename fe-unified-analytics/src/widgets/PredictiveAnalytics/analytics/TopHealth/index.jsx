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
import EmptyStateWithSVG from '../../../../pages/PredictiveAnalytics/components/EmptyStateWithSVG';

const TopHealth = ({
  data,
  config
}) => {
  const clients = useMemo(() => {
    if (!data?.length || !config) return []
    return parseTopHealthEntities({ data, config })
  }, [data, config])

  return (
    <TopHealthContainer>
      <Header>
        <Title text={config?.title || ""} />
      </Header>
      <Body>
        <ColumnHeaders>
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
                clients.map(client => (
                  <Card key={client.title}>
                    <CardHeader>
                      <CardTitle>{client.title}</CardTitle>
                      <CardTag
                        bgColor={HEALTH_ICON_MAP[client.healthStatus].bgColor}
                        color={HEALTH_ICON_MAP[client.healthStatus].color}
                      >{client.healthStatus}</CardTag>
                    </CardHeader>
                    <MetricsContainer>
                      {
                        client.metrics.map(metric => (
                          <CardContent key={metric.title}>
                            <CardValueContainer>
                              <Icon name={metric.icon} />
                              <CardValue>{metric.value}</CardValue>
                            </CardValueContainer>
                            {/* <CardDescription>{metric.title}</CardDescription> */}
                          </CardContent>
                        ))
                      }
                    </MetricsContainer>
                  </Card>
                ))
              }
            </CardList>
          )
        }
        {
          !clients?.length && <EmptyStateWithSVG />
        }
      </Body>
    </TopHealthContainer>
  );
};

export default TopHealth;
