import React from "react";
import Highcharts from "highcharts";
import HighchartsReact from "highcharts-react-official";
import HCBellcurve from "highcharts/modules/histogram-bellcurve";

import { EthnicDiversityWidgetContainer, Header, Subtitle } from "./styles";
import Title from "../../../components/common/Title";
import { formatNumberThousandSeparated } from "../../../utils/helpers";
import { getChartDataOptions } from "./helpers";
import { CURRENCY_SIGN_TO_KEY_MAP } from "../../../constants/AppConstants";

const EthnicDiversityWidget = ({ data, config, uiConfig }) => {
  const dataToParse = data?.[0];

  const chartDataOptions = getChartDataOptions({
    dataToParse,
    config,
  });

  console.log("chartDataOptions", chartDataOptions);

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
