import React, { useEffect, useMemo, useState, useRef } from "react";

import {
  FunnelWidgetContainer,
  ContentContainer,
  HeaderContainer,
  Stat,
  Stats,
  StatsContainer,
  Value,
  StatContainer
} from "./styles";
import {
  constructFunnelChart,
  parseFunnelData,
  isNullData,
  getDrop,
  parseOptions,
} from "./helpers";

import Title from "../../../components/common/Title";
import EmptyText from "../../../components/common/EmptyText";
import Chart from "../../../components/common/Chart";
import Dropdown from "../../../components/common/Dropdown";
import Tooltip from "../../../components/common/Tooltip";
import WidgetEmptyState from "../../../components/common/WidgetEmptyState";

import { MIXPANEL_ATTRIBUTES_KEY } from "../../../constants/AppConstants";
import { getDropdownOptionsStyles } from "../../../utils/helpers";
import { onTrackMixPanelEvent } from "../../../helpers/eventHandler";

const getTitleStyles = (count, ref) => {
  if (count <= 4) return {}
  const containerWidth = ref?.current?.clientWidth
  const totalWidth = containerWidth - 32
  const width = totalWidth / count
  return {
    overflow: "hidden",
    wordBreak: "break-all",
    width: `${width - 32}px`,
    textOverflow: "ellipsis",
    whiteSpace: "nowrap",
  };
}

const FunnelWidget = ({
  data,
  config,
  filters,
  uiConfig,
  onTriggerLocalFilter,
}) => {
  const [options, setOptions] = useState([])
  const [selection, setSelection] = useState(null)
  const containerRef = useRef(null)

  const chartData = useMemo(() => {
    if (!data?.length || !config) return null
    const nullData = isNullData(data, config);
    if (nullData) {
      return null;
    }

    const parsed = parseFunnelData(data, config?.dataConfig);
    const stats = parsed?.stats;
    const options = constructFunnelChart(parsed?.parsedData, uiConfig, config);

    return {
      stats,
      options,
    };
  }, [data, config]);

  const handleOptionChange = (option) => {
    if (onTriggerLocalFilter) {
      onTriggerLocalFilter({
        field: config?.filterUpdateKey,
        value: option[config.optionIdKey],
      });
      onTrackMixPanelEvent(
        "Funnel chart Option Selected",
        {
          [MIXPANEL_ATTRIBUTES_KEY.WIDGET_NAME]: config?.title,
          "Screen name": config?.screenName || "",
          "Option Selected": option?.[config?.optionValueKey || "name"]
        }
      );
    }
  }

  useEffect(() => {
    if (!!filters?.[config?.optionsListKey]) {
      setOptions(parseOptions(filters[config.optionsListKey], config));
    }
  }, [filters, config])

  useEffect(() => {
    if (!!options?.length && !!config) {
      const filterId = filters[config.selectionKey] || config.defaultOptionKey
      setSelection(options.find((item) => item[config.optionIdKey] === filterId));
    }
  }, [options, filters, config]);

  return (
    <FunnelWidgetContainer isEmpty={!data?.length || !chartData} ref={containerRef}>
      <HeaderContainer screenWidth={uiConfig?.width} showFirstFunnelLevelCheckbox={!!config?.showFirstFunnelLevelCheckbox}>
        {
          !!config?.showTitle && <Title text={config.title} />
        }
        {
          !!config?.optionSelection && !!options?.length && (
            <Dropdown
              options={options}
              idKey={config?.optionIdKey || "name"}
              valueKey={config?.optionValueKey || "name"}
              selected={selection}
              onChange={handleOptionChange}
              {...getDropdownOptionsStyles(uiConfig)}
            />
          )
        }
      </HeaderContainer>
      {
        (!!data?.length && !!chartData) && (
          <ContentContainer>
            {
              !!chartData?.stats?.length && (
                <StatsContainer
                  screenWidth={uiConfig?.width}
                  isNormalWidget={!!config?.viewMore}
                >
                  {
                    !!chartData?.stats &&
                    chartData.stats.map((stat, index, self) => (
                      <Stats key={stat.title}>
                        <Tooltip text={stat.title} position="bottom">
                          <Title
                            text={stat.title}
                            styles={getTitleStyles(self.length, containerRef)}
                          />
                        </Tooltip>
                        {stat.value !== 0 ? (
                          <>
                            <Value>{stat.value.toLocaleString("en-US")}</Value>
                            {index !== 0 ? <Stat>{getDrop(stat.drop)}</Stat> : null}
                          </>
                        ) : (
                          <EmptyText text="No data" style={{ width: "max-content" }} />
                        )}
                      </Stats>
                    ))
                  }
                </StatsContainer>
              )
            }
            {!!chartData?.options && <Chart options={chartData?.options} />}
          </ContentContainer>
        )
      }
      {
        (!data?.length || !chartData) && (
          <WidgetEmptyState />
        )
      }
    </FunnelWidgetContainer>
  );
};

export default FunnelWidget;
