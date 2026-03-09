import React, { useEffect, useMemo, useState } from "react";

import {
  Body,
  CompareContainer,
  ContentContainer,
  DropdownContainer,
  Header,
  Label,
  Legend,
  LegendContent,
  LegendsContainer,
  Marker,
  TitleContainer,
} from "./styles";

import Chart from "../../../../../components/common/Chart";
import Dropdown from "../../../../../components/common/Dropdown";
import Title from "../../../../../components/common/Title";
import WidgetEmptyState from "../../../../../components/common/WidgetEmptyState";

import { constructChart, getLegends } from "./helpers";

const NewVisitorsByKeywordWidget = ({ data, config }) => {
  const legends = getLegends({
    data,
    config,
  });

  const chartOptions = useMemo(() => {
    if (!data || !config) return null;

    const options = constructChart({
      data,
      config,
    });
    return options;
  }, [data, config]);

  return (
    <CompareContainer>
      <Header>
        <TitleContainer>
          {!!config?.showTitle && <Title text={config.title} />}
        </TitleContainer>
      </Header>
      <Body>
        <ContentContainer orientation={config?.orientation}>
          <Chart options={chartOptions} />
          <LegendsContainer>
            {!!legends?.length &&
              legends.map((legend) => (
                <Legend key={legend.label}>
                  <Marker color={legend.color} />
                  <LegendContent>
                    <Label>{legend.label}</Label>
                  </LegendContent>
                </Legend>
              ))}
          </LegendsContainer>
        </ContentContainer>
        {(!chartOptions || !data) && <WidgetEmptyState />}
      </Body>
    </CompareContainer>
  );
};

export default NewVisitorsByKeywordWidget;
