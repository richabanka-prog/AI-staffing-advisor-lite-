import React, { useMemo } from 'react';
import {
  TopHealthContainer,
  Header,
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
} from './styles';

import Icon from '../../../components/common/Icon';
import Title from '../../../components/common/Title';

import clientHealthData from "../../../pages/PredictiveAnalytics/client_health_status.csv"
import { Top10Clients } from './helpers';
import { HEALTH_ICON_MAP } from '../../../pages/PredictiveAnalytics/constants';

const TopHealth = ({
  data,
}) => {
  const clients = useMemo(() => {
    return Top10Clients.map(client => {
      const clientData = data.filter(item => item.ORDER_COMPANY === client.dataKey)
      const avgTimeToFill = clientData.reduce((acc, item) => acc + parseFloat(item.NEXT_HIRE_TIME_TO_FILL_PREDICTED), 0) / clientData.length
      const fillProbability = clientData.reduce((acc, item) => acc + (parseFloat(item.NEXT_HIRE_FILLED_IN_30_DAYS_PREDICTED) * 100), 0) / clientData.length
      const riskyJobs = clientData.filter(item => ["HIGH_RISK", "VERY_HIGH_RISK"].includes(item.RISK_GROUP_LABEL)).length
      const healthStatus = clientHealthData.find(item => item.Client === client.clientKey)?.Health_Status_Label

      return {
        client: client.dataKey,
        avgTimeToFill: `${Math.ceil(avgTimeToFill)} days`,
        fillProbability: `${fillProbability.toFixed(2)}%`,
        riskyJobs: `${riskyJobs.toLocaleString()} / (${clientData.length.toLocaleString()})`,
        healthStatus,
      }
    })
  }, [data])

  return (
    <TopHealthContainer>
      <Header>
        <Title text="Top 10 client health" />
      </Header>
      <CardList>
        {
          clients.map(client => (
            <Card key={client.client}>
              <CardHeader>
                <CardTitle>{client.client}</CardTitle>
                <CardTag
                  bgColor={HEALTH_ICON_MAP[client.healthStatus].bgColor}
                  color={HEALTH_ICON_MAP[client.healthStatus].color}
                >{client.healthStatus}</CardTag>
              </CardHeader>
              <MetricsContainer>
                <CardContent>
                  <CardValueContainer>
                    <Icon name="calendar-filled" />
                    <CardValue>{client.avgTimeToFill}</CardValue>
                  </CardValueContainer>
                  <CardDescription>Avg time to fill</CardDescription>
                </CardContent>
                <CardContent>
                  <CardValueContainer>
                    <Icon name="target" />
                    <CardValue>{client.fillProbability}</CardValue>
                  </CardValueContainer>
                  <CardDescription>Fill probability</CardDescription>
                </CardContent>
                <CardContent>
                  <CardValueContainer>
                    <Icon name="warning" />
                    <CardValue>{client.riskyJobs}</CardValue>
                  </CardValueContainer>
                  <CardDescription>Risky positions</CardDescription>
                </CardContent>
              </MetricsContainer>
            </Card>
          ))
        }
      </CardList>
    </TopHealthContainer>
  );
};

export default TopHealth;
