import React, { useEffect, useMemo, useState } from "react";

import {
  TimeDistributionContainer,
  DetailedInsightsContainer,
  InfoContainer,
  Arrow,
  Header,
  TextContainer,
  DownloadContainer,
  Body,
  Footer,
  TitleContainer,
  GlobeIconContainer,
  GlobeIconArrow,
  GlobeIconTextContainer,
} from "./styles";

import Title from "../../../components/common/Title";
import Dropdown from "../../../components/common/Dropdown";
import DetailedInsights from "../../../components/common/DetailedInsights";
import Icon from "../../../components/common/Icon";
import WidgetEmptyState from "../../../components/common/WidgetEmptyState";
import Chart from "../../../components/common/Chart";
import WidgetDownload from "../../../components/common/WidgetDownload";

import { constructTimeChart } from "./helpers";
import { DEVICE_SIZES_PX, MIXPANEL_ATTRIBUTES_KEY } from "../../../constants/AppConstants";
import Mixpanel from "../../../services/MixPanel";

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
  onDetailedInisights,
  onDownload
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
      const isValid = (() => {
        if (config.optionSelection && !!timeFilter) return true
        if (!config.optionSelection && !!filters?.metric) return true
        return false
      })()
      if (!isValid) return null

      return constructTimeChart({
        data,
        config,
        filter: timeFilter,
        filters,
        uiConfig
      })
    }
  }, [data, config, timeFilter, filters?.metric]);

  const onFilterChange = (option) => {
    setTimeFilter(option);
    Mixpanel.trackEvent("Time Distribution on Option selected", {
      [MIXPANEL_ATTRIBUTES_KEY.WIDGET_NAME]: config?.title,
      [MIXPANEL_ATTRIBUTES_KEY.SCREEN_NAME]: config?.screenName || "",
      [MIXPANEL_ATTRIBUTES_KEY.SELECTION_MADE]: option?.display,
    });
  };

  return (
    <TimeDistributionContainer>
      <Header>
        <TitleContainer>
          {
            !!config?.showTitle && (
              <TextContainer>
                <Title text={config?.title || ""} />
                <Icon
                  name="info"
                  className="InfoIcon"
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
              </TextContainer>
            )
          }
          {
            !!config?.optionSelection && (
              <Dropdown
                idKey="display"
                valueKey="display"
                options={config?.options}
                selected={timeFilter}
                onChange={onFilterChange}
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
        </TitleContainer>
        <DownloadContainer>
          <GlobeIconContainer inViewMore={config?.viewMore}>
            <Icon
              className="GlobeIcon"
              name="globe"
              onMouseEnter={() => toggleGlobeHovering(true)}
              onMouseLeave={() => toggleGlobeHovering(false)}
            />
            {
              isGlobeHovering && (
                <>
                  <GlobeIconTextContainer>
                    Results are in UTC timezone
                  </GlobeIconTextContainer>
                  <GlobeIconArrow />
                </>
              )
            }
          </GlobeIconContainer>
          {
            (!!onDownload) && (
              <WidgetDownload onDownload={onDownload} />
            )
          }
        </DownloadContainer>
      </Header>
      <Body>
        {
          !timeChartOptions && <WidgetEmptyState />
        }
        {
          !!timeChartOptions && <Chart options={timeChartOptions} />
        }
      </Body>
      <Footer>
        {
          config?.viewMore && !!timeChartOptions && (
            <DetailedInsightsContainer
              onClick={() => onDetailedInisights("timeDistribution", uiConfig)}
            >
              <DetailedInsights />
            </DetailedInsightsContainer>
          )
        }
      </Footer>
    </TimeDistributionContainer>
  );
};

export default TimeDistributionWidget;
