import React, { useMemo, useState, useEffect } from "react";

import {
  TrafficAndReachWidgetContainer,
  Header,
  ContentContainer,
  StatsContainer,
  ChartContainer,
  StatValue,
  StatLabel,
  StatDescriptionText,
  StatDescriptionContainer,
  EmptyContainer
} from "./styles";

import Title from "../../../components/common/Title";
import Dropdown from "../../../components/common/Dropdown";
import Chart from "../../../components/common/Chart";
import Icon from "../../../components/common/Icon";
import EmptyText from "../../../components/common/EmptyText";
import Tab from "../../../components/common/Tab";

import { constructChart, getStats } from "./helpers";
import { DEVICE_SIZES_PX, MIXPANEL_ATTRIBUTES_KEY } from "../../../constants/AppConstants";
import { getDropdownOptionsStyles } from "../../../utils/helpers";
import { onTrackMixPanelEvent } from "../../../helpers/eventHandler";

const TAB_OPTIONS = [{ name: "Traffic and Reach" }, { name: "Chart" }];

const TrafficAndReachWidget = ({
  data,
  config,
  filters,
  uiConfig,
  onTriggerLocalFilter,
}) => {
  const [selection, setSelection] = useState(null);
  const [selectedTab, setSelectedTab] = useState(TAB_OPTIONS?.[0].name)

  const stats = getStats(data, config, selection)

  const chartOptions = useMemo(() => {
    return constructChart(data, config, selection, uiConfig);
  }, [data, config, selection, uiConfig]);

  const handleVistorsFilterChange = (option) => {
    if (onTriggerLocalFilter) {
      onTriggerLocalFilter({
        field: config?.visitorsUpdateFilterKey,
        value: option.key,
      });
      onTrackMixPanelEvent(
        "Traffic and reach Option Selected",
        {
          [MIXPANEL_ATTRIBUTES_KEY.WIDGET_NAME]: config?.title,
          "Screen name": "Career site",
          "Visitors Selected": option?.display
        }
      );
    }
  };

  useEffect(() => {
    if (!!filters?.visitors && !!config?.options?.length) {
      setSelection(config.options.find((item) => item.key === filters.visitors));
    }
  }, [config?.options, filters]);

  const isMobile = !!uiConfig && uiConfig.width < DEVICE_SIZES_PX.MOBILE

  return (
    <TrafficAndReachWidgetContainer isEmpty={!(data?.length || 0)}>
      <Header screenWidth={uiConfig?.width}>
        {config?.showTitle && <Title text={config?.title || ""} />}
        <Tab
          options={TAB_OPTIONS}
          displayKey="name"
          selected={selectedTab}
          onTabChange={(opt) => setSelectedTab(opt.name)}
        />
        {
          (!!config?.optionSelection && !!config?.options?.length) && (
            <Dropdown
              options={config?.options}
              idKey="display"
              valueKey="display"
              selected={selection}
              onChange={handleVistorsFilterChange}
              {...getDropdownOptionsStyles(uiConfig)}
            />
          )
        }
      </Header>
      {
        !!data?.length && (
          <ContentContainer screenWidth={uiConfig?.width}>
            {
              (!!stats && (!isMobile || (!!isMobile && selectedTab === TAB_OPTIONS[0].name))) && (
                <StatsContainer>
                  <StatValue>{stats?.value}</StatValue>
                  <StatLabel>{stats?.title}</StatLabel>
                  <StatDescriptionContainer>
                    {
                      stats?.description?.icon && (
                        <Icon name={stats?.description?.icon} />
                      )
                    }
                    <StatDescriptionText>{stats?.description?.text}</StatDescriptionText>
                  </StatDescriptionContainer>
                </StatsContainer>
              )
            }
            {
              (!!chartOptions && (!isMobile || (!!isMobile && selectedTab === TAB_OPTIONS[1].name))) && (
                <ChartContainer>
                  <Chart options={chartOptions} />
                </ChartContainer>
              )
            }
          </ContentContainer>
        )
      }
      {
        !data?.length && (
          <EmptyContainer>
            <EmptyText text="No data available" />
          </EmptyContainer>
        )
      }
    </TrafficAndReachWidgetContainer>
  );
};

export default TrafficAndReachWidget;
