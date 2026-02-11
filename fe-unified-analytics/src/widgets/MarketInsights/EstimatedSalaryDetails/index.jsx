import { useMemo } from "react";

import {
  EstimatedSalaryWidgetContainer,
  Header,
  TitleContainer,
  Label,
  LegendContainer,
  LegendItem,
  Marker,
  Body,
  SubtitleText,
} from "./styles";

import Title from "../../../components/common/Title";
import WidgetEmptyState from "../../../components/common/WidgetEmptyState";
import Chart from "../../../components/common/Chart";
import WidgetDownload from "../../../components/common/WidgetDownload";

import { formatNumberThousandSeparated } from "../../../utils/helpers";
import { CURRENCY_SIGN_TO_KEY_MAP } from "../../../constants/AppConstants";
import { constructChart } from "./helpers";

const EstimatedSalaryWidget = ({
  data,
  config,
  onDownload,
}) => {
  const dataToParse = data?.[0];

  const category = dataToParse?.[config?.locationKey] || "";
  const currency = dataToParse?.[config?.currencyKey] || "";
  const lowMarketCompensation = dataToParse?.[config?.lowSalaryKey];
  const medianMarketCompensation = dataToParse?.[config?.medianSalaryKey];
  const highMarketCompensation = dataToParse?.[config?.highSalaryKey];

  const chartOptions = useMemo(() => {
    if (!data?.length || !config) return null;
    return constructChart({
      currency,
      lowMarketCompensation,
      medianMarketCompensation,
      highMarketCompensation,
      config
    });
  }, [
    data,
    currency,
    lowMarketCompensation,
    medianMarketCompensation,
    highMarketCompensation,
    config
  ]);

  return (
    <EstimatedSalaryWidgetContainer>
      <Header>
        <TitleContainer>
          {!!config?.showTitle && <Title text={config?.title || ""} />}
          {
            !!dataToParse && (
              <SubtitleText>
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
            )
          }
        </TitleContainer>
        {
          (!!onDownload) && (
            <WidgetDownload onDownload={onDownload} />
          )
        }
      </Header>
      <Body>
        {
          !!chartOptions && <Chart options={chartOptions} />
        }
        {
          (!!config.legends && !!chartOptions && !!data?.length) && (
            <LegendContainer>
              {config.legends.map((item, index) => (
                <LegendItem key={index}>
                  <Marker color={item.color} />
                  <Label>{item.label}</Label>
                </LegendItem>
              ))}
            </LegendContainer>
          )
        }
        {
          (!chartOptions || !data?.length) && (
            <WidgetEmptyState />
          )
        }
      </Body>
    </EstimatedSalaryWidgetContainer>
  );
};

export default EstimatedSalaryWidget;
