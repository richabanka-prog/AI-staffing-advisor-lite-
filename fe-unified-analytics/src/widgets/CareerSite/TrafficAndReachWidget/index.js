import React, { useMemo, useState, useEffect } from "react";

import {
  TrafficAndReachWidgetContainer,
  Header,
  ContentContainer,
  StatsContainer,
  ChartContainer,
  StatValue,
  StatLabel,
  StatDescriptionText,
  StatDescriptionContainer
} from "./styles";

import Title from "../../../components/common/Title";
import Dropdown from "../../../components/common/Dropdown";
import Chart from "../../../components/common/Chart";
import Icon from "../../../components/common/Icon";

import { constructChart, getStats } from "./helpers";

const TrafficAndReachWidget = ({ data, config, uiConfig }) => {
  const [selection, setSelection] = useState(null);

  const stats = getStats(data, config)

  const chartOptions = useMemo(() => {
    return constructChart(data, config, selection);
  }, [data, config, selection]);

  useEffect(() => {
    if (!!config?.options?.length) {
      setSelection(sel => sel || config.options[0]);
    }
  }, [config?.options]);

  return (
    <TrafficAndReachWidgetContainer>
      <Header>
        {config?.showTitle && <Title text={config?.title || ""} />}
        {
          !!config?.optionSelection && (
            <Dropdown
              options={config?.options}
              idKey="display"
              valueKey="display"
              selected={selection}
              onChange={setSelection}
              customOptionsContainerStyle={{ width: "100%" }}
            />
          )
        }
      </Header>
      <ContentContainer>
        <StatsContainer>
          <StatValue>{stats?.value}</StatValue>
          <StatLabel>{stats?.title}</StatLabel>
          <StatDescriptionContainer>
            {
              stats?.description?.icon && (
                <Icon name={stats?.description?.icon} />
              )
            }
            <StatDescriptionText>{stats?.description?.text}</StatDescriptionText>
          </StatDescriptionContainer>
        </StatsContainer>
        <ChartContainer>
          <Chart options={chartOptions} />
        </ChartContainer>
      </ContentContainer>
    </TrafficAndReachWidgetContainer>
  );
};

export default TrafficAndReachWidget;
