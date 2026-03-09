// index.js
import React, { useMemo } from "react";
import Chart from "../../../../../components/common/Chart";
import Title from "../../../../../components/common/Title";
import { constructBarChart } from "./helpers";
import {
   ContentContainer,
   Header,
   TitleContainer,
   WidgetContainer
} from "./styles";

const ApplyConversionRateWidget = ({ config, data }) => {
  const chartOptions = useMemo(() => constructBarChart({ data, config }), [data, config]);

  return (
    <WidgetContainer width={config?.width}>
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

export default ApplyConversionRateWidget;