import React, { useState } from 'react';

import {
  OutreachToApplyDetailsWidgetContainer,
  Header,
  ContentContainer,
  LabelWithValueContainer,
  LabelText,
  ValueText,
  StatsGroupContainer,
  StatsContainer,
  LabelText2,
  DescriptionText,
  StatsWithIconContainer
} from "./styles"

import Dropdown from '../../../components/common/Dropdown';
import ProgressBar from '../../../components/common/ProgressBar';
import Title from '../../../components/common/Title';
import Icon from '../../../components/common/Icon';

const STATS_DATA = [
  {
    label: "Total sends",
    value: 200,
    progress: 80,
    color: "#00AA77",
    description: "28% from last month",
    emailPercentage: "75%",
    emailValue: 150,
    phonePercetage: "25%",
    phoneValue: 50
  },
  {
    label: "Open rate",
    value: "30%",
    progress: 30,
    color: "#0044AA",
    description: "28% from last month",
    emailPercentage: "75%",
    emailValue: 150,
  },
  {
    label: "Click rate",
    value: "34%",
    progress: 40,
    color: "#6F4ECC",
    description: "28% from last month",
    emailPercentage: "75%",
    emailValue: 150,
    phonePercetage: "25%",
    phoneValue: 50
  },
  {
    label: "Unsubscribe rate",
    value: "40%",
    progress: 15,
    color: "#E74B4B",
    description: "28% from last month",
    emailPercentage: "75%",
    emailValue: 150,
    phonePercetage: "25%",
    phoneValue: 50
  }
]

const OutreachToApplyDetailsWidget = ({
  data,
  config
}) => {
  const [selection, setSelection] = useState(null)

  return (
    <OutreachToApplyDetailsWidgetContainer>
      <Header>
        {
          !!config?.showTitle && <Title text={config?.title || ""} />
        }
        {
          !!config?.optionSelection && (
            <Dropdown
              options={config?.options || []}
              idKey="name"
              valueKey="name"
              selected={selection}
              onChange={setSelection}
              customOptionsContainerStyle={{ width: "100%" }}
            />
          )
        }
      </Header>
      <ContentContainer>
        <LabelWithValueContainer>
          <LabelText>Campaigns</LabelText>
          <ValueText>24</ValueText>
        </LabelWithValueContainer>
        <StatsGroupContainer>
          {
            STATS_DATA.map(item => (
              <StatsContainer>
                <LabelWithValueContainer vertical>
                  <LabelText>{item.label}</LabelText>
                  <ValueText>{item.value}</ValueText>
                </LabelWithValueContainer>
                <DescriptionText>{item.description}</DescriptionText>
                <ProgressBar value={item.progress} color={item.color} />
                <StatsWithIconContainer>
                  <Icon name="cpc" height="12" width="12" alt="email" />
                  <LabelText2>{item.emailPercentage}</LabelText2>
                  <LabelText2>{item.emailValue}</LabelText2>
                </StatsWithIconContainer>
                {
                  !!item?.phonePercetage && (
                    <StatsWithIconContainer>
                      <Icon name="cpa" height="12" width="12" alt="email" />
                      <LabelText2>{item.phonePercetage}</LabelText2>
                      <LabelText2>{item.phoneValue}</LabelText2>
                    </StatsWithIconContainer>
                  )
                }
              </StatsContainer>
            ))
          }
        </StatsGroupContainer>
        <LabelWithValueContainer>
          <LabelText>Applied</LabelText>
          <ValueText>414</ValueText>
        </LabelWithValueContainer>
      </ContentContainer>
    </OutreachToApplyDetailsWidgetContainer>
  );
}

export default OutreachToApplyDetailsWidget;
