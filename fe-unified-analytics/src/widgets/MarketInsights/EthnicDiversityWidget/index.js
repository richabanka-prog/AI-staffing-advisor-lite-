import React from "react";
import Highcharts from "highcharts";
import HighchartsReact from "highcharts-react-official";

import { ContentContainer, EthnicDiversityWidgetContainer, Header } from "./styles";
import Title from "../../../components/common/Title";
import { getChartDataOptions } from "./helpers";
import EmptyText from "../../../components/common/EmptyText";

const EthnicDiversityWidget = ({ data, config, uiConfig }) => {
  const dataToParse = data?.[0];

  const chartDataOptions = getChartDataOptions({
    dataToParse,
    config,
  });

  return (
    <EthnicDiversityWidgetContainer>
      <Header>
        {!!config?.showTitle && <Title text={config?.title || ""} />}
      </Header>
      {!!data?.length && !!chartDataOptions ? (
        <ContentContainer>
          <HighchartsReact highcharts={Highcharts} options={chartDataOptions} />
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
    </EthnicDiversityWidgetContainer>
  );
};

export default EthnicDiversityWidget;
