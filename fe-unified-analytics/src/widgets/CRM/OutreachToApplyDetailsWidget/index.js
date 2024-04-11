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
  LabelText2
} from "./styles"

import Dropdown from '../../../components/common/Dropdown';
import ProgressBar from '../../../components/common/ProgressBar';
import Title from '../../../components/common/Title';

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
          <LabelText>Engaged with:</LabelText>
          <ValueText>1522</ValueText>
        </LabelWithValueContainer>
        <StatsGroupContainer>
          <StatsContainer>
            <LabelWithValueContainer vertical>
              <LabelText>Delivery rate</LabelText>
              <ValueText>96.39%</ValueText>
            </LabelWithValueContainer>
            <ProgressBar value={69} color="#00AA77" />
            <LabelWithValueContainer vertical>
              <LabelText2>Delivery</LabelText2>
              <LabelText>5419</LabelText>
            </LabelWithValueContainer>
          </StatsContainer>
          <StatsContainer>
            <LabelWithValueContainer vertical>
              <LabelText>Click rate</LabelText>
              <ValueText>2.68%</ValueText>
            </LabelWithValueContainer>
            <ProgressBar value={20} color="#0044AA" />
            <LabelWithValueContainer vertical>
              <LabelText2>Clicks</LabelText2>
              <LabelText>414</LabelText>
            </LabelWithValueContainer>
          </StatsContainer>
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
