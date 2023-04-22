import React from "react";
import { TooltipContainer, Title, TextContainer, Text } from "./styles";

const ChartTooltip = ({
  title,
  label = null,
  value = null,
  multiSeriesList = [],
}) => {
  return (
    <TooltipContainer>
      <Title>{title}</Title>
      {label && value && (
        <TextContainer>
          <Text>{label || ""}</Text>
          <Text>{value || ""}</Text>
        </TextContainer>
      )}
      {!!multiSeriesList &&
        multiSeriesList.length &&
        multiSeriesList.map((listItem) => (
          <TextContainer>
            <Text>{listItem.label || ""}</Text>
            <Text>{listItem.value || ""}</Text>
          </TextContainer>
        ))}
    </TooltipContainer>
  );
};

export default ChartTooltip;
