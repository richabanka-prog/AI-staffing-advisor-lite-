import React, { useMemo, useState } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import Highcharts from "highcharts";
import HighchartsReact from "highcharts-react-official";

import ChartTooltip from "../../components/common/ChartTooltip";

import {
  SpendTrendsWidgetContainer,
  SpendTrendsHeaderTitle,
  SpendTrendsHeaderContainer,
  Icon,
  SpendTrendsHeaderLegend,
  EmptyContainer,
} from "./spendTrends.styles";

import {
  getCurrentSpendData,
  getProjectedSpendData,
  getBudgetCap,
  getFormattedDate,
  getMaxValue,
  getCurrencySign,
} from "./spendTrends.helper";

import SpendIcon from "./assets/spend";
import BudgetCapIcon from "./assets/budgetCap";
import ProjectedSpendIcon from "./assets/projectedSpend";
import { formatNumber, getFormattedAmount } from "../../utils/helpers";
import EmptyText from "../../components/common/EmptyText";

import {
  CURRENCY_SIGN_TO_KEY_MAP,
  DATE_OPTIONS,
} from "../../constants/AppConstants";

const TITLE = "Spend analysis";

const LEGENDS = [
  {
    title: "Spend",
    imageSrc: "SpendIcon",
  },
  {
    title: "Predicted spend",
    imageSrc: "ProjectedSpendIcon",
  },
  {
    title: "Budget cap",
    imageSrc: "BudgetCapIcon",
  },
];

const isDataNull = (data, key) => {
  return data.every((item) => item[key] === null || item[key] === 0);
};

const getYaxisMaxValue = (extremeValues, budgetCap) =>
  !!extremeValues?.max ? extremeValues?.max * 1.2 : budgetCap * 1.2;

const getCurrentDateFormattedInMs = () => {
  const currentDate = new Date();
  const year = currentDate.getFullYear();
  const month = String(currentDate.getMonth() + 1).padStart(2, "0");
  const day = String(currentDate.getDate()).padStart(2, "0");

  return Date.parse(`${year}-${month}-${day}`);
};

