import React from "react";
import Highcharts from "highcharts";
import HighchartsReact from "highcharts-react-official";

import { ContentContainer, EthnicDiversityWidgetContainer, Header } from "./styles";
import Title from "../../../components/common/Title";
import { getChartDataOptions } from "./helpers";
import EmptyText from "../../../components/common/EmptyText";
import WidgetEmptyState from "../../../components/common/WidgetEmptyState";

const EthnicDiversityWidget = ({ data, config, uiConfig }) => {
  const dataToParse = data?.[0];

  const chartDataOptions = getChartDataOptions({
    dataToParse,
    config,
  });

  return (
    <EthnicDiversityWidgetContainer isEmpty={!data?.length || !chartDataOptions}>
      <Header>
        {!!config?.showTitle && <Title text={config?.title || ""} />}
      </Header>
      {!!data?.length && !!chartDataOptions && (
        <ContentContainer>
          <HighchartsReact highcharts={Highcharts} options={chartDataOptions} />
        </ContentContainer>
      )}
      {(!data?.length || !chartDataOptions) && <WidgetEmptyState />}
    </EthnicDiversityWidgetContainer>
  );
};

export default EthnicDiversityWidget;
