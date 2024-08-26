import React, { useMemo, useState } from "react";

import {
  CTRWidgetContainer,
  HeaderContainer,
  ChartContainer,
  ChartScoreContainer,
  ScoreText,
  LabelText,
  LegendsContainer,
  Legend,
  Marker,
  Label,
} from "./styles";

import Chart from "../../../components/common/Chart";
import Title from "../../../components/common/Title";

import { constructChart, getScore } from "./helpers";
import { DEVICE_SIZES_PX } from "../../../constants/AppConstants";
import EmptyText from "../../../components/common/EmptyText";
import Dropdown from "../../../components/common/Dropdown";

const DROPDOWN_BUTTON_STYLE = {
  width: "100%",
  marginTop: "1rem",
};

const CTRWidget = ({ data, config, uiConfig, onTriggerLocalFilter }) => {
  const [selectedMetric, setSelectedMetric] = useState(null);

  const score = getScore(data, config, selectedMetric);

  const chartOptions = useMemo(() => {
    return constructChart(data, config);
  }, [data, config]);

  const CUSTOM_OPTIONS_CONTAINER_STYLE = {
    ...(uiConfig &&
      uiConfig?.width < DEVICE_SIZES_PX.MOBILE && {
        width: "100%",
      }),
  };

  const onMetricChange = (option) => {
    setSelectedMetric(option);
    // onTrackMixPanelEvent("Talent pool trend metric Selected", {
    //   [MIXPANEL_ATTRIBUTES_KEY.WIDGET_NAME]: config.title,
    //   "Option Selected": option[config?.optionIdKey],
    // });

    if (!!onTriggerLocalFilter && !!config?.isTriggerLocalFilterRequired) {
      onTriggerLocalFilter({
        field: config?.metricUpdateFilter,
        value: option?.[config?.optionIdKey],
      });
    }

    // onTrackMixPanelEvent("CRM Analytics Widget Action", {
    //   [MIXPANEL_ATTRIBUTES_KEY.WIDGET_NAME]: config?.title,
    //   "Screen name": "CRM Analytics",
    //   "Selection Made": [
    //     option?.[config?.optionValueKey],
    //     selectedCountry?.display,
    //   ].join(", "),
    // });
  };

  return (
    <CTRWidgetContainer screenWidth={uiConfig?.width}>
      <HeaderContainer screenWidth={uiConfig?.width}>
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
      </HeaderContainer>
      {!!data?.length ? (
        <>
          <ChartContainer>
            {!!score && (
              <ChartScoreContainer>
                <ScoreText>{score.value}</ScoreText>
                <LabelText>{score.label}</LabelText>
              </ChartScoreContainer>
            )}
            {!!chartOptions && <Chart options={chartOptions} />}
          </ChartContainer>
          {config?.legends && (
            <LegendsContainer>
              {config.legends.map((legend) => (
                <Legend key={legend.name}>
                  <Marker color={legend.color} />
                  <Label>{legend.name}</Label>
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
    </CTRWidgetContainer>
  );
};

export default CTRWidget;
