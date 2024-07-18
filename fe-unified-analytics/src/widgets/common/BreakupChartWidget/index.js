import React from "react";

import { BreakupChartWidgetContainer, ContentContainer, Header } from "./styles";

import Title from "../../../components/common/Title";
import HorizontalBreakupChart from "../../../components/common/HorizontalBreakupChart";
import { parseData } from "./helpers";
import EmptyText from "../../../components/common/EmptyText";

const LEGENDS = ["0%", "100%"];

const BreakupChartWidget = ({ data, config, uiConfig }) => {
  const breakupData = parseData(data, config);

  return (
    <BreakupChartWidgetContainer>
      <Header>
        {!!config?.showTitle && <Title text={config?.title || ""} />}
      </Header>
      {data?.length ? (
        <ContentContainer>
          <HorizontalBreakupChart
            breakup={breakupData}
            colors={config.colors}
            legends={LEGENDS}
            horizontalBreakupChartContainerStyle={{ paddingTop: "6rem" }}
          />
        </ContentContainer>
      ) : (
        <EmptyText
          text="No data available"
          style={{
            color: "var(--Plain-Gray-400, #9FA6B2)",
            textAlign: "center",
            fontSize: "0.9rem",
            fontWeight: 500,
            position: "absolute",
            top: "50%",
            width: "-webkit-fill-available",
          }}
        />
      )}
    </BreakupChartWidgetContainer>
  );
};

export default BreakupChartWidget;
