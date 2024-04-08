import React from 'react';

import {
  EstimatedSalaryWidgetContainer,
  Header,
  Subtitle
} from "./styles"

import Title from '../../../components/common/Title';

const SUBTITLE = "Typical salary ranges from $84,542 to $114,380 for Trucking category"

const EstimatedSalaryWidget = ({
  data,
  config
}) => {
  return (
    <EstimatedSalaryWidgetContainer>
      <Header>
        {
          !!config?.showTitle && <Title text={config?.title || ""} />
        }
        <Subtitle>{SUBTITLE}</Subtitle>
      </Header>
    </EstimatedSalaryWidgetContainer>
  );
}

export default EstimatedSalaryWidget;
