import React from "react";

import { BreakupChartWidgetContainer, ContentContainer, Header } from "./styles";

import Title from "../../../components/common/Title";
import HorizontalBreakupChart from "../../../components/common/HorizontalBreakupChart";
import { parseData } from "./helpers";
import EmptyText from "../../../components/common/EmptyText";
import WidgetEmptyState from "../../../components/common/WidgetEmptyState";

const LEGENDS = ["0%", "100%"];

const BreakupChartWidget = ({ data, config, uiConfig }) => {
  const breakupData = parseData(data, config);

  return (
    <BreakupChartWidgetContainer isEmpty={!data?.length}>
      <Header>
        {!!config?.showTitle && <Title text={config?.title || ""} />}
      </Header>
      {!!data?.length && (
        <ContentContainer>
          <HorizontalBreakupChart
            breakup={breakupData}
            colors={config.colors}
            legends={LEGENDS}
            horizontalBreakupChartContainerStyle={{ paddingTop: "6rem", width: "100%" }}
          />
        </ContentContainer>
      )}
      {!data?.length && <WidgetEmptyState />}
    </BreakupChartWidgetContainer>
  );
};

export default BreakupChartWidget;
