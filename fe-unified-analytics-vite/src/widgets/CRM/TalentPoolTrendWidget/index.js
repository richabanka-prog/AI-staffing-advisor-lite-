import React, { useEffect, useMemo, useState } from "react";
import Highcharts from "highcharts";
import HighchartsReact from "highcharts-react-official";

import Title from "../../../components/common/Title";
import Dropdown from "../../../components/common/Dropdown";
import WidgetEmptyState from "../../../components/common/WidgetEmptyState";

import { constructChart, parseLocations } from "./helpers";
import {
  TalentPoolTrendWidgetContainer,
  Header,
  HeaderContainer,
  TextContainer,
  ContentContainer,
  ChartContainer,
} from "./styles";
import {
  DEVICE_SIZES_PX,
  MIXPANEL_ATTRIBUTES_KEY,
} from "../../../constants/AppConstants";
import { onTrackMixPanelEvent } from "../../../helpers/eventHandler";

const DROPDOWN_BUTTON_STYLE = {
  width: "100%",
  marginTop: "1rem",
};

const SELECT_ALL_KEY = "-NULL";

const TalentPoolTrendWidget = ({
  data,
  config,
  filters,
  uiConfig,
  onTriggerLocalFilter,
}) => {
  const [selectedMetric, setSelectedMetric] = useState(null);
  const [selectedCountry, setSelectedCountry] = useState(null);
  const [countryList, setCountryList] = useState(null);

  const CUSTOM_OPTIONS_CONTAINER_STYLE = {
    ...(uiConfig &&
      uiConfig?.width < DEVICE_SIZES_PX.MOBILE && {
      width: "100%",
    }),
  };

  const onMetricChange = (option) => {
    setSelectedMetric(option);
    onTrackMixPanelEvent("Talent pool trend metric Selected", {
      [MIXPANEL_ATTRIBUTES_KEY.WIDGET_NAME]: config.title,
      "Screen name": config?.screenName || "CRM Analytics",
      "Option Selected": option[config?.optionIdKey],
    });

    if (!!onTriggerLocalFilter && !!config?.isTriggerLocalFilterRequired) {
      onTriggerLocalFilter({
        field: config?.metricUpdateFilter,
        value: option?.[config?.optionIdKey],
      });
    }

    onTrackMixPanelEvent("CRM Analytics Widget Action", {
      [MIXPANEL_ATTRIBUTES_KEY.WIDGET_NAME]: config?.title,
      "Screen name": config?.screenName || "CRM Analytics",
      "Selection Made": [
        option?.[config?.optionValueKey],
        selectedCountry?.display,
      ].join(", "),
    });
  };

  const onCountryChange = (option) => {
    setSelectedCountry(option);
    onTrackMixPanelEvent("Talent pool trend country  Selected", {
      [MIXPANEL_ATTRIBUTES_KEY.WIDGET_NAME]: config.title,
      "Option Selected": option?.key,
    });

    if (
      !!onTriggerLocalFilter &&
      !!config?.isTriggerLocalFilterRequired &&
      countryList?.length > 1
    ) {
      onTriggerLocalFilter({
        field: config?.locationUpdateFilter,
        value: option?.key?.length ? option?.key : SELECT_ALL_KEY,
      });
    }

    onTrackMixPanelEvent("CRM Analytics Widget Action", {
      [MIXPANEL_ATTRIBUTES_KEY.WIDGET_NAME]: config?.title,
      "Screen name": "CRM Analytics",
      "Selection Made": [
        selectedMetric?.[config?.optionValueKey],
        option?.display,
      ].join(", "),
    });
  };

  const chartOptions = useMemo(() => {
    if (data?.length && !!config) {
      const options = constructChart({
        data,
        config,
        uiConfig,
        selectedMetricLabel: selectedMetric?.[config?.optionValueKey] || "All",
        selectedCountryLabel: selectedCountry?.key || "All",
      });
      return options;
    }

    return null;
  }, [data, config, uiConfig, selectedMetric, selectedCountry]);

  useEffect(() => {
    setCountryList(parseLocations(filters?.locations));
  }, [filters]);

  useEffect(() => {
    if (!!config?.options?.length && !config?.isTriggerLocalFilterRequired) {
      setSelectedMetric((sel) => sel || config?.options?.[0]);
    }
  }, [config?.options, config?.isTriggerLocalFilterRequired]);

  useEffect(() => {
    if (!!countryList?.length && !config?.isTriggerLocalFilterRequired) {
      setSelectedCountry((sel) => sel || countryList?.[0]);
    }
  }, [countryList, config?.isTriggerLocalFilterRequired]);

  useEffect(() => {
    if (!!config?.options && !!config?.isTriggerLocalFilterRequired) {
      const selectedFilterTarget = config?.options?.find(
        (obj) =>
          obj?.[config?.optionIdKey] === filters?.[config?.filterTargetKey1]
      );
      setSelectedMetric(selectedFilterTarget);
    }
  }, [filters, config]);

  useEffect(() => {
    if (!!config?.isTriggerLocalFilterRequired && !!countryList) {
      const filterKey =
        filters?.[config?.filterTargetKey2] === SELECT_ALL_KEY
          ? ""
          : filters?.[config?.filterTargetKey2];
      const selectedFilterTarget = countryList?.find(
        (obj) => obj?.key === filterKey
      );
      setSelectedCountry(selectedFilterTarget);
    }
  }, [filters, config, countryList]);

  return (
    <TalentPoolTrendWidgetContainer>
      <TextContainer>
        <HeaderContainer screenWidth={uiConfig?.width}>
          <Header screenWidth={uiConfig?.width}>
            {config?.showTitle && <Title text={config?.title} />}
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
                  uiConfig?.width < DEVICE_SIZES_PX.MOBILE
                    ? { zIndex: "auto" }
                    : {}
                }
                uiConfig={uiConfig}
              />
            )}
            {config?.dynamicDropdownOptions && !!chartOptions && (
              <Dropdown
                options={countryList}
                idKey={"key"}
                valueKey={"display"}
                selected={selectedCountry}
                onChange={onCountryChange}
                placeholder="Please select country"
                dropdownButtonStyle={
                  uiConfig?.width < DEVICE_SIZES_PX.MOBILE
                    ? DROPDOWN_BUTTON_STYLE
                    : {}
                }
                customOptionsContainerStyle={CUSTOM_OPTIONS_CONTAINER_STYLE}
                style={
                  uiConfig?.width < DEVICE_SIZES_PX.MOBILE
                    ? { zIndex: "auto" }
                    : {}
                }
                uiConfig={uiConfig}
              />
            )}
          </Header>
        </HeaderContainer>
      </TextContainer>
      <ContentContainer>
        {!chartOptions && (
          <WidgetEmptyState />
        )}
        {!!chartOptions && (
          <ChartContainer>
            <HighchartsReact highcharts={Highcharts} options={chartOptions} />
          </ChartContainer>
        )}
      </ContentContainer>
    </TalentPoolTrendWidgetContainer>
  );
};

export default TalentPoolTrendWidget;