const SpendTrends = ({ data: spendTrendData, appliedDateFilter }) => {
  const currencySign = useMemo(
    () => getCurrencySign(spendTrendData),
    [spendTrendData]
  );

  const legendIcon = (icon) => {
    switch (icon) {
      case "SpendIcon":
        return <SpendIcon />;
      case "BudgetCapIcon":
        return <BudgetCapIcon />;
      case "ProjectedSpendIcon":
        return <ProjectedSpendIcon />;
      default:
        break;
    }
  };
  const renderSpendTrendsHeader = () => {
    return (
      <SpendTrendsHeaderContainer>
        <div>
          <SpendTrendsHeaderTitle>{TITLE}</SpendTrendsHeaderTitle>
        </div>
        <div style={{ display: "flex" }}>
          {LEGENDS.map((legend) => (
            <div key={legend.title}>
              <SpendTrendsHeaderLegend>
                &nbsp;&nbsp;&nbsp;&nbsp;
                <Icon>{legendIcon(legend.imageSrc)}</Icon>
                {/* <img src={legend.imageSrc} alt={legend.title} /> */}
                &nbsp;&nbsp; {legend.title}
              </SpendTrendsHeaderLegend>
            </div>
          ))}
        </div>
      </SpendTrendsHeaderContainer>
    );
  };

  const budgetCap = useMemo(
    () => getBudgetCap(spendTrendData),
    [spendTrendData]
  );

  const [extremeValues, setExtremeValues] = useState(null);

  const chartOptions = (() => {
    const currSpend = getCurrentSpendData(spendTrendData);
    const projSpend = getProjectedSpendData(spendTrendData);
    if (isDataNull(currSpend, "y") && isDataNull(projSpend, "y")) {
      return null;
    }

    const shouldPlotBudget =
      appliedDateFilter.startsWith("this month") ||
      DATE_OPTIONS.find(
        (item) => item.key === "this month"
      ).getDateFilterStringTillEnd() === appliedDateFilter;

    const getCurrencySignForBudgetLine = (currencySign) => {
      console.log('currencySign',currencySign)
      if(currencySign.toLowerCase() === 'chf') return `${currencySign} `;
      return currencySign;
    }

    return {
      chart: {
        height: 260,
        type: "area",
        events: {
          load: function () {
            const maxValue = getMaxValue(spendTrendData);
            const extremeValuesObj = this.yAxis[0].getExtremes();
            extremeValuesObj.max = maxValue * 1.2;
            if (maxValue < Number(budgetCap)) {
              extremeValuesObj.max = budgetCap * 1.2;
            }
            if (extremeValuesObj?.min < 0) {
              extremeValuesObj.min = 0;
            }
            this.yAxis[0].setExtremes(
              extremeValuesObj.min,
              extremeValuesObj.max
            );
            setExtremeValues(extremeValuesObj);
          },
        },
      },
      title: {
        text: null,
      },
      tooltip: {
        useHTML: true,
        backgroundColor: "rgba(31, 31, 31, 0.9)",
        formatter: function () {
          const currencyKey = CURRENCY_SIGN_TO_KEY_MAP[currencySign];
          const formattedDate = getFormattedDate(this.x);
          const currentDateInMs = getCurrentDateFormattedInMs();
          const formattedSpend = getFormattedAmount(this.y, currencyKey);

          const dateLabel =
            currentDateInMs === this.x ? "Spend" : this.series.name;

          return renderToStaticMarkup(
            <ChartTooltip
              title={formattedDate}
              label={dateLabel}
              value={formattedSpend}
            />
          );
        },
      },
      legend: {
        enabled: true,
        align: "right",
        verticalAlign: "top",
      },
      xAxis: {
        lineWidth: 1,
        lineColor: "#8D8D8D",
        gridLineWidth: 1,
        gridLineColor: "#E0E0E0",
        type: "datetime",
        labels: {
          style: {
            color: "#777777",
            fontStyle: "normal",
            fontWeight: "400",
            fontSize: "0.8rem",
          },
          formatter: function () {
            const d = new Date(this.value);
            const month = d.toLocaleDateString("en-US", { month: "short" });
            return `${d.getDate()} ${month}`;
          },
        },
        minPadding: 0,
        maxPadding: 0,
        tickLength: 0,
      },
      yAxis: {
        title: false,
        min: 0,
        lineWidth: 1,
        lineColor: "#8D8D8D",
        gridLineWidth: 1,
        gridLineColor: "#E0E0E0",
        max: getYaxisMaxValue(extremeValues, budgetCap),
        labels: {
          style: {
            color: "#777777",
            fontStyle: "normal",
            fontWeight: "400",
            fontSize: "0.8rem",
          },
        },
        plotLines: shouldPlotBudget
          ? [
              {
                color: "#656565",
                value: Number(budgetCap),
                width: 2,
              },
            ]
          : null,
        plotBands: shouldPlotBudget
          ? [
              {
                color: "rgba(210, 214, 220, 0.3)",
                from: !!budgetCap ? budgetCap : Number.MAX_SAFE_INTEGER,
                to: Number.MAX_SAFE_INTEGER,
                zIndex: 4,
                label: {
                  text: !!budgetCap
                    ? "Max Budget " + getCurrencySignForBudgetLine(currencySign)   + formatNumber(budgetCap)
                    : "", // Content of the label.
                  align: "left",
                  style: {
                    color: "#252F3F",
                    fontWeight: "500",
                    fontSize: "0.8rem",
                    lineHeight: "1rem",
                    marginLeft: "0.5rem",
                  },
                },
              },
            ]
          : null,
        minPadding: 0,
        maxPadding: 0,
        startOnTick: true,
        endOnTick: true,
      },
      series: [
        {
          name: "Spend",
          type: "areaspline",
          color: "#6D78D8",
          marker: {
            enabled: !!spendTrendData && spendTrendData.length === 1,
          },
          showInLegend: false,
          data: currSpend,
        },
        {
          name: "Predicted Spend",
          type: "areaspline",
          dashStyle: "Dash",
          color: "#78C4D8",
          marker: {
            enabled: !!spendTrendData && spendTrendData.length === 1,
          },
          showInLegend: false,
          data: projSpend,
        },
      ],
      credits: {
        enabled: false,
      },
      plotOptions: {
        series: {
          lineWidth: 4,
        },
      },
    };
  })();

  return (
    <SpendTrendsWidgetContainer>
      {renderSpendTrendsHeader()}
      {!!chartOptions && (
        <HighchartsReact highcharts={Highcharts} options={chartOptions} />
      )}
      {!chartOptions || !spendTrendData || spendTrendData.length === 0 ? (
        <EmptyContainer>
          <EmptyText />
        </EmptyContainer>
      ) : null}
    </SpendTrendsWidgetContainer>
  );
};

export default SpendTrends;
