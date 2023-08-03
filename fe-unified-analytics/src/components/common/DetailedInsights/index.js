import React from "react";
import { blueLeft } from "../../../assets/icons";

import { DetailedInsightsContainer } from "./styles";

const DetailedInsights = ({ disabled = false }) => {
  return (
    <DetailedInsightsContainer disabled={disabled}>
      Detailed insights <img src={blueLeft} alt="blueLeft" />
    </DetailedInsightsContainer>
  );
};

export default DetailedInsights;
