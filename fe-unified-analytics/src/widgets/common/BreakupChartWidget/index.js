import React from 'react';

import {
  BreakupChartWidgetContainer,
  Header,
} from "./styles"

import Title from '../../../components/common/Title';
import HorizontalBreakupChart from '../../../components/common/HorizontalBreakupChart';

const BreakupChartWidget = ({
  data,
  config
}) => {
  const breakup = [
    {
      label: "Female candidates",
      value: "32"
    },
    {
      label: "Male candidates",
      value: "68"
    },
    // {
    //   label: "Others",
    //   value: "40"
    // }
  ]
  const colors = ["#4DCFE1", "#5C6BC0", "#64B4F6"]
  const legends = ["0%", "100%"]
  return (
    <BreakupChartWidgetContainer>
      <Header>
        {
          !!config?.showTitle && <Title text={config?.title || ""} />
        }
      </Header>
      <HorizontalBreakupChart breakup={breakup} colors={colors} legends={legends} />
    </BreakupChartWidgetContainer>
  );
}

export default BreakupChartWidget;
