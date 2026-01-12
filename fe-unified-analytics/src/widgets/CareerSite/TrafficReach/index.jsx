import React, { useMemo, useState, useEffect } from "react";

import {
  TrafficAndReachContainer,
  Header,
  TitleContainer,
  Body,
  StatsContainer,
  ChartContainer,
  StatValue,
  StatLabel,
  StatDescriptionText,
  StatDescriptionContainer,
} from "./styles";

import Title from "../../../components/common/Title";
import Dropdown from "../../../components/common/Dropdown";
import Chart from "../../../components/common/Chart";
import Icon from "../../../components/common/Icon";
import WidgetEmptyState from "../../../components/common/WidgetEmptyState";
import WidgetDownload from "../../../components/common/WidgetDownload";

import { constructChart, getStats } from "./helpers";
import { MIXPANEL_ATTRIBUTES_KEY } from "../../../constants/AppConstants";
import Mixpanel from "../../../services/MixPanel";

const TrafficAndReach = ({
  data,
  config,
  filters,
  onFilterChange,
  onDownload
}) => {
  const [selection, setSelection] = useState(null);

  const stats = getStats(data, config, selection)

  const chartOptions = useMemo(() => {
    return constructChart(data, config, selection);
  }, [data, config, selection]);

  const handleVistorsFilterChange = (option) => {
    if (onFilterChange) {
      onFilterChange({
        field: config?.updateKey,
        value: option.key,
      });
      Mixpanel.trackEvent("Traffic and reach Option selected", {
        [MIXPANEL_ATTRIBUTES_KEY.WIDGET_NAME]: config?.title,
        [MIXPANEL_ATTRIBUTES_KEY.SCREEN_NAME]: config?.screenName || "",
        [MIXPANEL_ATTRIBUTES_KEY.SELECTION_MADE]: option?.display,
      });
    }
  };

  useEffect(() => {
    if (!!filters?.metric && !!config?.options?.length) {
      setSelection(config.options.find((item) => item.key === filters.metric));
    }
  }, [config?.options, filters]);

  return (
    <TrafficAndReachContainer isEmpty={!(data?.length || 0)}>
      <Header>
        <TitleContainer>
          {config?.showTitle && <Title text={config?.title || ""} />}
          {
            (!!config?.optionSelection && !!config?.options?.length) && (
              <Dropdown
                options={config?.options}
                idKey="display"
                valueKey="display"
                selected={selection}
                onChange={handleVistorsFilterChange}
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
          !!data?.length && (
            <>
              {
                (!!stats) && (
                  <StatsContainer>
                    <StatValue>{stats?.value}</StatValue>
                    <StatLabel>{stats?.title}</StatLabel>
                    <StatDescriptionContainer>
                      {
                        stats?.diff?.icon && (
                          <Icon name={stats?.diff?.icon} />
                        )
                      }
                      <StatDescriptionText>{stats?.diff?.text}</StatDescriptionText>
                    </StatDescriptionContainer>
                  </StatsContainer>
                )
              }
              {
                (!!chartOptions) && (
                  <ChartContainer>
                    <Chart options={chartOptions} />
                  </ChartContainer>
                )
              }
            </>
          )
        }
        {
          !data?.length && (
            <WidgetEmptyState />
          )
        }
      </Body>
    </TrafficAndReachContainer>
  );
};

export default TrafficAndReach;
