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
  GlobeIcon,
  GlobeIconArrow,
  GlobeIconTextContainer
} from "./styles";
// import { info, globe } from "../../assets/icons";

import Title from "../../components/common/Title";
import Dropdown from "../../components/common/Dropdown";
import EmptyText from "../../components/common/EmptyText";
import DetailedInsights from "../../components/common/DetailedInsights";
import { Icon } from "../../components/common";

import { constructTimeChart } from "./helpers";

const CUSTOM_OPTION_STYLE = {
  width: "auto",
};

const INDEED_CALLOUT_TEXT = ["The results exclude data from", " Indeed", ", as Indeed does not provide us with statistics at the required granularity."]

const TimeDistributionWidget = ({ data, config, filters, onViewMore }) => {
  const [timeFilter, setTimeFilter] = useState(null);
  const [isInfoHovering, toggleHovering] = useState(false)
  const [isGlobeHovering, toggleGlobeHovering] = useState(false)

  useEffect(() => {
    if (config?.options?.length && !timeFilter) {
      setTimeFilter(config.options[0]);
    }
  }, [config?.options, timeFilter]);

  const timeChartOptions = useMemo(() => {
    if (!!data?.length && !!config) {
      if (config.optionSelection && !!timeFilter) {
        return constructTimeChart(
          data,
          config,
          timeFilter.targetKey,
          timeFilter.valueKey,
          timeFilter.display,
          config?.viewMore
        );
      } else if (!config.optionSelection && !!filters) {
        return constructTimeChart(
          data,
          config,
          config.metricTargetKey,
          config.metricValueKey,
          filters,
          config?.viewMore
        );
      }
    }

    return null;
  }, [data, config, timeFilter, filters]);

  const onFilterChange = (option) => {
    setTimeFilter(option);
  };

  return (
    <TimeDistributionContainer>
      <HeaderContainer>
        <Filters>
          {!!config?.showTitle && (
            <TitleContainer>
              <Title text={config?.title || ""} />
              <Icon
                name="info"
                onMouseEnter={() => toggleHovering(true)}
                onMouseLeave={() => toggleHovering(false)}
              />
              {/* <img
                src={info}
                alt="info"
                onMouseEnter={() => toggleHovering(true)}
                onMouseLeave={() => toggleHovering(false)}
              /> */}
              {isInfoHovering && (
                <>
                  <InfoContainer>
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
              customOptionStyle={CUSTOM_OPTION_STYLE}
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
              <GlobeIconTextContainer  >
                Results are in UTC timezone
              </GlobeIconTextContainer>
              <GlobeIconArrow />
            </>
          )}
        </GlobeIconContainer>
        {config?.viewMore && !!timeChartOptions && (
          <Link onClick={() => onViewMore("timeDistribution")}>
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
