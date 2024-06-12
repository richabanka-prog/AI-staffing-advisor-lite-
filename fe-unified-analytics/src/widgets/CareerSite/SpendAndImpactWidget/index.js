import React from "react";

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
} from "./styles";

import Title from "../../../components/common/Title";
import ProgressBar from "../../../components/common/ProgressBar";

import { parseData } from "./helpers";

const SpendAndImpactWidget = ({ data, config, uiConfig }) => {
  const stats = parseData(data, config)

  return (
    <SpendAndImpactWidgetContainer>
      <Header>
        {!!config?.showTitle && <Title text={config?.title || ""} />}
      </Header>
      <ContentContainer>
        <SpendContainer>
          <SpendValueContainer>
            <SpendValue>{stats?.spend}</SpendValue>
          </SpendValueContainer>
          <DescText>Total Spend</DescText>
        </SpendContainer>
        <ImpactContainer>
          <Impact>
            <ProgressBar color="#8089DE" value={stats?.application || 0} />
            <ImpactValue>{`${stats?.application} (${stats?.applicationPercent})`}</ImpactValue>
            <DescText>Applications impacted</DescText>
          </Impact>
          <Impact>
            <ProgressBar color="#8089DE" value={stats?.hires || 0} />
            <ImpactValue>{`${stats?.hires} (${stats?.hiresPercent})`}</ImpactValue>
            <DescText>Hires impacted</DescText>
          </Impact>
        </ImpactContainer>
      </ContentContainer>
    </SpendAndImpactWidgetContainer>
  );
};

export default SpendAndImpactWidget;
