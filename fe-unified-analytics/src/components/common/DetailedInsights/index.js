import React from "react";
// import { blueLeft } from "../../../assets/icons";

import { DetailedInsightsContainer } from "./styles";

import Icon from "../Icon"

const DetailedInsights = ({ disabled = false }) => {
  return (
    <DetailedInsightsContainer disabled={disabled}>
      {/* Detailed insights <img src={blueLeft} alt="blueLeft" /> */}
      Detailed insights <Icon name="blueLeft" />
    </DetailedInsightsContainer>
  );
};

export default DetailedInsights;
