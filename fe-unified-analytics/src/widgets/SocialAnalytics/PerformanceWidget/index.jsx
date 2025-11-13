import React, { useEffect, useMemo, useState } from "react";

import {
  CompareContainer,
  Header,
  TitleContainer,
  Body,
  Footer,
  Legend,
  LegendContainer,
  Filters,
  Label,
  DetailedInsightsContainer,
  DownloadContainer,
  SubHeader,
  DropdownContainer,
  LegendLabel,
  ContentContainer
} from "./styles";

import Title from "../../../components/common/Title";
import Dropdown from "../../../components/common/Dropdown";
import WidgetEmptyState from "../../../components/common/WidgetEmptyState";
import Chart from "../../../components/common/Chart";
import Tab from "../../../components/common/Tab";
import Download from "../../../components/common/WidgetDownload";
import DropdownWithSearch from "../../../components/common/DropdownWithSearch";
import DropdownWithMultiSelect from "../../../components/common/DropdownWithMultiSelect";

import {
  DEVICE_SIZES_PX,
  MIXPANEL_ATTRIBUTES_KEY,
} from "../../../constants/AppConstants";
import { TIME_OPTIONS, constructChart, TAB_OPTIONS, getLegend, getLegendOption, normaliseData, ALL_CAMPAIGNS_OPTION, ALL_PLATFORMS_OPTION, getFilteredData } from "./helpers";
import Mixpanel from "../../../services/MixPanel";

