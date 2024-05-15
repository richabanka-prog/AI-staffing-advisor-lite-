import React from "react";

import {
  Explanation,
  StatsCardContainer,
  StatsContainer,
  Title,
  ValueLabelContainer,
  LabelContainer,
  LabelText,
  Value,
} from "./styles";

import Icon from "../Icon";
import EmptyText from "../EmptyText";

const StatsCard = ({ icon, title, value, label, description, screenWidth }) => {
  return (
    <StatsCardContainer>
      {!!icon && <Icon name={icon} alt={icon} height="16" width="24" />}
      <StatsContainer>
        <Title screenWidth={screenWidth}>{title}</Title>
        {!!value && !!description ? (
          <>
            <ValueLabelContainer>
              <Value screenWidth={screenWidth}>{value}</Value>
              {!!label && (
                <LabelContainer>
                  <LabelText>{label}</LabelText>
                </LabelContainer>
              )}
            </ValueLabelContainer>
            <Explanation screenWidth={screenWidth}>{description}</Explanation>
          </>
        ) : (
          <EmptyText
            text="No data available"
            style={{
              color: "var(--Plain-Gray-400, #9FA6B2)",
              fontSize: "0.9rem",
              fontWeight: 500,
              width: "max-content",
            }}
          />
        )}
      </StatsContainer>
    </StatsCardContainer>
  );
};

export default StatsCard;
