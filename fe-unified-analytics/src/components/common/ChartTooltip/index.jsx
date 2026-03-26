import React from "react";
import { TooltipContainer, Title, TextContainer, Text } from "./styles";

const ChartTooltip = ({ title, label, value = null, multiSeriesList = [] }) => {
  return (
    <TooltipContainer>
      <Title>{title}</Title>
      {label || value ? (
        <TextContainer>
          <Text>{label || ""}</Text>
          <Text>{value || ""}</Text>
        </TextContainer>
      ) : null}
      {!!multiSeriesList && multiSeriesList.length
        ? multiSeriesList.map((listItem) => (
            <TextContainer key={listItem.label}>
              <Text>{listItem.label || ""}</Text>
              <Text>{listItem.value || ""}</Text>
            </TextContainer>
          ))
        : null}
    </TooltipContainer>
  );
};

export default ChartTooltip;