const PerformanceWidget = ({
  data,
  config,
  filters,
  uiConfig,
  onFilterChange,
  onDownload
}) => {
  const [compareOptions, setCompareOptions] = useState([]);
  const [timeFilter, setTimeFilter] = useState(null);
  const [selectedTab, setSelectedTab] = useState(TAB_OPTIONS[0]);
  const [campaignOptionSelected, setCampaignOptionSelected] = useState(null);

  const chartOptions = useMemo(() => {
    if (!!data?.length && !!config && !!filters && !!selectedTab) {
      if (!!config?.optionSelection && !compareOptions?.length) return null;
      if (!config?.optionSelection && !filters?.metrics?.length) return null;
      let filteredData = data;
      if (!!campaignOptionSelected) {
        filteredData = getFilteredData({ data, selectedTab, campaignOptionSelected })
      }

      const normalisedData = normaliseData({ data: filteredData, filters: compareOptions })

      const options = constructChart({
        data: normalisedData,
        config,
        selectedOption: compareOptions,
        uiConfig,
        timeFilter,
      });
      return options;
    }

    return null;
  }, [
    data,
    config,
    compareOptions,
    uiConfig,
    campaignOptionSelected,
    selectedTab,
    timeFilter
  ]);

  const campaignOptions = useMemo(() => {
    if (!!data?.length && !!selectedTab) {
      const allOption = selectedTab?.display === TAB_OPTIONS[0]?.display ? ALL_CAMPAIGNS_OPTION : ALL_PLATFORMS_OPTION
      const uniqueValues = [...new Set(data.map(item => item[selectedTab?.display]).filter(item => !!item))];
      return [
        allOption,
        ...uniqueValues.map(value => ({
          display: value,
          value: value,
        }))
      ];
    }
    return null;
  }, [data, selectedTab?.display]);

  const handleTabChange = (option) => {
    onFilterChange({
      field: config?.tabUpdateKey,
      value: option?.key,
    });
    Mixpanel.trackEvent("Performance Tab Selected", {
      [MIXPANEL_ATTRIBUTES_KEY.WIDGET_NAME]: config.title,
      [MIXPANEL_ATTRIBUTES_KEY.SCREEN_NAME]: config?.screenName || "",
      [MIXPANEL_ATTRIBUTES_KEY.SELECTION_MADE]: option?.display,
    });
  }

  const handleFilterChange = (options) => {
    setCompareOptions(options);
    Mixpanel.trackEvent("Compare Option Selected", {
      [MIXPANEL_ATTRIBUTES_KEY.WIDGET_NAME]: config.title,
      [MIXPANEL_ATTRIBUTES_KEY.SCREEN_NAME]: config?.screenName || "",
      [MIXPANEL_ATTRIBUTES_KEY.SELECTION_MADE]: options?.display,
    });
  };

  const handleCampaignOptionChange = (option) => {
    setCampaignOptionSelected(option);
  }

  useEffect(() => {
    if (!!config?.compareFilters && !compareOptions?.length) {
      const firstTwoOptions = config?.compareFilters.slice(0, 2);
      setCompareOptions(firstTwoOptions);
    }
  }, [config])

  useEffect(() => {
    if (!!config?.timeFilter && !!filters?.period) {
      setTimeFilter(TIME_OPTIONS.find(item => item.key === filters.period))
    }
  }, [config?.timeFilter, filters?.period, setTimeFilter])

  useEffect(() => {
    if (!!campaignOptions && !!campaignOptions?.length) {
      const firstOption = campaignOptions?.[0];
      setCampaignOptionSelected(firstOption);
    }
  }, [campaignOptions]);

  useEffect(() => {
    if (!!filters?.entity) {
      setSelectedTab(TAB_OPTIONS.find(item => item.key === filters.entity))
    }
  }, [filters?.entity])

  return (
    <CompareContainer>
      <Header>
        <Tab
          options={TAB_OPTIONS}
          displayKey="display"
          selected={selectedTab?.display}
          onTabChange={handleTabChange}
        />
        {!!config?.timeFilter && (
          <DropdownContainer>
            <Dropdown
              idKey="display"
              valueKey="display"
              options={TIME_OPTIONS}
              selected={timeFilter}
              onChange={(option) => {
                if (!!onFilterChange) {
                  onFilterChange({
                    field: config?.timeFilterUpdateKey,
                    value: option.key,
                  });
                }
              }}
              dropdownButtonStyle={{
                // border: "none",
                gap: "10px",
                minWidth: "fit-content",
                padding: "0.4rem 0.8rem",
              }}
            />
            <Download onDownload={onDownload} />
          </DropdownContainer>
        )}
      </Header>
      <ContentContainer>
        <TitleContainer>
          {!!config?.showTitle && <Title text={config.title} />}
          <Filters>
            {!!campaignOptions && (
              <DropdownWithSearch
                idKey="display"
                valueKey="display"
                options={campaignOptions}
                selected={campaignOptionSelected}
                onChange={(option) => {
                  handleCampaignOptionChange(option);
                  if (!!option) {
                    Mixpanel.trackEvent("Compare Time Option Selected", {
                      [MIXPANEL_ATTRIBUTES_KEY.WIDGET_NAME]: config.title,
                      [MIXPANEL_ATTRIBUTES_KEY.SCREEN_NAME]: config?.screenName || "",
                      [MIXPANEL_ATTRIBUTES_KEY.SELECTION_MADE]: option?.value,
                    });
                  }
                }}
              />
            )}
            {!!config?.compareFilters?.length && (
              <DropdownWithMultiSelect
                idKey="metricKey"
                valueKey="metricKey"
                selected={compareOptions}
                options={config?.compareFilters || []}
                displayFormatter={() => getLegendOption(compareOptions)}
                onChange={handleFilterChange}
                customOptionsContainerStyle={{
                  padding: "4px",
                  maxHeight: "30"
                }}
                customOptionStyle={{
                  gap: "0",
                }}
                maxSelectionLimit={2}
                minSelectionLimit={2}
                disabledTextColor="#A0AEC0"
              />
            )}
          </Filters>
        </TitleContainer>

        <Body>
          {!!chartOptions && <Chart options={chartOptions} />}
          {(!chartOptions || !data?.length) && <WidgetEmptyState />}
        </Body>
        <Footer>
          {
            (!!config?.legends && !!chartOptions) && (
              <LegendContainer
                screenWidth={uiConfig?.width}
                inViewMore={!config?.viewMore}
                hasDownload={!!onDownload}
              >
                {getLegend(compareOptions?.[0]?.display, compareOptions?.[1]?.display)}
              </LegendContainer>
            )}
        </Footer>
      </ContentContainer>
    </CompareContainer >
  );
};

export default PerformanceWidget;