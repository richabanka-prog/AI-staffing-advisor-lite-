import React from "react";

import {
  DetailedInsightsLinkContainer,
  TextContainer,
  InfoContainer,
  Arrow,
} from "./styles";

import Icon from "../Icon"

const DetailedInsightsLink = ({
  disabled = false,
  disabledText = "",
  onClick = () => { },
}) => {
  return (
    <DetailedInsightsLinkContainer onClick={() => {
      if (!disabled) {
        onClick();
      }
    }}>
      <TextContainer disabled={disabled}>
        Detailed insights <Icon name="blueLeft" />
      </TextContainer>
      {
        !!disabled && !!disabledText && (
          <>
            <InfoContainer>
              {disabledText}
            </InfoContainer>
            <Arrow />
          </>
        )
      }
    </DetailedInsightsLinkContainer>
  );
};

export default DetailedInsightsLink;
