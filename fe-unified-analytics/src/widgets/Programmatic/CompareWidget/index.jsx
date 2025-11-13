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
  DownloadContainer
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
import Mixpanel from "../../../services/MixPanel";

const DROPDOWN_BUTTON_STYLE = {
  width: "100%",
  marginTop: "1rem",
};

const getLegendOption = (option) => {
  const [legend1, legend2] = option.split("vs");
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
        {key1}
      </div>
      <div>
        <span className="l2" />
        {key2}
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
  const [compareOption, setCompareOption] = useState(null);
  const [isRatioChecked, toggleRatio] = useState(false);
  const [timeFilter, setTimeFilter] = useState(null)

  const chartOptions = useMemo(() => {
    if (!!data?.length && !!config && !!filters) {
      if (!!config?.timeFilter && !timeFilter) return null;
      if (!!config?.optionSelection && !compareOption) return null;
      if (!config?.optionSelection && !filters?.metrics?.length) return null;

      const options = constructChart({
        data,
        config,
        selectedOption: compareOption,
        filters,
        timeFilter,
        isRatio: isRatioChecked,
        uiConfig,
      })
      return options;
    }

    return null;
  }, [
    data,
    config,
    compareOption,
    timeFilter,
    uiConfig,
    isRatioChecked,
    filters?.weekStartDay,
    filters?.metrics
  ]);

  const handleFilterChange = (option) => {
    setCompareOption(option);
    Mixpanel.trackEvent("Compare Option Selected", {
      [MIXPANEL_ATTRIBUTES_KEY.WIDGET_NAME]: config?.title,
      [MIXPANEL_ATTRIBUTES_KEY.SCREEN_NAME]: config?.screenName || "",
      [MIXPANEL_ATTRIBUTES_KEY.SELECTION_MADE]: option?.display,
    });
  };

  const ratioText = useMemo(() => {
    if (!!config?.optionSelection && !!compareOption && !!config?.plotRatio) {
      const [displayKey1, displayKey2] = compareOption.display.split(" vs ");
      return `Plot ${displayKey1}/${displayKey2} ratio`;
    } else if (!!filters?.metrics?.length) {
      const [key1, key2] = filters.metrics;
      return `Plot ${key1}/${key2} ratio`;
    }
    return "";
  }, [compareOption, filters]);

  useEffect(() => {
    if (!!config?.options?.length) {
      setCompareOption(co => co || config?.options[0]);
    }
  }, [config?.options, setCompareOption]);

  useEffect(() => {
    if (!!config?.timeFilter && !!filters?.timeFilter) {
      setTimeFilter(TIME_OPTIONS.find(item => item.key === filters.timeFilter))
    }
  }, [config?.timeFilter, filters?.timeFilter, setTimeFilter])

  return (
    <CompareContainer>
      <Header>
        {
          !!config?.viewMore && (
            <>
              <TitleContainer>
                {
                  !!config?.showTitle && <Title text={config.title} />
                }
                {
                  (!!config?.optionSelection || !!config?.timeFilter) && (
                    <Filters>
                      {
                        (!!config?.optionSelection && !!config?.options) && (
                          <Dropdown
                            idKey="display"
                            valueKey="display"
                            options={config.options}
                            selected={compareOption}
                            onChange={handleFilterChange}
                            displayFormatter={getLegendOption}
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
                      {
                        !!config?.timeFilter && (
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
                                })
                              }
                              if (!!option) {
                                Mixpanel.trackEvent("Compare Time Option Selected", {
                                  [MIXPANEL_ATTRIBUTES_KEY.WIDGET_NAME]: config?.title,
                                  [MIXPANEL_ATTRIBUTES_KEY.SCREEN_NAME]: config?.screenName || "",
                                  [MIXPANEL_ATTRIBUTES_KEY.SELECTION_MADE]: option?.key,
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
                        )
                      }
                    </Filters>
                  )
                }
              </TitleContainer>
              {
                (!!onDownload && !!config?.viewMore) && (
                  <DownloadContainer>
                    <Download onDownload={onDownload} />
                  </DownloadContainer>
                )
              }
            </>
          )
        }
        {
          !config?.viewMore && (
            <TitleContainer>
              {
                (!!config?.plotRatio && !!chartOptions && !!data?.length) && (
                  <Label>
                    <input
                      type="checkbox"
                      onChange={(e) => {
                        toggleRatio(e.target.checked);
                        Mixpanel.trackEvent("Compare Widget Action", {
                          [MIXPANEL_ATTRIBUTES_KEY.WIDGET_NAME]: config?.title,
                          [MIXPANEL_ATTRIBUTES_KEY.SCREEN_NAME]: config?.screenName || "",
                          [MIXPANEL_ATTRIBUTES_KEY.SELECTION_MADE]: "Plot Ratio",
                        });
                      }}
                    />
                    {!!config?.optionSelection ? "Plot ratio" : ratioText}
                  </Label>
                )
              }
              {
                (!config?.viewMore && !!data?.length) && (
                  <Label screenWidth={uiConfig?.width}>
                    Zoom in the chart by dragging in the plot area. Hold down
                    shift key to pan
                  </Label>
                )
              }
            </TitleContainer>
          )
        }
        {
          !!config?.legends && (
            <LegendContainer
              screenWidth={uiConfig?.width}
              inViewMore={!config?.viewMore}
              hasDownload={!!onDownload}
            >
              {getLegend(filters?.metrics?.[0], filters?.metrics?.[1])}
              {
                !!onDownload && (
                  <Download onDownload={onDownload} />
                )
              }
            </LegendContainer>
          )
        }
      </Header>
      <Body>
        {
          !!chartOptions && <Chart options={chartOptions} />
        }
        {
          (!chartOptions || !data?.length) && <WidgetEmptyState />
        }
      </Body>
      <Footer>
        {
          !!config?.viewMore && (
            <>
              {
                !!config?.plotRatio && !!chartOptions && !!data?.length && (
                  <Label>
                    <input
                      type="checkbox"
                      onChange={(e) => {
                        toggleRatio(e.target.checked);
                        Mixpanel.trackEvent("Compare Widget Action", {
                          [MIXPANEL_ATTRIBUTES_KEY.WIDGET_NAME]: config?.title,
                          [MIXPANEL_ATTRIBUTES_KEY.SCREEN_NAME]: config?.screenName || "",
                          [MIXPANEL_ATTRIBUTES_KEY.SELECTION_MADE]: "Plot Ratio",
                        });
                      }}
                    />
                    {ratioText}
                  </Label>
                )
              }
              {
                !!chartOptions && !!data?.length && (
                  <DetailedInsightsContainer
                    screenWidth={uiConfig?.width}
                    onClick={() => onDetailedInisights()}
                  >
                    <DetailedInsights />
                  </DetailedInsightsContainer>
                )
              }
            </>
          )
        }
      </Footer>
    </CompareContainer>
  );
};

export default CompareWidget;