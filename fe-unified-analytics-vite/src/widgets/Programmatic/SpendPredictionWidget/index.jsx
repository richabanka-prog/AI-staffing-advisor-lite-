import React, { useEffect, useMemo, useState } from "react";
import Highcharts from "highcharts";
import HighchartsReact from "highcharts-react-official";

import {
  SpendTrendsWidgetContainer,
  SpendTrendsHeaderTitle,
  SpendTrendsHeaderContainer,
  SpendTrendsHeaderLegend,
  EmptyContainer,
  LegendsContainer,
  Header
} from "./styles";

import EmptyText from "../../../components/common/EmptyText";
import Dropdown from "../../../components/common/Dropdown";

import { constructChart, getMaxValue, getBudgetCap, getLegends } from "./helpers";
import { DEVICE_SIZES_PX } from "../../../constants/AppConstants";

const CUSTOM_OPTION_STYLE = {
  maxWidth: "10rem",
  minWidth: "auto",
};

const DROPDOWN_BUTTON_STYLE = {
  width: "100%",
  marginTop: "1rem",
};

const CUSTOM_OPTIONS_CONTAINER_STYLE = {
  width: "100%",
};


const SpendPredictionWidget = ({ data, config, uiConfig }) => {
  const [selectedFilter, setSelectedFilter] = useState(null)
  const [extremeValues, setExtremeValues] = useState(null);

  const chartOptions = useMemo(() => {
    if (!!data?.length && !!config && !!extremeValues) {
      const options = constructChart(data, config, extremeValues, selectedFilter);
      return options;
    }
    return null;
  }, [data, config, extremeValues, selectedFilter]);

  useEffect(() => {
    if (config?.options?.length && !!config?.optionSelection) {
      setSelectedFilter(sf => sf || config.options[0]);
    }
  }, [config?.options]);

  useEffect(() => {
    if (!!data?.length && !!config) {
      const budgetCap = getBudgetCap(data, config, selectedFilter);
      const maxValue = getMaxValue(data, config, selectedFilter);
      const extremeValuesObj = {
        max: maxValue * 1.2,
        min: 0,
      };
      if (maxValue < Number(budgetCap)) {
        extremeValuesObj.max = budgetCap * 1.2;
      }
      setExtremeValues(extremeValuesObj);
    }
  }, [data, config, selectedFilter]);

  useEffect(() => {
    if (chartOptions) {
      const chart = Highcharts.charts[0];
      if (!!chart) {
        const spendSeries = chart.series.find(
          (series) => series.name === "Predicted Spend"
        );
        const pointIndexToChange = 0;
        const newMarkerOptions = {
          fillColor: "#6D78D8",
          symbol: "circle",
        };

        if (spendSeries?.data?.length) {
          spendSeries.data[pointIndexToChange].update({
            marker: newMarkerOptions,
          });
        }
      }
    }
  }, [chartOptions]);

  return (
    <SpendTrendsWidgetContainer>
      <SpendTrendsHeaderContainer screenWidth={uiConfig?.width}>
        <Header>
          {config?.showTitle && (
            <SpendTrendsHeaderTitle>{config?.title}</SpendTrendsHeaderTitle>
          )}
          {!!config?.optionSelection && (
            <Dropdown
              idKey="display"
              valueKey="display"
              options={config?.options}
              selected={selectedFilter}
              onChange={setSelectedFilter}
              customOptionStyle={
                !!uiConfig &&
                  !!uiConfig.width &&
                  uiConfig.width < DEVICE_SIZES_PX.MOBILE
                  ? CUSTOM_OPTION_STYLE
                  : { ...CUSTOM_OPTION_STYLE, minWidth: "10rem" }
              }
              dropdownButtonStyle={
                !!uiConfig &&
                  !!uiConfig.width &&
                  uiConfig.width < DEVICE_SIZES_PX.MOBILE
                  ? DROPDOWN_BUTTON_STYLE
                  : {}
              }
              customOptionsContainerStyle={
                !!uiConfig &&
                  !!uiConfig.width &&
                  uiConfig.width < DEVICE_SIZES_PX.MOBILE
                  ? CUSTOM_OPTIONS_CONTAINER_STYLE
                  : {}
              }
            />
          )}
        </Header>
        <LegendsContainer screenWidth={uiConfig?.width}>
          {getLegends(selectedFilter).map((legend) => (
            <div key={legend.title}>
              <SpendTrendsHeaderLegend>
                &nbsp;&nbsp;&nbsp;&nbsp;
                {legend.element}
                &nbsp;&nbsp; <span>{legend.title}</span>
              </SpendTrendsHeaderLegend>
            </div>
          ))}
        </LegendsContainer>
      </SpendTrendsHeaderContainer>
      {
        !!chartOptions && (
          <HighchartsReact
            highcharts={Highcharts}
            options={chartOptions}
            immutable
          />
        )
      }
      {
        !chartOptions && (
          <EmptyContainer>
            <EmptyText />
          </EmptyContainer>
        )
      }
    </SpendTrendsWidgetContainer >
  );
};

export default SpendPredictionWidget;
