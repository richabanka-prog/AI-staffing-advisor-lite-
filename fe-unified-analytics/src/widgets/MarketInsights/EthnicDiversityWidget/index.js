import React from "react";
import Highcharts from "highcharts";
import HighchartsReact from "highcharts-react-official";

import { ContentContainer, EthnicDiversityWidgetContainer, Header } from "./styles";

import Title from "../../../components/common/Title";
import WidgetEmptyState from "../../../components/common/WidgetEmptyState";

import { getChartDataOptions, isDataNull } from "./helpers";

const EthnicDiversityWidget = ({ data, config, uiConfig }) => {
  const dataToParse = data?.[0];

  const chartDataOptions = getChartDataOptions({
    dataToParse,
    config,
    uiConfig
  });

  const isEmpty = isDataNull(dataToParse, config)

  return (
    <EthnicDiversityWidgetContainer isEmpty={isEmpty}>
      <Header>
        {!!config?.showTitle && <Title text={config?.title || ""} />}
      </Header>
      {
        (!!data?.length && !!chartDataOptions && !isEmpty) && (
          <ContentContainer>
            <HighchartsReact highcharts={Highcharts} options={chartDataOptions} />
          </ContentContainer>
        )}
      {
        (!data?.length || !chartDataOptions || isEmpty) && <WidgetEmptyState />
      }
    </EthnicDiversityWidgetContainer>
  );
};

export default EthnicDiversityWidget;
