import React, { useEffect, useMemo, useState } from "react";

import {
  CampaignOverviewWidgetContainer,
  Header,
  TitleContainer,
  DropdownContainer,
  ContentContainer,
  ChartContainer,
  LegendsContainer,
  Legend,
  Marker,
  Label,
  Value,
  LegendContent,
} from "./styles";

import Title from "../../../components/common/Title";
import Chart from "../../../components/common/Chart";
import Dropdown from "../../../components/common/Dropdown";
import WidgetEmptyState from "../../../components/common/WidgetEmptyState";

import { constructChart, getLegends } from "./helpers";
import { MIXPANEL_ATTRIBUTES_KEY } from "../../../constants/AppConstants";
import { getCurrencyKey, getDropdownOptionsStyles } from "../../../utils/helpers";
import { onTrackMixPanelEvent } from "../../../helpers/eventHandler";
import Download from "../../../components/common/WidgetDownload";

const CampaignOverviewWidget = ({
  config,
  data,
  filters,
  uiConfig,
  onDownload,
  onFilterChange,
}) => {
  const [selectedFilters, setSelectedFilters] = useState(null)

  const chartOptions = useMemo(() => {
    if (!data?.length || !config || !selectedFilters?.metric || !filters?.campaign) return null;
    return constructChart({ data, config, uiConfig, column: selectedFilters?.campaign, metric: selectedFilters?.metric });
  }, [data, config, uiConfig, selectedFilters?.campaign, selectedFilters?.metric]);

  const legends = getLegends({ data, config, column: selectedFilters?.campaign, metric: selectedFilters?.metric });

  const handleFilterChange = (opt, filter) => {
    if (filter?.type !== "trigger") {
      setSelectedFilters(sf => ({ ...sf, [filter?.name]: opt }));
    } else if (!!onFilterChange) {
      onFilterChange([{

        field: filter?.updateKey,
        value: opt[filter.optionIdKey],
      },
      {
        field: filter?.segmentUpdateKey,
        value: opt[filter.optionValueKey],
      }
      ]);
      onTrackMixPanelEvent(
        "Donut chart Option Selected",
        {
          [MIXPANEL_ATTRIBUTES_KEY.WIDGET_NAME]: config?.title,
          "Screen name": "Social Analytics",
          "Option Selected": opt?.[config.optionIdKey || "name"]
        }
      );
    }
  };

  useEffect(() => {
    if (!!config && !!filters) {
      const triggerFilter = config?.filters?.find(f => f?.type === "trigger")
      const triggerFilterOptions = !!triggerFilter?.getOptionsFromFilters ? filters?.[triggerFilter?.optionsKey] : triggerFilter?.options
      const selected = triggerFilterOptions?.find(o => o?.key === filters[triggerFilter?.name])
      if (!selected) return;
      const nonTriggerFilters = config?.filters?.filter(f => f?.type !== "trigger")
      setSelectedFilters(sf => {
        const newFilters = { ...sf, [triggerFilter?.name]: selected }
        nonTriggerFilters.forEach(f => {
          if (!sf?.[f?.name]) {
            newFilters[f?.name] = f?.options[0]
          }
        })
        return newFilters
      })
    }
  }, [filters, config])

  const orientation = config?.orientation || "horizontal"

  return (
    <CampaignOverviewWidgetContainer isEmpty={!data?.length || !chartOptions}>
      <Header screenWidth={uiConfig?.width}>
        <TitleContainer>
          {!!config?.showTitle && <Title text={config?.title || ""} />}
          {!!config?.optionSelection && (
            !!config?.filters?.length && config.filters.map((filter, index) => (
              <Dropdown
                key={filter.name}
                options={!!filter?.getOptionsFromFilters ? filters?.[filter?.optionsKey] : filter?.options}
                idKey={filter?.optionIdKey || "display"}
                valueKey={filter?.optionValueKey || "display"}
                selected={selectedFilters?.[filter?.name]}
                onChange={(opt) => handleFilterChange(opt, filter)}
                customOptionsContainerStyle={{ minWidth: "8rem" }}
                dropdownButtonStyle={{ minWidth: "8rem" }}
              />
            )
            ))}
        </TitleContainer>
        {
          !!onDownload && (
            <Download onDownload={onDownload} />
          )
        }
      </Header>
      {!!chartOptions && !!data?.length && (
        <ContentContainer screenWidth={uiConfig?.width} orientation={orientation}>
          <ChartContainer>
            <Chart options={chartOptions} />
          </ChartContainer>
          <LegendsContainer>
            {
              !!legends?.length &&
              legends.map((legend) => (
                <Legend key={legend.label}>
                  <Marker color={legend.color} />
                  <LegendContent>
                    <Label>{legend.label}</Label>
                  </LegendContent>
                </Legend>
              ))}
          </LegendsContainer>
        </ContentContainer>
      )}
      {(!data?.length || !chartOptions) && (
        <WidgetEmptyState />
      )}
    </CampaignOverviewWidgetContainer>
  );
};

export default CampaignOverviewWidget;