import React, { useEffect, useMemo, useState } from "react";

import {
  PieChartWithLegendsWidgetContainer,
  Header,
  ContentContainer,
  ChartContainer,
  LegendsContainer,
  Legend,
  Marker,
  Label,
  EmptyContainer,
  IconContainer,
  InfoContainer,
  Arrow,
  StatContainer,
  StatValue,
  StatLabel,
} from "./styles";

import Title from "../../../components/common/Title";
import Chart from "../../../components/common/Chart";
import EmptyText from "../../../components/common/EmptyText";
import Dropdown from "../../../components/common/Dropdown";
import Icon from "../../../components/common/Icon";

import { constructChartDataAndLegends, getScore, parseData, parseOptions } from "./helpers";
import { MIXPANEL_ATTRIBUTES_KEY } from "../../../constants/AppConstants";
import { getDropdownOptionsStyles } from "../../../utils/helpers";
import { onTrackMixPanelEvent } from "../../../helpers/eventHandler";

const PieChartWithLegendsWidget = ({
  config,
  data,
  uiConfig,
  filters,
  onTriggerLocalFilter,
}) => {
  const [selection, setSelection] = useState(null);
  const [isInfoHovering, toggleHovering] = useState(false)

  const parsedData = parseData(data, config, selection);
  const isEmptyData = parsedData?.every((item) => !item.value);

  const options = useMemo(() => {
    if (!config?.parseOptionsFromFilter) return config?.options || []
    return parseOptions(filters[config.optionsListKey], config)
  }, [config, filters])

  const chartOptions = useMemo(() => {
    return constructChartDataAndLegends(parsedData, uiConfig);
  }, [data, config, selection]);

  const handleDropdownUpdate = (updatedDropdownValue) => {
    setSelection(updatedDropdownValue);
    if (!!onTriggerLocalFilter && config?.isTriggerLocalFilterRequired) {
      onTriggerLocalFilter({
        field: config?.pieChartUpdateFilter,
        value: updatedDropdownValue?.[config.optionIdKey || "name"],
      });
      onTrackMixPanelEvent("Pie chart Option Selected", {
        [MIXPANEL_ATTRIBUTES_KEY.WIDGET_NAME]: config?.title,
        "Screen name": config.screenName || "",
        "Option Selected":
          updatedDropdownValue?.[config.optionValueKey || "name"],
      });
    }
  };

  let score = null;
  if (config?.scoreTargetKey) {
    score = getScore(data, config);
  }

  useEffect(() => {
    if (!!options?.length && !config?.isTriggerLocalFilterRequired) {
      setSelection((sel) => sel || options[0]);
    }
  }, [options, config?.isTriggerLocalFilterRequired]);

  useEffect(() => {
    if (
      !!filters &&
      !!config?.isTriggerLocalFilterRequired &&
      !!options
    ) {
      const selectedFilterTarget = options?.find(
        (obj) =>
          obj?.[config?.optionIdKey] === filters?.[config?.filterTargetKey1]
      ) || options[0];
      setSelection(selectedFilterTarget);
    }
  }, [
    filters,
    options,
    config?.isTriggerLocalFilterRequired,
  ]);

  const orientation = config?.orientation || "horizontal"

  console.log("orientation in pie chart with legend", orientation, config)

  return (
    <PieChartWithLegendsWidgetContainer>
      <Header screenWidth={uiConfig?.width}>
        {!!config?.showTitle && <Title text={config?.title || ""} />}
        {
          !!config?.infoText && (
            <IconContainer>
              <Icon
                name="info"
                onMouseEnter={() => toggleHovering(true)}
                onMouseLeave={() => toggleHovering(false)}
                height="18"
                width="18"
                style={{ cursor: "pointer", paddingTop: "0.1rem" }}
              />
              {
                isInfoHovering && (
                  <>
                    <InfoContainer screenWidth={uiConfig?.width}>
                      <p>{config?.infoText || ""}</p>
                    </InfoContainer>
                    <Arrow />
                  </>
                )
              }
            </IconContainer>
          )
        }
        {!!config?.optionSelection &&
          !!options?.length && (
            <Dropdown
              options={options || []}
              idKey={config?.optionIdKey || "name"}
              valueKey={config?.optionValueKey || "name"}
              selected={selection}
              onChange={handleDropdownUpdate}
              {...getDropdownOptionsStyles(uiConfig)}
            />
          )}
      </Header>
      {!!config?.showStat && (
        <StatContainer>
          <StatValue>{config?.scoreTargetKey ? score?.value : ""}</StatValue>
          <StatLabel>{config?.statLabel}</StatLabel>
        </StatContainer>
      )}
      {!!chartOptions && !!data?.length && !isEmptyData && (
        <ContentContainer screenWidth={uiConfig?.width} orientation={orientation}>
          <ChartContainer>
            <Chart options={chartOptions?.options} />
          </ChartContainer>
          <LegendsContainer>
            {chartOptions?.legends &&
              chartOptions.legends.map((legend) => (
                <Legend key={legend.label}>
                  <Marker color={legend.color} />
                  <Label>{legend.label}</Label>
                </Legend>
              ))}
          </LegendsContainer>
        </ContentContainer>
      )}
      {(!data?.length || !chartOptions || isEmptyData) && (
        <EmptyContainer>
          <EmptyText text="No data available" />
        </EmptyContainer>
      )}
    </PieChartWithLegendsWidgetContainer>
  );
};

export default PieChartWithLegendsWidget;
