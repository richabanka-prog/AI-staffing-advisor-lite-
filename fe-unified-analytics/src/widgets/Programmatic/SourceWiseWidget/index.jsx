import React, { useMemo, useCallback, useState, useEffect } from "react";

import {
  SourceWiseContainer,
  Header,
  TitleContainer,
  Body,
  Footer,
  LegendsContainer,
  LegendContainer,
  Legend,
  Text,
  DetailedInsightsContainer,
  InfoContainer,
  Arrow,
} from "./styles";

import Title from "../../../components/common/Title";
import Tooltip from "../../../components/common/Tooltip";
import Dropdown from "../../../components/common/Dropdown";
import DetailedInsights from "../../../components/common/DetailedInsights";
import Chart from "../../../components/common/Chart";
import WidgetEmptyState from "../../../components/common/WidgetEmptyState";
import WidgetDownload from "../../../components/common/WidgetDownload";

import {
  parseMetrics,
  constructChartOptions,
  isNonJoveoNull,
  TIME_OPTIONS,
} from "./helpers";
import {
  DEVICE_SIZES_PX,
  MIXPANEL_ATTRIBUTES_KEY,
} from "../../../constants/AppConstants";
import Mixpanel from "../../../services/MixPanel";

const DROPDOWN_BUTTON_STYLE = {
  width: "100%",
  marginTop: "1rem",
};

const VIEW_MORE_DISABLED_TEXT = [
  "Non-Joveo stats are currently not configured. Kindly reach out to your CSM to enable them. ",
  "Detailed Insights",
  " will remain disabled until this is completed",
];

const CUSTOM_OPTIONS_CONTAINER_STYLE = {
  left: "0",
  maxHeight: "50vh",
  overflow: "hidden scroll",
  width: "100%",
};

const SourceWiseWidget = ({
  data,
  config,
  filters,
  uiConfig,
  onDetailedInisights,
  onFilterChange,
  onDownload
}) => {
  const [filter, setFilter] = useState(null);
  const [isViewMoreDisabled, toggleViewMoreDisabled] = useState(false);
  const [isInfoOpen, toggleInfo] = useState(false);
  const [timeFilter, setTimeFilter] = useState(null);

  const chartData = useMemo(() => {
    if (!!data?.length && !!filter && !!config) {
      if (!!config?.timeFilter && !timeFilter) return null;
      const metrics = parseMetrics({ data, config, filter })
      const options = constructChartOptions({
        data: metrics,
        config,
        filter,
        uiConfig,
        timeFilter,
        weekStartDay: filters?.weekStartDay
      })
      const legends = metrics.map((metric) => ({
        name: metric.source,
        color: metric.color,
      }));
      return { options, legends, metrics };
    }
    return null;
  }, [data, filter, config, uiConfig, timeFilter, filters?.weekStartDay]);


  const getTrimmedText = useCallback((text) => {
    if (text) {
      return text.length > 15 ? `${text.substring(0, 15).trim()}...` : text;
    }
    return "";
  }, []);

  const handleFilterChange = (option) => {
    setFilter(option);
    Mixpanel.trackEvent("Source Wise Distribution Option Selected", {
      [MIXPANEL_ATTRIBUTES_KEY.WIDGET_NAME]: config.title,
      [MIXPANEL_ATTRIBUTES_KEY.SCREEN_NAME]: config?.screenName || "Programmatic Analytics",
      [MIXPANEL_ATTRIBUTES_KEY.SELECTION_MADE]: option?.display,
    });
  };

  useEffect(() => {
    if (config?.options?.length && !filter) {
      setFilter(config?.options[0]);
    }
  }, [config?.options, filter]);

  useEffect(() => {
    if (!!data?.length && !!config?.options) {
      if (isNonJoveoNull(data, config.options)) {
        toggleViewMoreDisabled(true);
      } else {
        toggleViewMoreDisabled(false);
      }
    }
  }, [data, config?.options]);

  useEffect(() => {
    if (!!config?.timeFilter && !!filters?.timeFilter) {
      setTimeFilter(TIME_OPTIONS.find((item) => item.key === filters.timeFilter))
    }
  }, [config?.timeFilter, filters?.timeFilter]);

  return (
    <SourceWiseContainer>
      <Header>
        <TitleContainer>
          {
            config?.showTitle && <Title text={config.title} />
          }
          {
            !!config?.optionSelection && (
              <Dropdown
                idKey="display"
                valueKey="display"
                options={config?.options}
                selected={filter}
                onChange={handleFilterChange}
                customOptionsContainerStyle={
                  uiConfig?.width < DEVICE_SIZES_PX.MOBILE
                    ? CUSTOM_OPTIONS_CONTAINER_STYLE
                    : { ...CUSTOM_OPTIONS_CONTAINER_STYLE, right: 0 }
                }
                dropdownButtonStyle={
                  uiConfig?.width < DEVICE_SIZES_PX.MOBILE
                    ? DROPDOWN_BUTTON_STYLE
                    : {}
                }
              />
            )}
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
                    });
                  }
                  if (!!option) {
                    Mixpanel.trackEvent("Source wise widget Time Option Selected", {
                      [MIXPANEL_ATTRIBUTES_KEY.WIDGET_NAME]: config.title,
                      [MIXPANEL_ATTRIBUTES_KEY.SCREEN_NAME]: config?.screenName || "Programmatic Analytics",
                      [MIXPANEL_ATTRIBUTES_KEY.SELECTION_MADE]: option?.key,
                    });
                  }
                }}
                customOptionsContainerStyle={
                  uiConfig?.width < DEVICE_SIZES_PX.MOBILE
                    ? {
                      right: 0,
                    }
                    : { ...CUSTOM_OPTIONS_CONTAINER_STYLE }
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
        {
          (!!onDownload) && (
            <WidgetDownload onDownload={onDownload} />
          )
        }
      </Header>
      <Body>
        {
          !chartData && <WidgetEmptyState />
        }
        {
          !!chartData?.options && <Chart options={chartData.options} />
        }
      </Body>
      <Footer>
        <LegendsContainer screenWidth={uiConfig?.width}>
          {
            chartData?.legends?.map((legend) => (
              <LegendContainer key={legend.name}>
                <Legend legend={legend.color} />
                <Tooltip text={legend.name}>
                  <Text>{getTrimmedText(legend.name)}</Text>
                </Tooltip>
              </LegendContainer>
            ))
          }
        </LegendsContainer>
        {
          config?.viewMore && !!chartData && !!data?.length && (
            <DetailedInsightsContainer
              screenWidth={uiConfig?.width}
              onMouseEnter={() => {
                if (isViewMoreDisabled) {
                  toggleInfo(true);
                }
              }}
              onMouseLeave={() => {
                if (isViewMoreDisabled) {
                  toggleInfo(false);
                }
              }}
              onClick={() => {
                if (!isViewMoreDisabled) {
                  onDetailedInisights();
                }
              }}
            >
              {isInfoOpen && (
                <>
                  <InfoContainer screenWidth={uiConfig?.width}>
                    {VIEW_MORE_DISABLED_TEXT[0]}
                    <strong>{VIEW_MORE_DISABLED_TEXT[1]}</strong>
                    {VIEW_MORE_DISABLED_TEXT[2]}
                  </InfoContainer>
                  <Arrow />
                </>
              )}
              <DetailedInsights disabled={isViewMoreDisabled} />
            </DetailedInsightsContainer>
          )
        }
      </Footer>
    </SourceWiseContainer>
  );
};

export default SourceWiseWidget;
