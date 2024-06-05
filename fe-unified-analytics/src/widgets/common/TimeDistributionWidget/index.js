import React, { useEffect, useMemo, useState } from "react";

import {
  TimeDistributionContainer,
  HeaderContainer,
  EmptyContainer,
  Link,
  Filters,
  TitleContainer,
} from "./styles";

import Title from "../../../components/common/Title";
import Dropdown from "../../../components/common/Dropdown";
import EmptyText from "../../../components/common/EmptyText";
import DetailedInsights from "../../../components/common/DetailedInsights";
import Chart from "../../../components/common/Chart";

import { constructTimeChart } from "./helpers";
import { DEVICE_SIZES_PX, MIXPANEL_ATTRIBUTES_KEY } from "../../../constants/AppConstants";
import { onTrackMixPanelEvent } from "../../../helpers/eventHandler";

const CUSTOM_OPTION_STYLE = {
  maxWidth: "10rem",
  minWidth: "auto",
};

const DROPDOWN_BUTTON_STYLE = {
  width: "100%",
  marginTop: "1rem",
};

const CUSTOM_OPTIONS_CONTAINER_STYLE = {
  width: "100%",
};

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
    <TimeDistributionContainer>
      <HeaderContainer>
        <Filters screenWidth={uiConfig?.width}>
          {
            !!config?.showTitle && (
              <TitleContainer>
                <Title text={config?.title || ""} />
              </TitleContainer>
            )
          }
          {
            (!!config?.optionSelection && !!data?.length) && (
              <Dropdown
                idKey="display"
                valueKey="display"
                options={config?.options}
                selected={metricFilter}
                onChange={onFilterChange}
                customOptionStyle={
                  !!uiConfig &&
                    !!uiConfig.width &&
                    uiConfig.width < DEVICE_SIZES_PX.MOBILE
                    ? CUSTOM_OPTION_STYLE
                    : { ...CUSTOM_OPTION_STYLE, minWidth: "10rem" }
                }
                dropdownButtonStyle={
                  !!uiConfig &&
                    !!uiConfig.width &&
                    uiConfig.width < DEVICE_SIZES_PX.MOBILE
                    ? DROPDOWN_BUTTON_STYLE
                    : {}
                }
                customOptionsContainerStyle={
                  !!uiConfig &&
                    !!uiConfig.width &&
                    uiConfig.width < DEVICE_SIZES_PX.MOBILE
                    ? CUSTOM_OPTIONS_CONTAINER_STYLE
                    : {}
                }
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
          <EmptyContainer>
            <EmptyText />
          </EmptyContainer>
        )
      }
      {
        !!timeChartOptions && (
          <Chart options={timeChartOptions} />
        )
      }
    </TimeDistributionContainer>
  );
};

export default TimeDistributionWidget;
