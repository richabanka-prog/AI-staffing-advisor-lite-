import React, { useEffect, useMemo, useState } from "react";

import {
  StatWithLineChartWidgetContainer,
  Header,
  ContentContainer,
  StatsContainer,
  ChartContainer,
  ChartScoreContainer,
  ScoreText,
  LabelText,
  Label,
  Marker,
  LegendsContainer,
  Legend,
  Description
} from "./styles";

import Icon from "../../../components/common/Icon";
import Chart from "../../../components/common/Chart";
import Title from "../../../components/common/Title";

import { constructChart , getScore} from "./helpers";
import { getCurrencySign, getDropdownOptionsStyles} from "../../../utils/helpers";
import { DEVICE_SIZES_PX } from "../../../constants/AppConstants";
import Dropdown from "../../../components/common/Dropdown";
import WidgetEmptyState from "../../../components/common/WidgetEmptyState";


const StatWithLineChartWidget = ({ data, config, uiConfig, onTriggerLocalFilter }) => {
  const [selectedMetric, setSelectedMetric] = useState(null);
  const currencySign = getCurrencySign(data)

  const chartOptions = useMemo(() => {
    return constructChart(data, config, selectedMetric, uiConfig);
  }, [data, config , selectedMetric]);

  const score = getScore(data , config , selectedMetric);

  const onMetricChange = (option) => {
    setSelectedMetric(option);
    if (!!onTriggerLocalFilter && !!config?.isTriggerLocalFilterRequired) {
      onTriggerLocalFilter({
        field: config?.metricUpdateFilter,
        value: option?.[config?.optionIdKey],
      });
    }
  };

  useEffect(() => {
    if (!!config?.options?.length) {
      setSelectedMetric((sel) => sel || config?.options[0]);
    }
  }, [config]);

  return (
    <StatWithLineChartWidgetContainer
      screenWidth={uiConfig?.width}
      isEmpty={!data?.length || !chartOptions}
    >
      <Header>
        <Title text={config?.title || ""} />
        {config?.optionSelection && !!chartOptions && (
          <Dropdown
            options={config?.options}
            idKey={config?.optionIdKey}
            valueKey={config?.optionValueKey}
            selected={selectedMetric}
            onChange={onMetricChange}
            placeholder="Please select metric"
            uiConfig={uiConfig}
            {...getDropdownOptionsStyles(uiConfig)}
          />
        )}
      </Header>
      {!!data?.length && !!chartOptions && (
        <>
          <ContentContainer isBorder={config?.applyChartBorder}>
            <ChartScoreContainer>
              <ScoreText>{score?.value}</ScoreText>
              <LabelText>
                {config?.parseDiffFromPrevious ? (
                  <>
                    {!!score?.description && (
                      <Description>
                        {score?.diffIcon && (
                          <Icon
                            name={score?.diffIcon}
                            alt={"diffIcon"}
                            style={{
                              marginRight: "0.25rem",
                            }}
                          />
                        )}
                        {"  "}
                        {score?.description}
                      </Description>
                    )}
                  </>
                ) : (
                  score?.description
                )}
              </LabelText>
            </ChartScoreContainer>
            <ChartContainer>
              {!!chartOptions && <Chart options={chartOptions} />}
            </ChartContainer>
          </ContentContainer>
          {config?.legends && config?.multi && (
            <LegendsContainer>
              {config?.seriesDataMap.map((legend) => (
                <Legend key={legend.display}>
                  <Marker color={legend.color} />
                  <Label>{legend.display}</Label>
                </Legend>
              ))}
            </LegendsContainer>
          )}
        </>
      )}
      {(!data?.length || !chartOptions) && <WidgetEmptyState />}
    </StatWithLineChartWidgetContainer>
  );
};

export default StatWithLineChartWidget;
