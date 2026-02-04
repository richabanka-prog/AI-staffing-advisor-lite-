import React from 'react';

import {
  InfoHeaderContainer,
  Title
} from './styles'

import InfoPopup from "../../../../components/common/InfoPopup";

const InfoHeader = ({ title, infoText }) => {

  return (
    <InfoHeaderContainer>
      <Title>{title}</Title>
      {
        !!infoText && (
          <InfoPopup text={infoText || ""} />
        )
      }
    </InfoHeaderContainer>
  );
}

export default InfoHeader;
