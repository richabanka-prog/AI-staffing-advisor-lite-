import React from "react";

import { BreakupChartWidgetContainer, Header } from "./styles";

import Title from "../../../components/common/Title";
import HorizontalBreakupChart from "../../../components/common/HorizontalBreakupChart";
import { parseData } from "./helpers";

const LEGENDS = ["0%", "100%"];

const BreakupChartWidget = ({ data, config, uiConfig }) => {
  const breakupData = parseData(data, config);

  return (
    <BreakupChartWidgetContainer>
      <Header>
        {!!config?.showTitle && <Title text={config?.title || ""} />}
      </Header>
      {breakupData && (
        <HorizontalBreakupChart
          breakup={breakupData}
          colors={config.colors}
          legends={LEGENDS}
        />
      )}
    </BreakupChartWidgetContainer>
  );
};

export default BreakupChartWidget;
