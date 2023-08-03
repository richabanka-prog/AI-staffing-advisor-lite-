import React, { useEffect, useMemo, useState } from "react";
import Highcharts from "highcharts";
import HighchartsReact from "highcharts-react-official";

import {
  TimeDistributionContainer,
  HeaderContainer,
  EmptyContainer,
  Link,
  Filters,
} from "./styles";
import { constructTimeChart } from "./helpers";
import Title from "../../components/common/Title";
import Dropdown from "../../components/common/Dropdown";
import EmptyText from "../../components/common/EmptyText";
import DetailedInsights from "../../components/common/DetailedInsights";

const CUSTOM_OPTION_STYLE = {
  width: "auto",
};

const TimeDistributionWidget = ({ data, config, filters, onViewMore }) => {
  const [timeFilter, setTimeFilter] = useState(null);

  useEffect(() => {
    if (config?.options?.length) {
      setTimeFilter(config.options[0]);
    }
  }, [config?.options]);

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
          {!!config?.showTitle && <Title text={config?.title || ""} />}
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
        {config?.viewMore && (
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
