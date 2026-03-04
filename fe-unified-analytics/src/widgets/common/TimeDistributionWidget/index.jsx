import React, { useEffect, useMemo, useState } from "react";

import {
  TimeDistributionContainer,
  Header,
  TextContainer,
  DownloadContainer,
  Body,
  Footer,
  TitleContainer,
} from "./styles";

import Title from "../../../components/common/Title";
import Dropdown from "../../../components/common/Dropdown";
import DetailedInsightsLink from "../../../components/common/DetailedInsightsLink";
import WidgetEmptyState from "../../../components/common/WidgetEmptyState";
import Chart from "../../../components/common/Chart";
import WidgetDownload from "../../../components/common/WidgetDownload";
import InfoPopup from "../../../components/common/InfoPopup";

import { constructTimeChart } from "./helpers";
import { MIXPANEL_ATTRIBUTES_KEY } from "../../../constants/AppConstants";
import Mixpanel from "../../../services/MixPanel";

const INDEED_CALLOUT_TEXT = [
  "The results exclude data from",
  " Indeed",
  ", as Indeed does not provide us with statistics at the required granularity.",
];

const TimeDistributionWidget = ({
  data,
  config,
  filters,
  onDetailedInisights,
  onDownload
}) => {
  const [timeFilter, setTimeFilter] = useState(null);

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
                {
                  !!config?.showIndeedCallout && (
                    <InfoPopup text={INDEED_CALLOUT_TEXT.join(" ")} />
                  )
                }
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
              />
            )
          }
        </TitleContainer>
        <DownloadContainer>
          <InfoPopup
            text="Results are in UTC timezone"
            className="GlobeIconTextContainer"
            icon="globe"
          />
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
            <DetailedInsightsLink onClick={() => onDetailedInisights()} />
          )
        }
      </Footer>
    </TimeDistributionContainer>
  );
};

export default TimeDistributionWidget;
