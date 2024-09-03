import React, { useEffect, useMemo, useState } from "react";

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
import WidgetEmptyState from "../../../components/common/WidgetEmptyState";
import { MIXPANEL_ATTRIBUTES_KEY } from "../../../constants/AppConstants";
import { getDropdownOptionsStyles } from "../../../utils/helpers";
import { onTrackMixPanelEvent } from "../../../helpers/eventHandler";
import Checkbox from "../../../components/common/Checkbox";

const STATS_TITLE_STYLE = {
  overflow: "hidden",
  display: "-webkit-box",
  WebkitBoxOrient: "vertical",
  wordBreak: "break-all",
  width: "max-content",
};

const FunnelWidget = ({
  data,
  config,
  filters,
  uiConfig,
  onTriggerLocalFilter,
}) => {
  const [options, setOptions] = useState([])
  const [selection, setSelection] = useState(null)
  const [showFirstFunnelLevel, setShowFirstFunnelLevel] = useState(false)

  const [funnelData, setFunnelData] = useState(data);

  const chartData = useMemo(() => {
    if (!!data?.length && !!config) {
      const nullData = isNullData(data, config);
      if (nullData) {
        return null;
      }

      const parsed = parseFunnelData(funnelData, config?.dataConfig);
      const stats = parsed.stats;
      const options = constructFunnelChart(parsed?.parsedData, uiConfig , config);

      return {
        stats,
        options,
      };
    }

    return null;
  }, [data, config, showFirstFunnelLevel]);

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
          "Screen name": "Career site",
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

  const handleFunnelCheckboxChange = (event) => {
    if (event.target.checked) {
      setShowFirstFunnelLevel(true);
      setFunnelData(data.slice(1));
    } else {
      setShowFirstFunnelLevel(false);
      setFunnelData(data);
    }
  };

  return (
    <FunnelWidgetContainer isEmpty={!data?.length || !chartData}>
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
        {!!config?.showFirstFunnelLevelCheckbox && (
          <Checkbox
            key={"firstFunnelLevelCheckbox"}
            id={"firstFunnelLevelCheckbox"}
            label={config?.showFirstFunnelLevelLabel}
            checked={showFirstFunnelLevel}
            onChange={handleFunnelCheckboxChange}
          />
        )}
      </HeaderContainer>
      {
        !!data?.length && (
          <ContentContainer>
          {!!chartData?.stats?.length && (
            <StatsContainer
              screenWidth={uiConfig?.width}
              isNormalWidget={!!config?.viewMore}
            >
              {!!chartData?.stats &&
                chartData.stats.map((stat, index) => (
                  <StatContainer key={stat.title}>
                    <Stats firstChild={index === 0} lastChild={index === chartData?.stats?.length - 1}>
                      <Title
                        title={stat.title}
                        text={stat.title}
                        styles={STATS_TITLE_STYLE}
                      />
                      {stat.value !== 0 ? (
                        <>
                          <Value>{stat.value.toLocaleString("en-US")}</Value>
                          {index !== 0 ? (
                            <Stat>{getDrop(stat.drop)}</Stat>
                          ) : null}
                        </>
                      ) : (
                        <EmptyText
                          text="No data"
                          style={{ width: "max-content" }}
                        />
                      )}
                    </Stats>
                  </StatContainer>
                ))}
            </StatsContainer>
          )}
          {!!chartData?.options && <Chart options={chartData?.options} />}
        </ContentContainer>
        )
      }
      {
        (!data?.length || !chartData) && (
          <WidgetEmptyState/>
        )
      }
    </FunnelWidgetContainer>
  );
};

export default FunnelWidget;
