import React, { useState } from 'react';

import {
  BreakdownByCampaignWidgetContainer, Header, InfoContainer, InfoText, TitleContainer
} from "./styles"

import Title from '../../../components/common/Title';
import Dropdown from '../../../components/common/Dropdown';
import Icon from '../../../components/common/Icon';

const INFO_TEXT = "These are lifetime metrics and will not be impact with date selected in the page"

const BreakdownByCampaignWidget = ({
  data,
  config,
  uiConfig
}) => {
  const [selection, setSelection] = useState(null)

  return (
    <BreakdownByCampaignWidgetContainer>
      <Header>
        <TitleContainer>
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
        </TitleContainer>
        <InfoContainer>
          <Icon name="info" alt="info" />
          <InfoText>{INFO_TEXT}</InfoText>
        </InfoContainer>
      </Header>
    </BreakdownByCampaignWidgetContainer>
  );
}

export default BreakdownByCampaignWidget;
