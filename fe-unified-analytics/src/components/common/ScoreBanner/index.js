import React from 'react';

import {
  ScoreIndicator,
  Banner
} from "./styles"
import OgScoreLong from "../../../assets/icons/originalScoreLong.svg"
import OptScoreLong from "../../../assets/icons/optimisedScoreLong.svg"
import OgScoreShort from "../../../assets/icons/originalScore.svg"
import OptScoreShort from "../../../assets/icons/optimisedScore.svg"
import Optimise from "../../../assets/icons/optimiseWhite.svg"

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
      <img src={length === "long" ? OgScoreLong : OgScoreShort} alt="score banner" />
    </ScoreIndicator>
  }
  if (type === "optimised") {
    return <ScoreIndicator type={type} length={length} {...props}>
      {
        length === "short" ? "Optimal score" : (
          <Banner type={type}>
            <img src={Optimise} alt="optmised" />
            Optimised score: {optmisedScore}
          </Banner>
        )
      }
      <img src={length === "long" ? OptScoreLong : OptScoreShort} alt="score banner" />
    </ScoreIndicator>
  }
}

export default ScoreBanner;
