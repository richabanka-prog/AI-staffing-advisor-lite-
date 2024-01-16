import React from 'react';

import {
  ScoreBannerContainer,
  ScoreIndicator,
  Banner
} from "./styles"
import OgScoreLong from "../../../assets/icons/originalScoreLong.svg"
import OptScoreLong from "../../../assets/icons/optimisedScoreLong.svg"
import OgScoreShort from "../../../assets/icons/originalScore.svg"
import OptScoreShort from "../../../assets/icons/optimisedScore.svg"
import Optimise from "../../../assets/icons/optimiseWhite.svg"

const ScoreBanner = ({
  type = "original",
  length = "short",
  ...props
}) => {
  console.log({ type, length })
  if (type === "original") {
    return <ScoreIndicator type={type} {...props}>
      {
        length === "short" ? "Original score" : <Banner type={type}>Ouality score: </Banner>
      }
      <img src={length === "long" ? OgScoreLong : OgScoreShort} />
    </ScoreIndicator>
  }
  if (type === "optimised") {
    return <ScoreIndicator type={type} {...props}>
      {
        length === "short" ? "Optimal score" : (
          <Banner type={type}>
            <img src={Optimise} />
            Optimised score:
          </Banner>
        )
      }
      <img src={length === "long" ? OptScoreLong : OptScoreShort} />
    </ScoreIndicator>
  }
}

export default ScoreBanner;
