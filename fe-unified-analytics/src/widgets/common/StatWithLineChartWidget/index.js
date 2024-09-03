import React, { useMemo } from "react";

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
  EmptyContainer
} from "./styles";

import Icon from "../../../components/common/Icon";
import Chart from "../../../components/common/Chart";
import Title from "../../../components/common/Title";

import { constructChart , getScore} from "./helpers";
import { formatNumberThousandSeparated, getCurrencySign, getDropdownOptionsStyles} from "../../../utils/helpers";
import { CURRENCY_SIGN_TO_KEY_MAP, DEVICE_SIZES_PX } from "../../../constants/AppConstants";
import EmptyText from "../../../components/common/EmptyText";
import Dropdown from "../../../components/common/Dropdown";
import WidgetEmptyState from "../../../components/common/WidgetEmptyState";


const StatWithLineChartWidget = ({ data, config, uiConfig, onTriggerLocalFilter }) => {
  const [selectedMetric, setSelectedMetric] = useState(null);
  const currencySign = getCurrencySign(data)

  const chartOptions = useMemo(() => {
    return constructChart(data, config, selectedMetric, uiConfig);
  }, [data, config , selectedMetric]);

  const stat = (() => {
    if (!data?.length || !config) return "";
    return data.at(-1)[config.statTargetKey][[config.statValueKey]];
  })();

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
      {!!data?.length && (
        <>
          <ContentContainer>
            <ChartScoreContainer>
              <ScoreText>{score?.value}</ScoreText>
              <LabelText>
                {config?.options
                  ? `${config.scorePrefix} ${selectedMetric?.display}`
                  : config?.statLabel}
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
      {!data?.length && <WidgetEmptyState />}
    </StatWithLineChartWidgetContainer>
  );
};

export default StatWithLineChartWidget;
