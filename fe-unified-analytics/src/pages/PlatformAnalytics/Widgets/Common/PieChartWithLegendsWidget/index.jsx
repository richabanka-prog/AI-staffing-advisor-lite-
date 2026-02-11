import React, { useEffect, useMemo, useState } from "react";

import {
  PieChartWithLegendsWidgetContainer,
  Header,
  TitleContainer,
  ContentContainer,
  ChartContainer,
  LegendsContainer,
  Legend,
  Marker,
  Label,
  IconContainer,
  InfoContainer,
  Arrow,
  StatContainer,
  StatValue,
  StatLabel,
  Footer,
  DetailedInsightsContainer,
  ViewMoreInfoContainer,
  ViewMoreArrow,
} from "./styles";

import Title from "../../../../../components/common/Title";
import Chart from "../../../../../components/common/Chart";
import Dropdown from "../../../../../components/common/Dropdown";
import Icon from "../../../../../components/common/Icon";
import WidgetEmptyState from "../../../../../components/common/WidgetEmptyState";

import { constructChartDataAndLegends, getScore, parseData } from "./helpers";
import { MIXPANEL_ATTRIBUTES_KEY } from "../../../../../constants/AppConstants";
import { getDropdownOptionsStyles } from "../../../../../utils/helpers";
import { onTrackMixPanelEvent } from "../../../../../helpers/eventHandler";
import WidgetDownload from "../../../../../components/common/WidgetDownload";
import DetailedInsights from "../../../../../components/common/DetailedInsights";

const DEFAULT_VIEW_MORE_DISABLED_TEXT =
  "Kindly choose a specific client to access detailed analytics.";

const PieChartWithLegendsWidget = ({
  config,
  data,
  uiConfig,
  filters,
  onFilterChange,
  onDownload,
  onDetailedInisights,
}) => {
  const [selection, setSelection] = useState(null);
  const [isInfoHovering, toggleHovering] = useState(false);
  const [isInfoOpen, toggleInfo] = useState(false);
  // Get dropdown options from config
  const options = useMemo(() => {
    return config?.optionFilters || config?.options || [];
  }, [config]);

  const parsedData = useMemo(() => {
    return parseData(data, config, selection);
  }, [data, config, selection]);


  const isEmptyData = !parsedData?.length || parsedData?.every((item) => !item.value);

  const chartOptions = useMemo(() => {
    return constructChartDataAndLegends(parsedData, selection, uiConfig, config);
  }, [parsedData, selection, uiConfig, config]);

  const score = useMemo(() => {
    if (!config?.showStat || !parsedData?.length) return null;
    return getScore(parsedData, config);
  }, [parsedData, config]);

  const handleDropdownUpdate = (updatedDropdownValue) => {
    setSelection(updatedDropdownValue);

    if (onFilterChange && config?.filterKey) {
      onFilterChange({
        field: config.filterKey,
        value: updatedDropdownValue?.key || updatedDropdownValue?.value,
      });
    }

    onTrackMixPanelEvent("Pie chart Option Selected", {
      [MIXPANEL_ATTRIBUTES_KEY.WIDGET_NAME]: config?.title,
      "Screen name": config?.screenName || "",
      "Option Selected": updatedDropdownValue?.display || updatedDropdownValue?.key,
    });
  };

  useEffect(() => {
    if (options?.length && !selection) {
      setSelection(options[0]);
    }
  }, [options, selection]);

  useEffect(() => {
    if (filters && config?.filterKey && options?.length) {
      const filterValue = filters[config.filterKey];
      if (filterValue) {
        const matchingOption = options.find(
          (opt) => opt.key === filterValue || opt.value === filterValue
        );
        if (matchingOption) {
          setSelection(matchingOption);
        }
      }
    }
  }, [filters, config?.filterKey, options]);

  const orientation = config?.orientation || "horizontal";

  return (
    <PieChartWithLegendsWidgetContainer isEmpty={isEmptyData}>
      <Header screenWidth={uiConfig?.width}>
        <TitleContainer>
          {config?.showTitle && <Title text={config?.title || ""} />}
          {config?.infoText && (
            <IconContainer>
              <Icon
                name="info"
                onMouseEnter={() => toggleHovering(true)}
                onMouseLeave={() => toggleHovering(false)}
                height="18"
                width="18"
                style={{ cursor: "pointer", paddingTop: "0.1rem" }}
              />
              {isInfoHovering && (
                <>
                  <InfoContainer screenWidth={uiConfig?.width}>
                    <p>{config?.infoText || ""}</p>
                  </InfoContainer>
                  <Arrow />
                </>
              )}
            </IconContainer>
          )}
          {config?.optionSelection && options?.length > 0 && (
            <Dropdown
              options={options}
              idKey="key"
              valueKey="display"
              selected={selection}
              onChange={handleDropdownUpdate}
              {...getDropdownOptionsStyles(uiConfig)}
            />
          )}
        </TitleContainer>

        {!!onDownload && <WidgetDownload onDownload={onDownload} />}
      </Header>

      {config?.showStat && score && (
        <StatContainer>
          <StatValue>{score.value}</StatValue>
          <StatLabel>{score.label || config?.statLabel}</StatLabel>
        </StatContainer>
      )}

      {chartOptions && !isEmptyData && (
        <ContentContainer screenWidth={uiConfig?.width} orientation={orientation}>
          <ChartContainer>
            <Chart options={chartOptions?.options} />
          </ChartContainer>
          <LegendsContainer orientation={orientation} length={chartOptions?.legends?.length}>
            {chartOptions?.legends?.map((legend) => (
              <Legend key={legend.label}>
                <Marker color={legend.color} />
                <Label>{legend.label}</Label>
              </Legend>
            ))}
          </LegendsContainer>
        </ContentContainer>
      )}

      {isEmptyData && <WidgetEmptyState />}
      <Footer>
        {!!config?.viewMore && !isEmptyData && !!chartOptions && (
          <DetailedInsightsContainer
            onMouseEnter={() => {
              if (filters?.isViewMoreDisabled) {
                toggleInfo(true);
              }
            }}
            onMouseLeave={() => {
              if (filters?.isViewMoreDisabled) {
                toggleInfo(false);
              }
            }}
            onClick={() => {
              if (!filters?.isViewMoreDisabled) {
                onDetailedInisights();
              }
            }}
          >
            {isInfoOpen && (
              <>
                <ViewMoreInfoContainer>
                  {config?.viewMoreDisabledText || DEFAULT_VIEW_MORE_DISABLED_TEXT}
                </ViewMoreInfoContainer>
                <ViewMoreArrow />
              </>
            )}
            <DetailedInsights disabled={!!filters?.isViewMoreDisabled} />
          </DetailedInsightsContainer>
        )}
      </Footer>
    </PieChartWithLegendsWidgetContainer>
  );
};

export default PieChartWithLegendsWidget;
