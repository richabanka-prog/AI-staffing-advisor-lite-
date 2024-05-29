import React, { useEffect, useMemo, useState } from "react";
import Highcharts from "highcharts";
import HighchartsReact from "highcharts-react-official";

import Title from "../../../components/common/Title";
import Dropdown from "../../../components/common/Dropdown";
import EmptyText from "../../../components/common/EmptyText";

import { constructChart, METRIC_ID } from "./helpers";
import {
  TalentPoolTrendWidgetContainer,
  EmptyContainer,
  Header,
  HeaderContainer,
  TextContainer,
} from "./styles";
import {
  DEVICE_SIZES_PX,
  MIXPANEL_ATTRIBUTES_KEY,
} from "../../../constants/AppConstants";
import { onTrackMixPanelEvent } from "../../../helpers/eventHandler";
import { COUNTRY_ID, fetchCountries } from "./apiHelpers";

const DROPDOWN_BUTTON_STYLE = {
  width: "100%",
  marginTop: "1rem",
};

const TalentPoolTrendWidget = ({
  data,
  config,
  filters,
  uiConfig,
  onTriggerLocalFilter,
}) => {
  const [selectedMetric, setSelectedMetric] = useState(null);

  const [selectedCountry, setSelectedCountry] = useState(null);

  const [countryList, setCountryList] = useState([]);

  useEffect(() => {
    const fetchCountriesData = async () => {
      const countries = await fetchCountries(filters, config, selectedCountry);
      setCountryList(countries);
    };
    if (!countryList?.length && !!Object.keys(filters)?.length) {
      fetchCountriesData(filters);
    }
  }, [countryList, filters, config]);

  useEffect(() => {
    if (!!countryList?.length) {
      setSelectedCountry((sel) => sel || countryList[0]);
    }
  }, [countryList]);

  const CUSTOM_OPTIONS_CONTAINER_STYLE = {
    ...(uiConfig &&
      uiConfig?.width < DEVICE_SIZES_PX.MOBILE && {
        width: "100%",
      }),
  };

  const onMetricChange = (option) => {
    setSelectedMetric(option);
    onTrackMixPanelEvent("Period Over Period Comparison Selected", {
      [MIXPANEL_ATTRIBUTES_KEY.WIDGET_NAME]: config.title,
      "Option Selected": option?.display,
    });

    if (!!onTriggerLocalFilter) {
      onTriggerLocalFilter({
        field: config?.metricUpdateFilter,
        value: option[METRIC_ID],
      });
    }
  };

  const onCountryChange = (option) => {
    setSelectedCountry(option);
    onTrackMixPanelEvent("Period Over Period Comparison Selected", {
      [MIXPANEL_ATTRIBUTES_KEY.WIDGET_NAME]: config.title,
      "Option Selected": option[COUNTRY_ID],
    });

    if (!!onTriggerLocalFilter) {
      onTriggerLocalFilter({
        field: config?.countryUpdateFilter,
        value: option[COUNTRY_ID],
      });
    }
  };

  const chartOptions = useMemo(() => {
    if (data?.length && !!config) {
      const options = constructChart({
        data,
        config,
        uiConfig,
        selectedMetricLabel: selectedMetric?.[METRIC_ID] || "All",
        selectedCountryLabel: selectedCountry?.[COUNTRY_ID] || "All",
      });
      return options;
    }

    return null;
  }, [data, config, uiConfig, selectedMetric, selectedCountry]);

  useEffect(() => {
    if (config?.options?.metrics?.length && !selectedMetric) {
      setSelectedMetric(config?.options.metrics[0]);
    }
  }, [config?.options?.metrics, selectedMetric]);

  useEffect(() => {
    if (config?.options?.period?.length && filters?.period) {
      const option = config.options.period?.find(
        (item) => item.value === filters.period
      );
      setSelectedCountry(option);
    }
  }, [config?.options?.period, filters]);

  useEffect(() => {
    if (!!onTriggerLocalFilter) {
      onTriggerLocalFilter({
        field: config?.countryUpdateFilter,
        value: "",
      });
    }
  }, []);

  return (
    <TalentPoolTrendWidgetContainer>
      <TextContainer>
        <HeaderContainer screenWidth={uiConfig?.width}>
          <Header screenWidth={uiConfig?.width}>
            {config?.showTitle && <Title text={config?.title} />}
            {config?.optionSelection && (
              <Dropdown
                options={config?.options}
                idKey="name"
                valueKey="name"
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
                  uiConfig?.width < DEVICE_SIZES_PX.MOBILE ? { zIndex: 3 } : {}
                }
                uiConfig={uiConfig}
              />
            )}
            {config?.dynamicDropdownOptions && (
              <Dropdown
                options={countryList}
                idKey={COUNTRY_ID}
                valueKey={COUNTRY_ID}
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
                  uiConfig?.width < DEVICE_SIZES_PX.MOBILE ? { zIndex: 3 } : {}
                }
                uiConfig={uiConfig}
              />
            )}
          </Header>
        </HeaderContainer>
        {!chartOptions && (
          <EmptyContainer>
            <EmptyText />
          </EmptyContainer>
        )}
      </TextContainer>
      {!!chartOptions && (
        <HighchartsReact highcharts={Highcharts} options={chartOptions} />
      )}
    </TalentPoolTrendWidgetContainer>
  );
};

export default TalentPoolTrendWidget;
