import React from 'react';

import {
  ParameterVsScoreContainer,
  Title,
  ScoreContainer,
  Label,
  ContentWrapper
} from "./styles"

import ScoreIndicatorBar from '../ScoreIndicatorBar';

const ParameterVsScore = ({
  scores = []
}) => {
  return (
    <ParameterVsScoreContainer>
      <Title>PARAMETER VS SCORE</Title>
      <ContentWrapper>
        {
          scores?.map(item => (
            <ScoreContainer>
              <Label>{item.parameter}</Label>
              <ScoreIndicatorBar type={item.score} />
            </ScoreContainer>
          ))
        }
      </ContentWrapper>
    </ParameterVsScoreContainer>
  );
}

export default ParameterVsScore;
