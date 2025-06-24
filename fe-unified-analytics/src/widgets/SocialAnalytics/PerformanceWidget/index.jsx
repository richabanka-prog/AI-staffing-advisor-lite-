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
import DetailedInsights from "../../../components/common/DetailedInsights";
import WidgetEmptyState from "../../../components/common/WidgetEmptyState";
import Chart from "../../../components/common/Chart";
import Tab from "../../../components/common/Tab";
import Download from "../../../components/common/WidgetDownload";
import DropdownWithSearch from "../../../components/common/DropdownWithSearch";

import {
  DEVICE_SIZES_PX,
  MIXPANEL_ATTRIBUTES_KEY,
} from "../../../constants/AppConstants";
import { TIME_OPTIONS, constructChart } from "./helpers";
import { onTrackMixPanelEvent } from "../../../helpers/eventHandler";
import DropdownWithMultiSelect from "../../../components/common/DropdownWithMultiSelect";

const DROPDOWN_BUTTON_STYLE = {
  width: "100%",
  marginTop: "1rem",
};


const getLegendOption = (selectedOptions) => {
  if (!selectedOptions || !Array.isArray(selectedOptions) || selectedOptions.length < 2) {
    return "Please select 2 options";
  }

  const [option1, option2] = selectedOptions;
  const legend1 = option1.display;
  const legend2 = option2.display;

  return (
    <Legend>
      <div>
        <span className="l1" />
        {legend1}
      </div>
      <span>vs</span>
      <div>
        <span className="l2" />
        {legend2}
      </div>
    </Legend>
  );
};

const getLegend = (key1, key2) => {
  return (
    <Legend space="wide">
      <div>
        <span className="l1" />
        <LegendLabel>{key1}</LegendLabel>
      </div>
      <div>
        <span className="l2" />
        <LegendLabel>{key2}</LegendLabel>
      </div>
    </Legend>
  );
};

const TAB_OPTIONS = [
  {
    key: "campaign",
    display: "Campaign"
  },
  {
    key: "channel",
    display: "Channel"
  }
]

const PerformanceWidget = ({
  data,
  config,
  filters,
  uiConfig,
  onDetailedInisights,
  onFilterChange,
  onDownload
}) => {
  const [compareOptions, setCompareOptions] = useState([]);
  const [isRatioChecked, toggleRatio] = useState(false);
  const [timeFilter, setTimeFilter] = useState(null);
  const [selectedTab, setSelectedTab] = useState(TAB_OPTIONS[0]);
  const [campaignOptionSelected, setCampaignOptionSelected] = useState(null);

  const filterOptions = useMemo(() => {
    return config?.compareFilters
  }, [config?.compareFilters]);

  const chartOptions = useMemo(() => {
    if (!!data?.length && !!config && !!filters) {
      if (!!config?.optionSelection && !compareOptions?.length) return null;
      if (!config?.optionSelection && !filters?.metrics?.length) return null;
      let filteredData = data;
      if (!!campaignOptionSelected) {
        filteredData = data && data?.filter((item) => item?.[config?.campaignOptionsKey] === campaignOptionSelected?.value);
      }

      const options = constructChart({
        data: filteredData,
        config,
        triggerFilterSelected: campaignOptionSelected,
        selectedOption: compareOptions,
        isRatio: isRatioChecked,
        uiConfig,
      });
      return options;
    }

    return null;
  }, [data, config, compareOptions, uiConfig, campaignOptionSelected]);

  const campaignOptions = useMemo(() => {
    if (!!data?.length && !!config && !!filters) {
      const uniqueValues = [...new Set(data.map(item => item[config?.campaignOptionsKey]))];
      return uniqueValues.map(value => ({
        display: value,
        value: value,
      }));
    }
    return null;
  }, [data, config, filters]);

  const handleTabChange = (option) => {
    setSelectedTab(option);
    onTrackMixPanelEvent("Performance Tab Selected", {
      [MIXPANEL_ATTRIBUTES_KEY.WIDGET_NAME]: config.title,
      "Screen name": config?.screenName || "Social Analytics",
      "Selection Made": option?.display,
    });
  }

  const handleFilterChange = (options) => {
    setCompareOptions(options);
    onTrackMixPanelEvent("Compare Option Selected", {
      [MIXPANEL_ATTRIBUTES_KEY.WIDGET_NAME]: config.title,
      "Screen name": config?.screenName || "Social Analytics",
      "Selection Made": options?.display,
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
    if (!!config?.timeFilter && !!filters?.timeFilter) {
      setTimeFilter(TIME_OPTIONS.find(item => item.key === filters.timeFilter))
    }
  }, [config?.timeFilter, filters?.timeFilter, setTimeFilter])

  useEffect(() => {
    if (!!campaignOptions && !!campaignOptions?.length) {
      const firstOption = campaignOptions?.[0];
      setCampaignOptionSelected(firstOption);
    }
  }, [campaignOptions]);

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
              selected={TIME_OPTIONS[0]}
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
                    onTrackMixPanelEvent("Compare Time Option Selected", {
                      [MIXPANEL_ATTRIBUTES_KEY.WIDGET_NAME]: config.title,
                      "Screen name":
                        config?.screenName || "Programmatic Analytics",
                      "Selection Made": option?.value,
                    });
                  }
                }}
              />
            )}
            {!!filterOptions && (
              <DropdownWithMultiSelect
                idKey="metricKey"
                valueKey="metricKey"
                selected={compareOptions}
                options={filterOptions}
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
          {!!config?.legends && (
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