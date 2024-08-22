import React, { useEffect, useMemo, useState } from "react";

import {
  StatWithLineChartWidgetContainer,
  Header,
  ContentContainer,
  ChartContainer,
  ChartScoreContainer,
  ScoreText,
  LabelText,
  Label,
  Marker,
  LegendsContainer,
  Legend
} from "./styles";

import Icon from "../../../components/common/Icon";
import Chart from "../../../components/common/Chart";
import Title from "../../../components/common/Title";

import { constructChart , getScore} from "./helpers";
import { formatNumberThousandSeparated, getCurrencySign } from "../../../utils/helpers";
import { CURRENCY_SIGN_TO_KEY_MAP, DEVICE_SIZES_PX } from "../../../constants/AppConstants";
import EmptyText from "../../../components/common/EmptyText";
import Dropdown from "../../../components/common/Dropdown";

const DROPDOWN_BUTTON_STYLE = {
  width: "100%",
  marginTop: "1rem",
};

const StatWithLineChartWidget = ({ data, config, uiConfig, onTriggerLocalFilter }) => {
  const [selectedMetric, setSelectedMetric] = useState(null);
  const currencySign = getCurrencySign(data)

  const chartOptions = useMemo(() => {
    return constructChart(data, config, selectedMetric);
  }, [data, config , selectedMetric]);

  const score = getScore(data, config, selectedMetric);

  const CUSTOM_OPTIONS_CONTAINER_STYLE = {
    ...(uiConfig &&
      uiConfig?.width < DEVICE_SIZES_PX.MOBILE && {
        width: "100%",
      }),
  };

  const onMetricChange = (option) => {
    setSelectedMetric(option);
    if (!!onTriggerLocalFilter && !!config?.isTriggerLocalFilterRequired) {
      onTriggerLocalFilter({
        field: config?.metricUpdateFilter,
        value: option?.[config?.optionIdKey],
      });
    }
  };

  useEffect(() => {
    if (!!config?.options?.length) {
      setSelectedMetric((sel) => sel || config?.options[0]);
    }
  }, [config]);

  return (
    <StatWithLineChartWidgetContainer screenWidth={uiConfig?.width}>
      <Header>
        <Title text={config?.title || ""} />
        {config?.optionSelection && !!chartOptions && (
          <Dropdown
            options={config?.options}
            idKey={config?.optionIdKey}
            valueKey={config?.optionValueKey}
            selected={selectedMetric}
            onChange={onMetricChange}
            placeholder="Please select metric"
            dropdownButtonStyle={
              uiConfig?.width < DEVICE_SIZES_PX.MOBILE
                ? DROPDOWN_BUTTON_STYLE
                : {}
            }
            customOptionsContainerStyle={CUSTOM_OPTIONS_CONTAINER_STYLE}
            style={
              uiConfig?.width < DEVICE_SIZES_PX.MOBILE ? { zIndex: "auto" } : {}
            }
            uiConfig={uiConfig}
          />
        )}
      </Header>
      {!!data?.length ? (
        <>
          <ContentContainer>
            <ChartScoreContainer>
              <ScoreText>{score?.value}</ScoreText>
              <LabelText>
                {config?.options
                  ? `${config.scorePrefix} ${selectedMetric?.display}`
                  : config?.statLabel}
              </LabelText>
            </ChartScoreContainer>
            <ChartContainer>
              {!!chartOptions && <Chart options={chartOptions} />}
            </ChartContainer>
          </ContentContainer>
          {(config?.legends && config?.multi) && (
            <LegendsContainer>
              {config?.seriesDataMap.map((legend) => (
                <Legend key={legend.display}>
                  <Marker color={legend.color} />
                  <Label>{legend.display}</Label>
                </Legend>
              ))}
            </LegendsContainer>
          )}
        </>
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
    </StatWithLineChartWidgetContainer>
  );
};

export default StatWithLineChartWidget;
