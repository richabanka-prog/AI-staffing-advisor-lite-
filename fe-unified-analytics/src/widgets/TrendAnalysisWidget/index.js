import React, { useEffect, useMemo, useState } from "react";
import Highcharts from "highcharts";
import HighchartsReact from "highcharts-react-official";

import Title from "../../components/common/Title";
import Dropdown from "../../components/common/Dropdown";
import EmptyText from "../../components/common/EmptyText";
import { Text } from "../../components/common/Title/styles";

import {
  constructChart,
  getDayDifference,
  getCurrentDateLegend,
  getCompareDateLegend
} from "./helpers";
import {
  TrendsAnalysisContainer,
  EmptyContainer,
  HeaderLeft,
  HeaderRight,
  HeaderContainer,
  TextContainer,
  LegendParentContainer
} from "./styles";
import { DEVICE_SIZES_PX } from "../../constants/AppConstants";

const DROPDOWN_BUTTON_STYLE = {
  width: '100%',
  marginTop: '1rem',
};

const TrendAnalysis = ({
  data,
  config,
  filters,
  uiConfig
}) => {
  const [trendAnalysisOption, setTrendAnalysisOption] = useState(null);

  console.log('navigator', navigator.userAgent)

  const onMetricChange = (option) => {
    setTrendAnalysisOption(option);
  };

  const chartOptions = useMemo(() => {
    if (data?.length && trendAnalysisOption?.key && !!config) {
      const key = trendAnalysisOption.key;
      const displayKey = trendAnalysisOption.display;
      const daysDifference = getDayDifference(filters?.date);
      const options = constructChart({
        data,
        key,
        displayKey: displayKey,
        daysDifference,
        config,
        uiConfig
      });
      return options;
    }

    return null;
  }, [data, trendAnalysisOption, config, uiConfig]);

  useEffect(() => {
    if (config?.options?.metrics?.length && !trendAnalysisOption) {
      setTrendAnalysisOption(config?.options.metrics[0]);
    }
  }, [config?.options?.metrics, trendAnalysisOption]);

  useEffect(() => {
    window.onmessage = (event) => {
      console.log("window message in trend analysis widget", event.data)
    };
    return () => {
      window.onmessage = null;
    };
  }, [])

  return (
    <TrendsAnalysisContainer>
      <TextContainer>
        <HeaderContainer screenWidth={uiConfig?.width}>
          <HeaderLeft screenWidth={uiConfig?.width}>
            {
              config?.showTitle && <Title text={config?.title} />
            }
            {
              config?.optionSelection && (
                <Dropdown
                  options={config?.options?.metrics}
                  idKey="key"
                  valueKey="display"
                  selected={trendAnalysisOption}
                  onChange={onMetricChange}
                  dropdownButtonStyle={uiConfig?.width < DEVICE_SIZES_PX.TABLET ? DROPDOWN_BUTTON_STYLE : {}}
                />
              )
            }
          </HeaderLeft>
          <HeaderRight screenWidth={uiConfig?.width}>
            <Text>
              <LegendParentContainer screenWidth={uiConfig?.width}>
                {getCurrentDateLegend(filters, uiConfig)}
                {getCompareDateLegend(filters, uiConfig)}
              </LegendParentContainer>
            </Text>
          </HeaderRight>
        </HeaderContainer>
        {
          !chartOptions && (
            <EmptyContainer>
              <EmptyText />
            </EmptyContainer>
          )
        }
      </TextContainer>
      {
        !!chartOptions && (
          <HighchartsReact highcharts={Highcharts} options={chartOptions} />
        )
      }
    </TrendsAnalysisContainer>
  );
};

export default TrendAnalysis;
