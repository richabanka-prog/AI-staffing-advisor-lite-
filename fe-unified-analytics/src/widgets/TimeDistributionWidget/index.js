import React, { useEffect, useMemo, useState } from "react";
import Highcharts from "highcharts";
import HighchartsReact from "highcharts-react-official";

import {
  TimeDistributionContainer,
  HeaderContainer,
  EmptyContainer,
  Link,
  Filters,
  InfoContainer,
  Arrow,
  TitleContainer,
  GlobeIconContainer,
  GlobeIconArrow,
  GlobeIconTextContainer,
} from "./styles";

import Title from "../../components/common/Title";
import Dropdown from "../../components/common/Dropdown";
import EmptyText from "../../components/common/EmptyText";
import DetailedInsights from "../../components/common/DetailedInsights";
import Icon from "../../components/common/Icon";

import { constructTimeChart } from "./helpers";
import { DEVICE_SIZES_PX, MIXPANEL_ATTRIBUTES_KEY } from "../../constants/AppConstants";
import { getUserAndOtherAttributes } from "../../utils/helpers";
import Mixpanel from "../../services/MixPanel";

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

const INDEED_CALLOUT_TEXT = [
  "The results exclude data from",
  " Indeed",
  ", as Indeed does not provide us with statistics at the required granularity.",
];

const TimeDistributionWidget = ({
  data,
  config,
  filters,
  uiConfig,
  onViewMore,
}) => {
  const [timeFilter, setTimeFilter] = useState(null);
  const [isInfoHovering, toggleHovering] = useState(false);
  const [isGlobeHovering, toggleGlobeHovering] = useState(false);

  useEffect(() => {
    if (config?.options?.length && !timeFilter) {
      setTimeFilter(config.options[0]);
    }
  }, [config?.options, timeFilter]);

  const timeChartOptions = useMemo(() => {
    if (!!data?.length && !!config) {
      console.timeEnd("Time Distribution update run");
      if (config.optionSelection && !!timeFilter) {
        return constructTimeChart(
          data,
          config,
          timeFilter.targetKey,
          timeFilter.valueKey,
          timeFilter.display,
          config?.viewMore,
          uiConfig
        );
      } else if (!config.optionSelection && !!filters) {
        return constructTimeChart(
          data,
          config,
          config.metricTargetKey,
          config.metricValueKey,
          filters,
          config?.viewMore,
          uiConfig
        );
      }
    }

    return null;
  }, [data, config, timeFilter, filters]);

  const onFilterChange = (option) => {
    setTimeFilter(option);
    console.log('Time Distribution on Option Selected', option)
    Mixpanel.trackEvent("Time Distribution on Option Selected", {
      ...getUserAndOtherAttributes(),
      [MIXPANEL_ATTRIBUTES_KEY.WIDGET_NAME]: config.title,
      "Selection Made": option?.display,
    });
  };

  return (
    <TimeDistributionContainer>
      <HeaderContainer>
        <Filters screenWidth={uiConfig?.width}>
          {!!config?.showTitle && (
            <TitleContainer>
              <Title text={config?.title || ""} />
              <Icon
                name="info"
                onMouseEnter={() => toggleHovering(true)}
                onMouseLeave={() => toggleHovering(false)}
              />
              {isInfoHovering && (
                <>
                  <InfoContainer screenWidth={uiConfig?.width}>
                    {INDEED_CALLOUT_TEXT[0]}
                    <strong>{INDEED_CALLOUT_TEXT[1]}</strong>
                    {INDEED_CALLOUT_TEXT[2]}
                  </InfoContainer>
                  <Arrow />
                </>
              )}
            </TitleContainer>
          )}
          {!!config?.optionSelection && (
            <Dropdown
              idKey="display"
              valueKey="display"
              options={config?.options}
              selected={timeFilter}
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
          )}
        </Filters>
        <GlobeIconContainer inViewMore={config?.viewMore}>
          <Icon
            className="GlobeIcon"
            name="globe"
            onMouseEnter={() => toggleGlobeHovering(true)}
            onMouseLeave={() => toggleGlobeHovering(false)}
          />
          {isGlobeHovering && (
            <>
              <GlobeIconTextContainer>
                Results are in UTC timezone
              </GlobeIconTextContainer>
              <GlobeIconArrow />
            </>
          )}
        </GlobeIconContainer>
        {config?.viewMore && !!timeChartOptions && (
          <Link
            screenWidth={uiConfig?.width}
            onClick={() => onViewMore("timeDistribution", uiConfig)}
          >
            <DetailedInsights />
          </Link>
        )}
      </HeaderContainer>
      {!timeChartOptions && (
        <EmptyContainer>
          <EmptyText />
        </EmptyContainer>
      )}
      {!!timeChartOptions && (
        <HighchartsReact highcharts={Highcharts} options={timeChartOptions} />
      )}
    </TimeDistributionContainer>
  );
};

export default TimeDistributionWidget;
