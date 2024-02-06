import React from 'react';

import {
  ScoreIndicator,
  Banner
} from "./styles"

import Icon from "../Icon"

const ScoreBanner = ({
  originalScore = "",
  optmisedScore = "",
  type = "original",
  length = "short",
  ...props
}) => {
  if (type === "original") {
    return <ScoreIndicator type={type} {...props}>
      {
        length === "short" ? "Original score" : <Banner type={type}>Ouality score: {originalScore}</Banner>
      }
      <Icon name={length === "long" ? "originalScoreLong" : "originalScore"} alt="score banner" />
    </ScoreIndicator>
  }
  if (type === "optimised") {
    return <ScoreIndicator type={type} length={length} {...props}>
      {
        length === "short" ? "Optimal score" : (
          <Banner type={type}>
            <Icon name="optimiseWhite" alt="optmised" />
            Optimised score: {optmisedScore}
          </Banner>
        )
      }
      <Icon name={length === "long" ? "optimisedScoreLong" : "optimisedScore"} alt="score banner" />
    </ScoreIndicator>
  }
}

export default ScoreBanner;
