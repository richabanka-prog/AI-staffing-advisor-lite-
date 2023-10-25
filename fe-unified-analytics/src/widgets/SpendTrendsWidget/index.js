import React, { useEffect, useMemo, useState } from "react";
import Highcharts from "highcharts";
import HighchartsReact from "highcharts-react-official";

import {
  SpendTrendsWidgetContainer,
  SpendTrendsHeaderTitle,
  SpendTrendsHeaderContainer,
  Icon,
  SpendTrendsHeaderLegend,
  EmptyContainer,
  LegendsContainer
} from "./styles";

import EmptyText from "../../components/common/EmptyText";

import { constructChart, getMaxValue, getBudgetCap, LEGENDS } from "./helpers";

const SpendTrends = ({
  data,
  config,
  appliedDateFilter
}) => {
  const [extremeValues, setExtremeValues] = useState(null);

  const chartOptions = useMemo(() => {
    if (!!data?.length && !!config && !!appliedDateFilter && !!extremeValues) {
      const options = constructChart(data, config, appliedDateFilter, extremeValues)
      return options
    }
    return null
  }, [data, config, appliedDateFilter, extremeValues])

  useEffect(() => {
    if (!!data?.length && !!config) {
      const budgetCap = getBudgetCap(data, config)
      const maxValue = getMaxValue(data, config);
      console.log({ maxValue })
      const extremeValuesObj = {
        max: maxValue * 1.2,
        min: 0
      }
      if (maxValue < Number(budgetCap)) {
        extremeValuesObj.max = budgetCap * 1.2;
      }
      setExtremeValues(extremeValuesObj);
    }
  }, [data, config])

  return (
    <SpendTrendsWidgetContainer>
      <SpendTrendsHeaderContainer>
        {
          config?.showTitle && <SpendTrendsHeaderTitle>{config?.title}</SpendTrendsHeaderTitle>
        }
        <LegendsContainer>
          {
            LEGENDS.map((legend) => (
              <div key={legend.title}>
                <SpendTrendsHeaderLegend>
                  &nbsp;&nbsp;&nbsp;&nbsp;
                  <Icon>{legend.imageSrc}</Icon>
                  &nbsp;&nbsp; {legend.title}
                </SpendTrendsHeaderLegend>
              </div>
            ))
          }
        </LegendsContainer>
      </SpendTrendsHeaderContainer>
      {
        !!chartOptions && (
          <HighchartsReact highcharts={Highcharts} options={chartOptions} />
        )
      }
      {
        !chartOptions && (
          <EmptyContainer>
            <EmptyText />
          </EmptyContainer>
        )
      }
    </SpendTrendsWidgetContainer>
  );
};

export default SpendTrends;
