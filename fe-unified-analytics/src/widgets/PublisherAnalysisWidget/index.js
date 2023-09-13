import React, { useCallback, useEffect, useMemo, useState } from "react";
import Highcharts from "highcharts";
import variablePie from "highcharts/modules/variable-pie";
import HighchartsReact from "highcharts-react-official";

import {
  PublisherAnalysisContainer,
  TextContainer,
  HeaderContainer,
  EmptyContainer,
  Text,
  ChartContainer,
  Filters,
  LegendsContainer,
  LegendContainer,
  Legend,
  Link,
} from "./styles";
import {
  constructChart,
  getLegends,
  parseData,
  generateCircles,
} from "./helpers";

import Title from "../../components/common/Title";
import Dropdown from "../../components/common/Dropdown";
import Tooltip from "../../components/common/Tooltip";
import EmptyText from "../../components/common/EmptyText";

import { DASHBOARD_MAP } from "../../constants/AppConstants";
import { getCurrencyKey } from "../../utils/helpers";
import DetailedInsights from "../../components/common/DetailedInsights";

variablePie(Highcharts);

const CUSTOM_OPTION_STYLE = {
  width: "auto",
};

const PublisherAnalysisWidget = ({ data, config, onViewMore }) => {
  const [compareOption, setCompareOption] = useState(null);

  const currencyKey = getCurrencyKey(data);

  const chartOptions = useMemo(() => {
    if (!!data?.length && compareOption && !!config) {
      const [valueKey1, valueKey2] = compareOption.keys;
      const [display1, display2] = compareOption.display;
      const parsedData = parseData(data, valueKey1);

      const options = constructChart(
        parsedData,
        display1,
        display2,
        valueKey1,
        valueKey2,
        config.publisherTargetKey,
        currencyKey
      );
      const circles = generateCircles(parsedData, valueKey2, currencyKey);
      const legends = getLegends(
        data,
        config.publisherTargetKey,
        "value",
        valueKey1
      );
      return { options, circles, legends };
    }

    return null;
  }, [data, compareOption]);

  const getTrimmedText = useCallback((text) => {
    if (text) {
      return text.length > 20 ? `${text.substring(0, 20).trim()}...` : text;
    }
    return "";
  }, []);

  useEffect(() => {
    if (config?.options?.length && !compareOption) {
      setCompareOption(config?.options[0]);
    }
  }, [config?.options, compareOption]);

  return (
    <PublisherAnalysisContainer>
      <TextContainer>
        <HeaderContainer>
          <Filters>
            {!!config?.showTitle && <Title text={config?.title} />}
            {!!config?.optionSelection && (
              <Dropdown
                options={config?.options}
                idKey="label"
                valueKey="label"
                selected={compareOption}
                onChange={(option) => setCompareOption(option)}
                customOptionStyle={CUSTOM_OPTION_STYLE}
                className="Publisher__dropdown"
              />
            )}
          </Filters>
          {!!config?.viewMore && !!chartOptions?.options && (
            <Link
              onClick={() =>
                onViewMore(DASHBOARD_MAP[config?.viewMoreDbKey]?.dashboardKey)
              }
            >
              <DetailedInsights />
            </Link>
          )}
        </HeaderContainer>
        {!chartOptions?.options && (
          <EmptyContainer>
            <EmptyText />
          </EmptyContainer>
        )}
      </TextContainer>
      <ChartContainer>
        <LegendsContainer>
          {chartOptions?.options &&
            chartOptions?.legends?.map((legend) => (
              <LegendContainer key={legend.name}>
                <Legend color={legend.color} />
                <Tooltip text={legend.name}>
                  <Text>{getTrimmedText(legend.name)}</Text>
                </Tooltip>
              </LegendContainer>
            ))}
        </LegendsContainer>
        <div className="chart-container">
          {!!chartOptions && (
            <HighchartsReact
              highcharts={Highcharts}
              options={chartOptions.options}
            />
          )}
          {chartOptions?.options && chartOptions?.circles?.map((item) => item)}
        </div>
      </ChartContainer>
    </PublisherAnalysisContainer>
  );
};

export default PublisherAnalysisWidget;
