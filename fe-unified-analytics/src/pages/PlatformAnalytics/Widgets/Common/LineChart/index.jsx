import React, { useMemo } from "react";
import {
  WidgetContainer,
  Header,
  TitleContainer,
  ContentContainer,
  SubtitleContainer,
  SubtitleText,
} from "./styles";
import Title from "../../../../../components/common/Title";
import Chart from "../../../../../components/common/Chart";
import { constructAreaChart } from "./helpers";

const InsightAreaChartWidget = ({ config, data }) => {
  const chartOptions = useMemo(() => constructAreaChart({ data, config }), [data, config]);

  return (
    <WidgetContainer>
      <Header>
        <TitleContainer>
          {!!config?.showTitle && <Title text={config?.title} />}
        </TitleContainer>
      </Header>
      <ContentContainer>
        {chartOptions ? <Chart options={chartOptions} /> : <div>No Data Available</div>}
      </ContentContainer>
    </WidgetContainer>
  );
};

export default InsightAreaChartWidget;