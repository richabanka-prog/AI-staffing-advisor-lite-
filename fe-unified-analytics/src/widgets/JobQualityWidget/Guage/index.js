import React from 'react';
import {
  GuageContainer,
  TextContainer,
  ScoreText,
  LabelText
} from "./styles";

import GuageIcon from "../../../assets/icons/gauge.svg"

const Guage = ({ value }) => {
  return (
    <GuageContainer>
      <img src={GuageIcon} width="300" height="150" />
      <TextContainer>
        <ScoreText>{value}</ScoreText>
        <LabelText>Your overall score</LabelText>
      </TextContainer>
    </GuageContainer>
  );
}

export default Guage;