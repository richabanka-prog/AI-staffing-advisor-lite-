import React, { use, useEffect, useMemo, useState } from "react";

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
  PlotRatioContainer,
  LegendLabel
} from "./styles";

import Title from "../../../components/common/Title";
import Dropdown from "../../../components/common/Dropdown";
import DetailedInsights from "../../../components/common/DetailedInsights";
import WidgetEmptyState from "../../../components/common/WidgetEmptyState";
import Chart from "../../../components/common/Chart";
import Download from "../../../components/common/WidgetDownload";

import {
  DEVICE_SIZES_PX,
  MIXPANEL_ATTRIBUTES_KEY,
} from "../../../constants/AppConstants";
import { TIME_OPTIONS, constructChart } from "./helpers";
import { onTrackMixPanelEvent } from "../../../helpers/eventHandler";
import MultiSelect from "../../../components/common/Multiselect";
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
        <span className="l1"/>
        <LegendLabel>{key1}</LegendLabel>
      </div>
      <div>
        <span className="l2" />
        <LegendLabel>{key2}</LegendLabel>
      </div>
    </Legend>
  );
};

const CompareWidget = ({
  data,
  config,
  filters,
  uiConfig,
  onDetailedInisights,
  onFilterChange,
  onDownload
}) => {
  const [compareOptions, setCompareOptions] = useState(null);
  const [isRatioChecked, toggleRatio] = useState(false);
  const [triggerFilterSelection, setTriggerFilterSelection] = useState(null);

  const filterOptions = useMemo(() => {
    return config?.compareFilters
  }, [config?.compareFilters]);


  const chartOptions = useMemo(() => {
      if (!!data?.length && !!config && !!filters) {
      if (!!config?.optionSelection && !compareOptions) return null;
      if (!config?.optionSelection && !filters?.metrics?.length) return null;

      const options = constructChart({
        data,
        config,
        triggerFilterSelected : triggerFilterSelection,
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
    isRatioChecked,
    triggerFilterSelection
  ]);

  const handleTriggerFilterChange = (option) => {
    setTriggerFilterSelection(option);
    onTrackMixPanelEvent("Trigger Filter Option Selected", {
      [MIXPANEL_ATTRIBUTES_KEY.WIDGET_NAME]: config.title,
      "Screen name": config?.screenName || "Social Analytics",
      "Selection Made": option?.display,
    });
  };

  const handleCompareFilterChange = (options) => {
    setCompareOptions(options);
    onTrackMixPanelEvent("Compare Filter Option Selected", {
      [MIXPANEL_ATTRIBUTES_KEY.WIDGET_NAME]: config.title,
      "Screen name": config?.screenName || "Social Analytics",
      "Selection Made": options?.display,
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
    if (!!config?.triggerFilters) {
      setTriggerFilterSelection(config?.triggerFilters[0]);
    }
  }, [config]);

  useEffect(() => {
    if (!!config?.compareFilters && !compareOptions) {
      const firstTwoOptions = config?.compareFilters.slice(0, 2);
      setCompareOptions(firstTwoOptions);
    }
  }, [config, compareOptions])

  return (
    <CompareContainer>
      <Header>
        {!!config?.viewMore && (
          <>
            <TitleContainer>
              {!!config?.showTitle && <Title text={config.title} />}
              {!!config?.triggerFilters && (
                <Dropdown
                  idKey="display"
                  valueKey="display"
                  options={config?.triggerFilters}
                  selected={triggerFilterSelection}
                  onChange={handleTriggerFilterChange}
                  dropdownButtonStyle={
                    uiConfig?.width < DEVICE_SIZES_PX.TABLET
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
                  onChange={handleCompareFilterChange}
                  customOptionsContainerStyle={{
                    padding: "4px",
                  }}
                  customOptionStyle={{
                    gap: "0",
                  }}
                  maxSelectionLimit={2}
                  minSelectionLimit={2}
                />
              )}
            </TitleContainer>
            {!!config?.viewMore && (
              <PlotRatioContainer>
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
              </PlotRatioContainer>
            )}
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
      </Header>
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

export default CompareWidget;