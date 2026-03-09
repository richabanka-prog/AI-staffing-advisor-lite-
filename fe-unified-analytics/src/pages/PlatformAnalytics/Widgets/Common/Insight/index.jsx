// index.js
import React, { useMemo } from "react";
import {
  WidgetContainer,
  Header,
  TitleContainer,
  Body,
  HeroText,
  SubtitleText,
} from "./styles";
import Title from "../../../../../components/common/Title";

const InsightWidget = ({ config }) => {
  return (
    <WidgetContainer color={config?.color}>
      <Header>
        <TitleContainer>
          {!!config?.showTitle && <Title text={config?.title} />}
        </TitleContainer>
      </Header>
      <Body>
        <HeroText color={config?.color}>{config?.heroText}</HeroText>
        <SubtitleText>{config?.subTitle}</SubtitleText>
      </Body>
    </WidgetContainer>
  );
};

export default InsightWidget;