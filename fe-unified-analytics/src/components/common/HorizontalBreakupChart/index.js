import React from "react";

import {
  HorizontalBreakupChartContainer,
  BaseBar,
  Progress,
  ScaleText,
  ScaleContainer,
  ProgressBarContainer,
  LabelContainer,
  ValueText,
  Label,
  CardContainer,
} from "./styles";

import { parseData, parseScale } from "./helpers";
import CardWithDownArrow from "../CardWithDownArrow";

const HorizontalBreakupChart = ({
  breakup = [],
  colors,
  legends,
  scale = [],
  showCard = false,
  horizontalBreakupChartContainerStyle = {},
  textColors = null,
}) => {
  const data = parseData(breakup, scale, colors);
  const scales = parseScale(scale, colors);

  const cardData = data?.find(item => !!item?.label)

  return (
    <HorizontalBreakupChartContainer
      style={horizontalBreakupChartContainerStyle}
    >
      {!showCard &&
        !!data?.length &&
        data.map((item, index) => (
          <LabelContainer
            key={item.label}
            color={item.color}
            left={item.left}
            lastItem={data.length > 1 && index === data.length - 1}
            width={item.width}
          >
            <ValueText lastItem={data.length > 1 && index === data.length - 1}>
              {item.value}
            </ValueText>
            <Label lastItem={data.length > 1 && index === data.length - 1}>
              {item.label}
            </Label>
          </LabelContainer>
        ))}
      {
        !!showCard && (
          <CardContainer left={parseInt(cardData?.value)}>
            <CardWithDownArrow
              data={data.find(item => !!item?.label)}
            // textColor={!!textColors?.length && textColors[index]}
            />
          </CardContainer>
        )
      }
      <ProgressBarContainer>
        <BaseBar />
        {!!scales?.length &&
          scales.map((item, index) => (
            <Progress
              firstItem={index === 0}
              key={item.color}
              left={item.left}
              width={item.width}
              color={item.color}
              marginLeft={index}
              lastItem={index === scales.length - 1}
            />
          ))}
        {!scales?.length &&
          !!data?.length &&
          data.map((item, index) => (
            <Progress
              key={item.color}
              firstItem={index === 0}
              left={item.left}
              width={item.width}
              color={item.color}
              marginLeft={index}
              lastItem={index === data.length - 1}
            />
          ))}
      </ProgressBarContainer>
      <ScaleContainer>
        <ScaleText>{legends?.[0] || ""}</ScaleText>
        <ScaleText>{legends?.[1] || ""}</ScaleText>
      </ScaleContainer>
    </HorizontalBreakupChartContainer>
  );
};

export default HorizontalBreakupChart;
