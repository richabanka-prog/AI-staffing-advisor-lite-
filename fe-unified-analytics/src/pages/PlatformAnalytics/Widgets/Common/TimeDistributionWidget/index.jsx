import React, { useEffect, useMemo, useState } from "react";

import {
  TimeDistributionContainer,
  Header,
  Body,
} from "./styles";

import Title from "../../../../../components/common/Title";
import WidgetEmptyState from "../../../../../components/common/WidgetEmptyState";
import Chart from "../../../../../components/common/Chart";

import { constructTimeChart } from "./helpers";

const TimeDistributionWidget = ({
  data,
  config,
}) => {
  const timeChartOptions = useMemo(() => {
    if (!data?.length && !config) return null;
    return constructTimeChart({
      data,
      config,
    })
  }, [data, config]);

  return (
    <TimeDistributionContainer>
      <Header>
        <Title text={config?.title || ""} />
      </Header>
      <Body>
        {
          !timeChartOptions && <WidgetEmptyState />
        }
        {
          !!timeChartOptions && <Chart options={timeChartOptions} />
        }
      </Body>
    </TimeDistributionContainer>
  );
};

export default TimeDistributionWidget;
