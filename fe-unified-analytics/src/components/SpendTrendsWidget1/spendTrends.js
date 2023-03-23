import React, { useMemo, useState } from "react";
import Highcharts from "highcharts";
import HighchartsReact from "highcharts-react-official";

import {
  getCurrentSpendData,
  getProjectedSpendData,
  getFormattedDate,
  getFormattedSpend,
  getBudgetCap,
} from "./spendTrends.helper";

import Spend from "./assets/spend.svg";
import BudgetCap from "./assets/budgetCap.svg";
import ProjectedSpend from "./assets/projectedSpend.svg";

const TITLE = "Spend Prediction";

const LEGENDS = [
  {
    title: "Spend",
    imageSrc: Spend,
  },
  {
    title: "Projected spend",
    imageSrc: ProjectedSpend,
  },
  {
    title: "Budget Cap",
    imageSrc: BudgetCap,
  },
];

const SpendTrends = ({ data: spendTrendData }) => {
  const renderSpendTrendsHeader = () => {
    return (
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flex:"0.75"
        }}
      >
        <div>
          <p
            style={{
              color: "#252F3F",
              fontStyle: "normal",
              fontWeight: "500",
              fontSize: "0.8rem",
            }}
          >
            {TITLE}
          </p>
        </div>
        <div style={{ display: "flex" }}>
          {LEGENDS.map((legend) => (
            <div>
              <span
                style={{
                  color: "#475467",
                  fontStyle: "normal",
                  fontWeight: "400",
                  display: "flex",
                  alignItems: "center",
                }}
              >
                &nbsp;&nbsp;&nbsp;&nbsp;
                <img src={legend.imageSrc} alt={legend.title} />
                &nbsp;&nbsp; {legend.title}
              </span>
            </div>
          ))}
        </div>
      </div>
    );
  };

  const budgetCap = useMemo(
    () => getBudgetCap(spendTrendData),
    [spendTrendData]
  );

  const [extremeValues, setExtremeValues] = useState(null);
  console.log("extremeValues", budgetCap, extremeValues?.max);

  const chartOptions = {
    chart: {
      type: "area",
      events: {
        load: function () {
          const extremeValuesObj = this.yAxis[0].getExtremes();
          console.log("xyz", extremeValuesObj);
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
      width: 130,
      formatter: function () {
        const formattedDate = getFormattedDate(this.x);
        const formattedSpend = getFormattedSpend(this.y);
        return (
          "<div style='width: 10rem;'><span style='color: rgb(194,194,194);'><b>" +
          formattedDate +
          "</b></span> <br><div style='display: flex; justify-content: space-between; color: rgba(255, 255, 255);font-style: normal;font-weight: 500;font-size: 1rem;'><span>Spend</span><span>$" +
          formattedSpend +
          "</span></div></div>"
        );
      },
    },
    legend: {
      enabled: true,
      align: "right",
      verticalAlign: "top",
    },
    xAxis: {
      labels: {
        style: {
          color: "#777777",
          fontStyle: "normal",
          fontWeight: "400",
          fontSize: "1rem",
        },
        type: "datetime",
        dateTimeLabelFormats: {
          day: "%e",
        },
      },
    },
    yAxis: {
      min: 0,
      title: false,
      startOnTick: true,
      labels: {
        style: {
          color: "#777777",
          fontStyle: "normal",
          fontWeight: "400",
          fontSize: "0.8rem",
        },
      },
      plotLines: [
        {
          color: "#656565",
          value: budgetCap,
          width: 2,
        },
      ],
      plotBands: [
        {
          color: "rgba(210, 214, 220, 0.3)",
          from: budgetCap,
          to: extremeValues?.max,
          zIndex: 4,
        },
      ],
    },
    series: [
      {
        name: "Current Spend",
        type: "areaspline",
        color: "#6D78D8",
        marker: {
          symbol: "circle",
        },
        showInLegend: false,
        data: getCurrentSpendData(spendTrendData),
      },
      {
        name: "Projected Spend",
        type: "areaspline",
        dashStyle: "ShortDash",
        color: "#78C4D8",
        marker: {
          symbol: "circle",
        },
        showInLegend: false,
        data: getProjectedSpendData(spendTrendData),
      },
    ],
    credits: {
      enabled: false,
    },
    plotOptions: {
      series: {
        states: {
          findNearestPointBy: "x",
          label: {
            connectorAllowed: false,
          },
          pointPlacement: "on",
          inactive: {
            opacity: 1,
          },
        },
      },
    },
  };

  return (
    <div style={{ padding: "0 2rem", backgroundColor: "white", flex:"0.80" }}>
      {renderSpendTrendsHeader()}
      <HighchartsReact highcharts={Highcharts} options={chartOptions} />
    </div>
  );
};

export default SpendTrends;
