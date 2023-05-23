import React, { useEffect, useMemo, useState } from "react";
import Highcharts from "highcharts";
import HighchartsReact from "highcharts-react-official";

import {
  TimeDistributionContainer,
  HeaderContainer,
  EmptyContainer,
  Text,
} from "./styles";
import { constructTimeChart } from "./helpers";
import Title from '../../components/common/Title'
import Dropdown from '../../components/common/Dropdown'
import EmptyText from "../../components/common/EmptyText";


const CUSTOM_OPTION_STYLE = {
  width: "auto",
};

const TimeDistributionWidget = ({ data, config }) => {
  const [timeFilter, setTimeFilter] = useState(null);

  useEffect(() => {
    if (config.options?.length) {
      setTimeFilter(config.options[0]);
    }
  }, [config.options]);

  const timeChartOptions = useMemo(() => {
    if (!!data?.length && !!timeFilter) {
      return constructTimeChart(data, config, timeFilter);
    }

    return null;
  }, [data, config, timeFilter]);

  const onFilterChange = (option) => {
    setTimeFilter(option);
  };

  return (
    <TimeDistributionContainer>
      <HeaderContainer>
        <Title text="Time distribution on" />
        <Dropdown
          idKey="display"
          valueKey="display"
          options={config.options}
          selected={timeFilter}
          onChange={onFilterChange}
          customOptionStyle={CUSTOM_OPTION_STYLE}
        />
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
