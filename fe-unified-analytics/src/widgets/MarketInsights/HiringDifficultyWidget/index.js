import React from 'react';

import {
  HiringDifficultyWidgetContainer,
  Header,
  Description
} from "./styles"

import Title from '../../../components/common/Title';
import HorizontalBreakupChart from '../../../components/common/HorizontalBreakupChart';

const DESC = "1 Candidate per 20 openings makes it hard to hire in the san Francisco location."

const HiringDifficultyWidget = ({
  data,
  config
}) => {
  const colors = ["#4FAD53", "#D3D57C", "#FFCC69", "#ED8C8C", "#E74B4B"]
  const legends = ["Less difficult", "Very difficult"]
  const scale = [15, 15, 40, 15, 15]
  const breakup = [
    "",
    "",
    {
      label: "Others",
      value: "40"
    },
    "",
    ""
  ]

  return (
    <HiringDifficultyWidgetContainer>
      <Header>
        {
          !!config?.showTitle && <Title text={config?.title || ""} />
        }
      </Header>
      <HorizontalBreakupChart breakup={breakup} colors={colors} legends={legends} scale={scale} />
      <Description>{DESC}</Description>
    </HiringDifficultyWidgetContainer>
  );
}

export default HiringDifficultyWidget;
