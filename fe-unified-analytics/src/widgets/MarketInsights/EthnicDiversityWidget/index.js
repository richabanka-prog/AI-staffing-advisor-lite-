import React from "react";
import Highcharts from "highcharts";
import HighchartsReact from "highcharts-react-official";

import { EthnicDiversityWidgetContainer, Header, Subtitle } from "./styles";
import Title from "../../../components/common/Title";
import { getChartDataOptions } from "./helpers";

const EthnicDiversityWidget = ({ data, config, uiConfig }) => {
  const dataToParse = data?.[0];

  const chartDataOptions = getChartDataOptions({
    dataToParse,
    config,
  });

  return (
    <EthnicDiversityWidgetContainer>
      {dataToParse && chartDataOptions && (
        <>
          <Header>
            {!!config?.showTitle && <Title text={config?.title || ""} />}
          </Header>
          <HighchartsReact highcharts={Highcharts} options={chartDataOptions} />
        </>
      )}
    </EthnicDiversityWidgetContainer>
  );
};

export default EthnicDiversityWidget;
