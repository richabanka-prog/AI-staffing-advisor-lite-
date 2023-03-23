import React, { useMemo, useState } from "react";
import Highcharts from "highcharts";
import HighchartsReact from "highcharts-react-official";
import styled from "styled-components";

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

const SpendTrendsWidgetContainer = styled.div`
  padding: 0 1.5rem;
  background-color: white;
  flex:0.8;
  max-height: 360px;
  border: 1px solid rgb(226, 232, 240);
  border-radius: 12px;
`;

const SpendTrendsHeaderContainer = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

const SpendTrendsHeaderTitle = styled.p`
  font-style: normal;
  font-weight: 600;
  font-size: 14px;
  line-height: 24px;
  color: #374151;
`;

const SpendTrendsHeaderLegend = styled.span`
  color: #475467;
  font-style: normal;
  font-weight: 400;
  display: flex;
  align-items: center;
  font-size:0.8rem;
`;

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
      <SpendTrendsHeaderContainer>
        <div>
          <SpendTrendsHeaderTitle>{TITLE}</SpendTrendsHeaderTitle>
        </div>
        <div style={{ display: "flex" }}>
          {LEGENDS.map((legend) => (
            <div>
              <SpendTrendsHeaderLegend>
                &nbsp;&nbsp;&nbsp;&nbsp;
                <img src={legend.imageSrc} alt={legend.title} />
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

  const chartOptions = {
    chart: {
      height: 300,
      type: "area",
      events: {
        load: function () {
          const extremeValuesObj = this.yAxis[0].getExtremes();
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
          "<div style='width: 10rem;font-size: 0.75rem;'><span style='color: rgb(194,194,194);'><b>" +
          formattedDate +
          "</b></span> <br><div style='display: flex; justify-content: space-between; color: rgba(255, 255, 255);font-style: normal;font-weight: 500;'><span>Spend</span><span>$" +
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
        format: "{value: %e}",
      },
      minPadding: 0,
      maxPadding: 0,
      tickLength: 0,
    },
    yAxis: {
      title: false,
      lineWidth: 1,
      lineColor: "#8D8D8D",
      gridLineWidth: 1,
      gridLineColor: "#E0E0E0",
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
          // label: {
          //   text: "Budget Cap " + budgetCap,
          //   align: "left",
          //   x: 0,
          // },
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
      minPadding: 0,
      maxPadding: 0,
      startOnTick: true,
      endOnTick: true,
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
        dashStyle: "Dash",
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
        lineWidth: 4,
        states: {
          inactive: {
            opacity: 1,
          },
        },
      },
    },
  };

  return (
    <SpendTrendsWidgetContainer>
      {renderSpendTrendsHeader()}
      <HighchartsReact highcharts={Highcharts} options={chartOptions} />
    </SpendTrendsWidgetContainer>
  );
};

export default SpendTrends;
