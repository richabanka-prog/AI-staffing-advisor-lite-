import React from 'react';

import {
  ParameterVsScoreContainer,
  Title,
  ScoreContainer,
  Label,
  ContentWrapper
} from "./styles"

import ScoreIndicatorBar from '../ScoreIndicatorBar';

import { Tooltip } from '../../../components/common';

const ParameterVsScore = ({
  scores = []
}) => {
  return (
    <ParameterVsScoreContainer>
      <Title>PARAMETER VS SCORE</Title>
      <ContentWrapper>
        {
          scores?.map(item => (
            <ScoreContainer key={JSON.stringify(item)}>
              <Tooltip text={item.parameter}>
                <Label>{item.parameter}</Label>
              </Tooltip>
              <ScoreIndicatorBar type={item.score} />
            </ScoreContainer>
          ))
        }
      </ContentWrapper>
    </ParameterVsScoreContainer>
  );
}

export default ParameterVsScore;
