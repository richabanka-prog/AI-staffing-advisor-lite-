import React, { useEffect, useMemo, useState } from "react";

import {
  TimeDistributionContainer,
  HeaderContainer,
  Link,
  Filters,
  TitleContainer,
  ContentContainer,
  ChartContainer,
} from "./styles";

import Title from "../../../components/common/Title";
import Dropdown from "../../../components/common/Dropdown";
import DetailedInsights from "../../../components/common/DetailedInsights";
import Chart from "../../../components/common/Chart";
import WidgetEmptyState from "../../../components/common/WidgetEmptyState";

import { constructTimeChart } from "./helpers";
import { MIXPANEL_ATTRIBUTES_KEY } from "../../../constants/AppConstants";
import { onTrackMixPanelEvent } from "../../../helpers/eventHandler";
import { getDropdownOptionsStyles } from "../../../utils/helpers";

const TimeDistributionWidget = ({
  data,
  config,
  uiConfig,
  onViewMore,
}) => {
  const [metricFilter, setMetricFilter] = useState(null);

  useEffect(() => {
    if (config?.options?.length) {
      setMetricFilter(mf => mf || config.options[0]);
    }
  }, [config?.options]);

  const timeChartOptions = useMemo(() => {
    if (!!data?.length && !!config) {
      if (config.optionSelection && !!metricFilter) {
        return constructTimeChart(
          data,
          config,
          metricFilter.targetKey,
          metricFilter.valueKey,
          metricFilter.display,
          uiConfig
        );
      }
    }

    return null;
  }, [data, config, metricFilter]);

  const onFilterChange = (option) => {
    setMetricFilter(option);
    onTrackMixPanelEvent("Time Distribution on Option Selected", {
      [MIXPANEL_ATTRIBUTES_KEY.WIDGET_NAME]: config.title,
      "Selection Made": option?.display,
    });
  };

  return (
    <TimeDistributionContainer isEmpty={!timeChartOptions}>
      <HeaderContainer screenWidth={uiConfig?.width}>
        <Filters screenWidth={uiConfig?.width}>
          {
            !!config?.showTitle && (
              <TitleContainer>
                <Title text={config?.title || ""} />
              </TitleContainer>
            )
          }
          {
            (!!config?.optionSelection && !!config?.options?.length) && (
              <Dropdown
                idKey="display"
                valueKey="display"
                options={config?.options}
                selected={metricFilter}
                onChange={onFilterChange}
                {...getDropdownOptionsStyles(uiConfig)}
              />
            )
          }
        </Filters>
        {
          config?.viewMore && !!timeChartOptions && (
            <Link
              screenWidth={uiConfig?.width}
              onClick={() => onViewMore("timeDistribution", uiConfig)}
            >
              <DetailedInsights />
            </Link>
          )
        }
      </HeaderContainer>
      {
        !timeChartOptions && (
          <WidgetEmptyState />
        )
      }
      {
        !!timeChartOptions && (
          <ContentContainer>
            <ChartContainer>
              <Chart options={timeChartOptions} />
            </ChartContainer>
          </ContentContainer>
        )
      }
    </TimeDistributionContainer>
  );
};

export default TimeDistributionWidget;
