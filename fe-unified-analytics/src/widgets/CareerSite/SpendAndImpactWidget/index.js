import React from 'react';

import {
  SpendAndImpactWidgetContainer,
  Header,
  ContentContainer,
  SpendContainer,
  SpendValueContainer,
  SpendValue,
  DescText,
  ImpactContainer,
  Impact,
  ImpactValue,
} from "./styles"

import Title from '../../../components/common/Title';
import Icon from '../../../components/common/Icon';
import ProgressBar from '../../../components/common/ProgressBar';

const SpendAndImpactWidget = ({
  data,
  config
}) => {
  return (
    <SpendAndImpactWidgetContainer>
      <Header>
        {
          !!config?.showTitle && <Title text={config?.title || ""} />
        }
      </Header>
      <ContentContainer>
        <SpendContainer>
          <SpendValueContainer>
            <SpendValue>$864</SpendValue>
            <Icon name="edit" alt="edit" />
          </SpendValueContainer>
          <DescText>Total Spend</DescText>
        </SpendContainer>
        <ImpactContainer>
          <Impact>
            <ProgressBar color="#8089DE" value={60} />
            <ImpactValue>7200 (12%) </ImpactValue>
            <DescText>Applications impacted</DescText>
          </Impact>
          <Impact>
            <ProgressBar color="#8089DE" value={30} />
            <ImpactValue>54(5.6%)</ImpactValue>
            <DescText>Hires impacted</DescText>
          </Impact>
        </ImpactContainer>
      </ContentContainer>
    </SpendAndImpactWidgetContainer>
  );
}

export default SpendAndImpactWidget;
