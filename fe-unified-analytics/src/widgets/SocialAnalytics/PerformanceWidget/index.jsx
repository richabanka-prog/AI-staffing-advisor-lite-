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
  LegendLabel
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
  const [triggerFilter, setTriggerFilter] = useState(null);

  const filterOptions = useMemo(() => {
    return config?.compareFilters
  }, [config?.compareFilters]);

  const chartOptions = useMemo(() => {
    if (!!data?.length && !!config && !!filters) {
    if (!!config?.optionSelection && !compareOptions?.length) return null;
    if (!config?.optionSelection && !filters?.metrics?.length) return null;

    const options = constructChart({
      data,
      config,
      triggerFilterSelected : triggerFilter,
      selectedOption: compareOptions,
      isRatio: isRatioChecked,
      uiConfig,
    })
    return options;
  }

  return null;
}, [
  data,
  config,
  compareOptions,
  uiConfig,
  triggerFilter
]);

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

  const handleTriggerFilterChange = (option) => {
    setTriggerFilter(option);
    onTrackMixPanelEvent("Trigger Filter Selected", {
      [MIXPANEL_ATTRIBUTES_KEY.WIDGET_NAME]: config.title,
      "Screen name": config?.screenName || "Social Analytics",
      "Selection Made": option?.display,
    });
  }
  const ratioText = useMemo(() => {
    if (!!config?.optionSelection && !!compareOptions && !!config?.plotRatio) {
      const [displayKey1, displayKey2] = compareOptions.map((option) => option.display);
      return `Plot ${displayKey1}/${displayKey2} ratio`;
    } else if (!!filters?.metrics?.length) {
      const [key1, key2] = filters.metrics;
      return `Plot ${key1}/${key2} ratio`;
    }
    return "";
  }, [compareOptions, filters]);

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
    if (!!config?.triggerFilter) {
      setTriggerFilter(config?.triggerFilter.find(item => item.key === filters.triggerFilter))
    }
  }, [config?.triggerFilter, filters?.triggerFilter, setTriggerFilter])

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
                if (!!option) {
                  onTrackMixPanelEvent("Compare Time Option Selected", {
                    [MIXPANEL_ATTRIBUTES_KEY.WIDGET_NAME]: config.title,
                    "Screen name":
                      config?.screenName || "Programmatic Analytics",
                    "Selection Made": option?.key,
                  });
                }
              }}
              dropdownButtonStyle={{
                border: "none",
                gap: "10px",
                minWidth: "fit-content",
              }}
            />
          </DropdownContainer>
        )}
      </Header>
      <SubHeader>
        {!!config?.viewMore && (
          <>
            <TitleContainer>
              {!!config?.showTitle && <Title text={config.title} />}
              <Filters>
                {!!config?.triggerFilter && (
                  <DropdownWithSearch
                    idKey="display"
                    valueKey="display"
                    options={config?.triggerFilter}
                    selected={triggerFilter}
                    onChange={(option) => {
                      if (!!onFilterChange) {
                        onFilterChange({
                          field: config?.triggerFilterUpdateKey,
                          value: option.key,
                        });
                      }
                      if (!!option) {
                        onTrackMixPanelEvent("Compare Time Option Selected", {
                          [MIXPANEL_ATTRIBUTES_KEY.WIDGET_NAME]: config.title,
                          "Screen name":
                            config?.screenName || "Programmatic Analytics",
                          "Selection Made": option?.key,
                        });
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
            {!!onDownload && !!config?.viewMore && (
              <DownloadContainer>
                <Download onDownload={onDownload} />
              </DownloadContainer>
            )}
          </>
        )}
        {!config?.viewMore && (
          <TitleContainer>
            {!!config?.plotRatio && !!chartOptions && !!data?.length && (
              <Label>
                <input
                  type="checkbox"
                  onChange={(e) => {
                    toggleRatio(e.target.checked);
                    onTrackMixPanelEvent("Compare Widget Action", {
                      [MIXPANEL_ATTRIBUTES_KEY.WIDGET_NAME]: config.title,
                      "Screen name":
                        config?.screenName || "Programmatic Analytics",
                      Action: "Plot Ratio",
                    });
                  }}
                />
                {!!config?.optionSelection ? "Plot ratio" : ratioText}
              </Label>
            )}
            {!config?.viewMore && !!data?.length && (
              <Label screenWidth={uiConfig?.width}>
                Zoom in the chart by dragging in the plot area. Hold down shift
                key to pan
              </Label>
            )}
          </TitleContainer>
        )}
      </SubHeader>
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
              {!!onDownload && <Download onDownload={onDownload} />}
            </LegendContainer>
          )}
      </Footer>
    </CompareContainer>
  );
};

export default PerformanceWidget;