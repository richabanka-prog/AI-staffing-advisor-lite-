import React, { useMemo, useState, useEffect } from "react";

import {
  FunnelWidgetContainer,
  Header,
  Body,
  Footer,
  Drop,
  Diff,
  DiffContainer,
  ValueContainer,
  Stats,
  StatsContainer,
  Value,
  DiffValueContainer,
  TitleContainer,
} from "./styles";

import Title from "../../../components/common/Title";
import EmptyText from "../../../components/common/EmptyText";
import DetailedInsightsLink from "../../../components/common/DetailedInsightsLink";
import WidgetEmptyState from "../../../components/common/WidgetEmptyState";
import Tooltip from "../../../components/common/Tooltip";
import WidgetDownload from "../../../components/common/WidgetDownload";
import Chart from "../../../components/common/Chart";
import Dropdown from "../../../components/common/Dropdown";
import Icon from "../../../components/common/Icon";

import {
  constructChart,
  parseFunnelData,
  isNullData,
  getTitleStyles,
  VIEW_MORE_DISABLED_TEXT,
  getOptionsFromFilters,
} from "./helpers";

const FunnelWidget = ({
  data,
  config,
  filters,
  onFilterChange,
  onDetailedInisights,
  onDownload
}) => {
  const [selection, setSelection] = useState(null);
  const [chartWidth, setChartWidth] = useState(0);

  const chartData = useMemo(() => {
    if (!!data?.length && !!config) {
      const nullData = isNullData(data, config);
      if (nullData) {
        return null;
      }

      const parsed = parseFunnelData({ data, config, sortOrder: filters?.sortOrder });
      const stats = parsed.stats;
      const options = constructChart({ data: parsed.parsedData, config, onLoad: setChartWidth });

      return {
        stats,
        options,
      };
    }

    return null;
  }, [data, config, filters?.sortOrder, setChartWidth]);

  const handleFilterChange = (opt, filter) => {
    if (filter?.type !== "trigger") {
      setSelection(sf => ({ ...sf, [filter?.name]: opt }));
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
        config.filters.forEach(filter => {
          if (filter?.type === "trigger") {
            const triggerFilterOptions = !!filter?.getOptionsFromFilters ? getOptionsFromFilters({ filters, filter }) : filter?.options
            const selected = triggerFilterOptions?.find(o => o?.key === filters[filter?.name] || o?.display === filters[filter?.name])
            if (!!selected) {
              newSelection = { ...newSelection, [filter?.name]: selected }
            }
          }
        })
        setSelection(sf => ({ ...sf, ...newSelection }));
      }
    }
  }, [JSON.stringify(filters), JSON.stringify(config)])

  const statWidth = (chartWidth / chartData?.stats?.length)

  return (
    <FunnelWidgetContainer>
      <Header>
        <TitleContainer>
          {
            !!config?.showTitle && <Title text={config.title} />
          }
          {
            !!config?.filters?.length && config.filters.map((filter) => (
              <Dropdown
                key={filter?.name}
                options={filter?.options || getOptionsFromFilters({ filters, filter })}
                idKey={filter?.optionIdKey || "display"}
                valueKey={filter?.optionValueKey || "display"}
                selected={selection?.[filter?.name]}
                onChange={(opt) => handleFilterChange(opt, filter)}
              />
            ))
          }
        </TitleContainer>
        {
          !!onDownload && <WidgetDownload onDownload={onDownload} />
        }
      </Header>
      <Body>
        {
          !!chartData?.stats?.length && (
            <StatsContainer
              style={{ width: `${chartWidth}px` }}
              isNormalWidget={!!config?.viewMore}
            >
              {
                !!chartData?.stats && (
                  chartData.stats.map((stat, index, self) => (
                    <Stats key={stat.title} style={{ width: `${statWidth}px` }}>
                      <Tooltip text={stat.title} position="bottom">
                        <Title
                          title={stat.title}
                          text={stat.title}
                          styles={getTitleStyles(self.length, statWidth)}
                        />
                      </Tooltip>
                      {stat.value !== 0 ? (
                        !!stat.diff ? (
                          <DiffValueContainer>
                            <ValueContainer>
                              <Value>{stat.value}</Value>
                              <Drop>{stat.drop}</Drop>
                            </ValueContainer>
                            <DiffContainer>
                              {stat.diff.icon && <Icon name={stat.diff.icon} height="5" width="10" />}
                              <Diff>{stat.diff.text}</Diff>
                            </DiffContainer>
                          </DiffValueContainer>
                        ) : (
                          <>
                            <Value>{stat.value}</Value>
                            {index !== 0 ? <Drop>{stat.drop}</Drop> : null}
                          </>
                        )
                      ) : (
                        <EmptyText text="No data" style={{ width: "max-content" }} />
                      )}
                    </Stats>
                  ))
                )
              }
            </StatsContainer>
          )
        }
        {
          !!chartData?.options && <Chart options={chartData.options} />
        }
        {
          !chartData && <WidgetEmptyState />
        }
      </Body>
      <Footer>
        {
          (!!config?.viewMore && !isNullData(data, config) && !!chartData) && (
            <DetailedInsightsLink
              disabled={!!filters?.isViewMoreDisabled}
              disabledText={VIEW_MORE_DISABLED_TEXT}
              onClick={() => {
                if (!filters?.isViewMoreDisabled) {
                  onDetailedInisights();
                }
              }}
            />
          )
        }
      </Footer>
    </FunnelWidgetContainer >
  );
};

export default FunnelWidget;
