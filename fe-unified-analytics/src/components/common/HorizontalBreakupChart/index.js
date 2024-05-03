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
} from "./styles";

import { parseData, parseScale } from "./helpers";

const HorizontalBreakupChart = ({
  breakup = [],
  colors,
  legends,
  scale = [],
}) => {
  const data = parseData(breakup, scale, colors);
  const scales = parseScale(scale, colors);

  return (
    <HorizontalBreakupChartContainer>
      {!!data?.length &&
        data.map((item, index) => (
          <LabelContainer
            color={item.color}
            left={item.left}
            lastItem={data.length > 1 && index === data.length - 1}
            key={index}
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
      <ProgressBarContainer>
        <BaseBar />
        {!!scales?.length &&
          scales.map((item) => (
            <Progress left={item.left} width={item.width} color={item.color} />
          ))}
        {!scales?.length &&
          !!data?.length &&
          data.map((item) => (
            <Progress left={item.left} width={item.width} color={item.color} />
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
