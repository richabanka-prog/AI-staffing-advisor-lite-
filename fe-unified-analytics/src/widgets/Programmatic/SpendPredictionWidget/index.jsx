import React, { useEffect, useMemo, useState } from "react";

import {
  SpendPredictionWidgetContainer,
  TitleContainer,
  Body,
  Legend,
  LegendsContainer,
  Legends,
  Header
} from "./styles";

import Dropdown from "../../../components/common/Dropdown";
import WidgetEmptyState from "../../../components/common/WidgetEmptyState";
import Title from "../../../components/common/Title";
import Chart from "../../../components/common/Chart";
import WidgetDownload from "../../../components/common/WidgetDownload";

import { constructChart, getMaxValue, getBudgetCap, getLegends, TIME_OPTIONS } from "./helpers";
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

const SpendPredictionWidget = ({
  data,
  config,
  uiConfig,
  triggerFilters,
  onTriggerLocalFilter,
  onDownload
}) => {
  const [selectedFilter, setSelectedFilter] = useState(null)
  const [extremeValues, setExtremeValues] = useState(null);
  const [timeFilter, setTimeFilter] = useState(null)

  const chartOptions = useMemo(() => {
    if (!!data?.length && !!config && !!extremeValues) {
      const options = constructChart(data, config, extremeValues, selectedFilter, uiConfig, timeFilter);
      return options;
    }
    return null;
  }, [data, config, extremeValues, selectedFilter, uiConfig, timeFilter]);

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
    if (!!config?.timeFilter && !!triggerFilters?.timeFilter) {
      setTimeFilter(TIME_OPTIONS.find(item => item.key === triggerFilters.timeFilter))
    }
  }, [config?.timeFilter, triggerFilters?.timeFilter])

  return (
    <SpendPredictionWidgetContainer>
      <Header>
        <TitleContainer>
          {
            config?.showTitle && <Title text={config?.title} />
          }
          {
            !!config?.optionSelection && (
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
            )
          }
          {
            !!config?.timeFilter && (
              <Dropdown
                idKey="display"
                valueKey="display"
                options={TIME_OPTIONS}
                selected={timeFilter}
                onChange={(option) => {
                  if (!!onTriggerLocalFilter) {
                    onTriggerLocalFilter({
                      field: config?.timeFilterUpdateKey,
                      value: option.key,
                    })
                  }
                }}
                customOptionsContainerStyle={
                  uiConfig?.width < DEVICE_SIZES_PX.MOBILE
                    ? {
                      right: 0,
                    }
                    : {}
                }
                dropdownButtonStyle={
                  uiConfig?.width < DEVICE_SIZES_PX.MOBILE
                    ? DROPDOWN_BUTTON_STYLE
                    : {}
                }
              />
            )
          }
        </TitleContainer>
        <LegendsContainer>
          <Legends>
            {
              getLegends(selectedFilter).map((legend) => (
                <div key={legend.title}>
                  <Legend>
                    &nbsp;&nbsp;&nbsp;&nbsp;
                    {legend.element}
                    &nbsp;&nbsp; <span>{legend.title}</span>
                  </Legend>
                </div>
              ))
            }
          </Legends>
          {
            (!!onDownload) && (
              <WidgetDownload onDownload={onDownload} />
            )
          }
        </LegendsContainer>
      </Header>
      <Body>
        {
          !!chartOptions && <Chart options={chartOptions} />
        }
        {
          !chartOptions && (
            <WidgetEmptyState />
          )
        }
      </Body>
    </SpendPredictionWidgetContainer >
  );
};

export default SpendPredictionWidget;
