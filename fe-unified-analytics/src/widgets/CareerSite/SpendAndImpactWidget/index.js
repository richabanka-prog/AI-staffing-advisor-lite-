import React from "react";

import {
  SpendAndImpactWidgetContainer,
  Header,
  InfoContainer,
  InfoText,
  ContentContainer,
  SpendContainer,
  SpendValueContainer,
  SpendValue,
  DescText,
  ImpactContainer,
  Impact,
  ImpactValue,
  EmptyContainer,
} from "./styles";

import Title from "../../../components/common/Title";
import Icon from "../../../components/common/Icon";
import ProgressBar from "../../../components/common/ProgressBar";
import EmptyText from "../../../components/common/EmptyText";

import { parseData } from "./helpers";

const INFO_TEXT = "These are lifetime metrics and will not be impacted by date selected in the page"

const SpendAndImpactWidget = ({ data, config, uiConfig }) => {
  const stats = parseData(data, config)

  return (
    <SpendAndImpactWidgetContainer>
      {
        !!config?.showTitle && (
          <Header>
            <Title text={config?.title || ""} />
          </Header>
        )
      }
      <InfoContainer screenWidth={uiConfig?.width}>
        <Icon name="info" alt="info" />
        <InfoText>{INFO_TEXT}</InfoText>
      </InfoContainer>
      <ContentContainer>
        {
          !!data?.length && (
            <>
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
            </>
          )
        }
        {
          !data?.length && (
            <EmptyContainer>
              <EmptyText text="No data available" />
            </EmptyContainer>
          )
        }
      </ContentContainer>
    </SpendAndImpactWidgetContainer>
  );
};

export default SpendAndImpactWidget;
