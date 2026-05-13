import React, { useMemo, useState, useEffect } from "react";

import { LineChartWidgetContainer, Header, Body, ChartContainer, TitleContainer } from "./styles";

import Chart from "../../../components/common/Chart";
import Title from "../../../components/common/Title";
import Dropdown from "../../../components/common/Dropdown";
import WidgetEmptyState from "../../../components/common/WidgetEmptyState";
import WidgetDownload from "../../../components/common/WidgetDownload";
import InfoPopup from "../../../components/common/InfoPopup";

import { constructChart, getOptionsFromFilters } from "./helpers";

const LineChartWidget = ({ data, config, filters, onFilterChange, onDownload }) => {
  const [selections, setSelections] = useState(null);

  const chartOptions = useMemo(() => {
    return constructChart({ data, config, selections, filters });
  }, [data, config, JSON.stringify(selections), JSON.stringify(filters)]);

  const periodFilter = config?.filters?.find((f) => f?.name === "period");

  const handleFilterChange = (opt, filter) => {
    if (filter?.type !== "trigger") {
      setSelections((sf) => ({ ...sf, [filter?.name]: opt }));
    } else if (!!onFilterChange) {
      onFilterChange({
        field: filter?.updateKey,
        value: opt[filter.optionIdKey],
      });
    }
  };

  useEffect(() => {
    if (!!config && !!filters) {
      if (!!config?.filters?.length) {
        let newSelection = null;
        config.filters.forEach((filter) => {
          if (filter?.type === "trigger") {
            const triggerFilterOptions = !!filter?.getOptionsFromFilters
              ? getOptionsFromFilters({ filters, filter })
              : filter?.options;
            const selected = triggerFilterOptions?.find((o) => {
              if (o?.key === filters[filter?.name]) return true;
              if (!filters[filter?.name] && o?.key === "") return true;
              return false;
            });
            if (!!selected) {
              newSelection = { ...newSelection, [filter?.name]: selected };
            }
          }
        });
        setSelections((selections) => ({ ...selections, ...newSelection }));
      }
    }
  }, [JSON.stringify(filters), JSON.stringify(config)]);

  useEffect(() => {
    if (!!config) {
      const nonTriggerFilters = config?.filters?.filter((f) => f?.type !== "trigger");
      nonTriggerFilters?.forEach((f) => {
        if (!selections?.[f?.name]) {
          setSelections((sf) => ({ ...sf, [f?.name]: f?.options?.[0] }));
        }
      });
    }
  }, [JSON.stringify(config), JSON.stringify(selections)]);

  useEffect(() => {
    if (!!filters?.period) {
      setSelections((sf) => ({
        ...sf,
        period: periodFilter?.options?.find((item) => item.key === filters.period),
      }));
    }
  }, [filters?.period]);

  return (
    <LineChartWidgetContainer isEmpty={!data?.length || !chartOptions}>
      <Header>
        <TitleContainer>
          {config?.showTitle && <Title text={config?.title || ""} />}
          {!!config?.infoText && <InfoPopup text={config?.infoText} />}
          {!!config?.filters?.length &&
            config.filters.map((filter) => (
              <Dropdown
                key={filter?.name}
                options={filter?.options || getOptionsFromFilters({ filters, filter })}
                idKey={filter?.optionIdKey || "display"}
                valueKey={filter?.optionValueKey || "display"}
                selected={selections?.[filter?.name]}
                onChange={(opt) => handleFilterChange(opt, filter)}
              />
            ))}
        </TitleContainer>
        {!!onDownload && <WidgetDownload onDownload={onDownload} />}
      </Header>
      <Body>
        {!!data?.length && !!chartOptions && (
          <ChartContainer>
            <Chart options={chartOptions} />
          </ChartContainer>
        )}
        {!chartOptions && <WidgetEmptyState />}
      </Body>
    </LineChartWidgetContainer>
  );
};

export default LineChartWidget;
