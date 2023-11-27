import React, { useEffect, useMemo, useState } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import Highcharts from "highcharts";
import HighchartsReact from "highcharts-react-official";
import Smartlook from 'smartlook-client'

import ChartTooltip from "../../components/common/ChartTooltip";

import {
  SpendTrendsWidgetContainer,
  SpendTrendsHeaderTitle,
  SpendTrendsHeaderContainer,
  Icon,
  SpendTrendsHeaderLegend,
  EmptyContainer,
  LegendsContainer,
} from "./spendTrends.styles";

import {
  getCurrentSpendData,
  getProjectedSpendData,
  getBudgetCap,
  getMaxValue,
  getCurrencySign,
} from "./spendTrends.helper";

import SpendIcon from "./assets/spend";
import BudgetCapIcon from "./assets/budgetCap";
import ProjectedSpendIcon from "./assets/projectedSpend";
import {
  getFormattedDate,
  formatNumberThousandSeparated,
  formatUAData,
} from "../../utils/helpers";
import EmptyText from "../../components/common/EmptyText";

import {
  CURRENCY_SIGN_TO_KEY_MAP,
  DATE_OPTIONS,
} from "../../constants/AppConstants";

Smartlook.init('325d1b57ffc83b274b1cba339d4060d2190b41a2')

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
        <LegendsContainer>
          {LEGENDS.map((legend) => (
            <div key={legend.title}>
              <SpendTrendsHeaderLegend>
                &nbsp;&nbsp;&nbsp;&nbsp;
                <Icon>{legendIcon(legend.imageSrc)}</Icon>
                &nbsp;&nbsp; {legend.title}
              </SpendTrendsHeaderLegend>
            </div>
          ))}
        </LegendsContainer>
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

    console.log("currSpend", currSpend, "projSpend", projSpend);

    const shouldPlotBudget =
      appliedDateFilter.startsWith("this month") ||
      DATE_OPTIONS.find(
        (item) => item.key === "this month"
      ).getDateFilterStringTillEnd() === appliedDateFilter;

    return {
      chart: {
        height: 260,
        type: "areaspline",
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
          const formattedSpend = formatUAData({
            value: this.y,
            currency: currencyKey,
            column: this.series.name,
            type: "standard",
          });

          const label =
            projSpend?.[0]?.x === this.x ? "Spend" : this.series.name;

          return renderToStaticMarkup(
            <ChartTooltip
              title={formattedDate}
              label={label}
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
            const day = d.getUTCDate();
            const month = d.toLocaleDateString("en-US", {
              month: "short",
              timeZone: "UTC",
            });
            return `${day} ${month}`;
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
                  ? "Max Budget " +
                  formatNumberThousandSeparated(
                    budgetCap,
                    CURRENCY_SIGN_TO_KEY_MAP[currencySign],
                    "compact"
                  )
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
          states: {
            inactive: {
              opacity: 1,
            },
            hover: {
              enabled: true,
              halo: {
                size: 0,
              },
            },
          },
        },
      },
    };
  })();

  useEffect(() => {
    if (chartOptions) {
      const chart = Highcharts.charts[0];

      const spendSeries = chart.series.find(
        (series) => series.name === "Predicted Spend"
      );
      const pointIndexToChange = 0;
      const newMarkerOptions = {
        fillColor: "#6D78D8",
        symbol: "circle",
      };

      if (spendSeries?.data?.length) {
        spendSeries.data[pointIndexToChange].update({
          marker: newMarkerOptions,
        });
      }
    }
  }, [chartOptions]);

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
