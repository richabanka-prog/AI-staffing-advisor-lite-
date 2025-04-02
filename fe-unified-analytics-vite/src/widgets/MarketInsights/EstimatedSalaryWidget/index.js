import React from "react";
import Highcharts from "highcharts";
import HighchartsReact from "highcharts-react-official";
import HCBellcurve from "highcharts/modules/histogram-bellcurve";

import {
  EstimatedSalaryWidgetContainer,
  Header,
  Label,
  LegendContainer,
  LegendItem,
  Marker,
  ChartAndLegendContainer,
  SubtitleText,
} from "./styles";
import Title from "../../../components/common/Title";
import { formatNumberThousandSeparated } from "../../../utils/helpers";
import { getChartDataOptions } from "./helpers";
import { CURRENCY_SIGN_TO_KEY_MAP } from "../../../constants/AppConstants";
import EmptyText from "../../../components/common/EmptyText";

HCBellcurve(Highcharts);

const EstimatedSalaryWidget = ({ data, config, filters, uiConfig }) => {
  const dataToParse = data?.[0];

  const category =
    dataToParse?.[config?.locationTargetKey]?.[config?.locationValueKey] || "";
  const currency =
    dataToParse?.[config?.currencyTargetKey]?.[config?.currencyValueKey];
  const lowMarketCompensation =
    dataToParse?.[config?.lowSalaryTargetKey]?.[config?.lowSalaryValueKey];
  const medianMarketCompensation =
    dataToParse?.[config?.medianSalaryTargetKey]?.[
      config?.medianSalaryValueKey
    ];
  const highMarketCompensation =
    dataToParse?.[config?.highSalaryTargetKey]?.[config?.highSalaryValueKey];

  const chartDataOptions = getChartDataOptions({
    currency,
    lowMarketCompensation,
    medianMarketCompensation,
    highMarketCompensation,
    screenWidth: uiConfig?.width,
  });

  return (
    <EstimatedSalaryWidgetContainer screenWidth={uiConfig?.width}>
      <Header>
        {!!config?.showTitle && <Title text={config?.title || ""} />}
        {!!dataToParse && (
          <SubtitleText screenWidth={uiConfig?.width}>
            {" "}
            Typical salary ranges from{" "}
            {formatNumberThousandSeparated(
              lowMarketCompensation,
              CURRENCY_SIGN_TO_KEY_MAP[currency]
            )}{" "}
            to{" "}
            {formatNumberThousandSeparated(
              highMarketCompensation,
              CURRENCY_SIGN_TO_KEY_MAP[currency]
            )}{" "}
            for <span style={{ fontWeight: 600 }}>{category}</span> category
          </SubtitleText>
        )}
      </Header>
      {!!dataToParse && (
        <ChartAndLegendContainer>
          {!!chartDataOptions ? (
            <HighchartsReact
              highcharts={Highcharts}
              immutable
              options={chartDataOptions}
              containerProps={{ className: "highchart-container" }}
            />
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
          {!!config.legends && (
            <LegendContainer>
              {config.legends.map((item, index) => (
                <LegendItem key={index}>
                  <Marker color={item.color} />
                  <Label>{item.label}</Label>
                </LegendItem>
              ))}
            </LegendContainer>
          )}
        </ChartAndLegendContainer>
      )}
    </EstimatedSalaryWidgetContainer>
  );
};

export default EstimatedSalaryWidget;
