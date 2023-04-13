import React, { useMemo, useState } from "react";
import Highcharts from "highcharts";
import HighchartsReact from "highcharts-react-official";
import styled from "styled-components";
import { FontStyles, GlobalStyle } from "../../styles/GlobalStyles";

import {
  getCurrentSpendData,
  getProjectedSpendData,
  getFormattedSpend,
  getBudgetCap,
  getFormattedDate,
} from "./spendTrends.helper";

import SpendIcon from "./assets/spend";
import BudgetCapIcon from "./assets/budgetCap";
import ProjectedSpendIcon from "./assets/projectedSpend";

const SpendTrendsWidgetContainer = styled.div`
  padding: 0.4rem 1.5rem;
  background-color: white;
  /* border: 1px solid rgb(226, 232, 240); */
  border-radius: 0.5rem;
`;
const SpendTrendsHeaderTitle = styled.p`
  font-style: normal;
  font-weight: 500;
  font-size: 0.9rem;
  line-height: 2rem;
  color: #374151;
`;


//For looker customisation
/* const SpendTrendsWidgetContainer = styled.div`
  padding: 0 1rem;
  background-color: white;
  /* flex: 1; */
/* max-height: 360px; */
// border: 0px solid rgb(226, 232, 240);
// border-radius: 1rem;
/* grid-area: one; */
// `;

// const SpendTrendsHeaderTitle = styled.p`
// font - style: normal;
// font - weight: 600;
// font - size: 0.9rem;
// line - height: 2rem;
// color: #374151;
// margin - top: 1.2rem;
// `;

//end looker customisation
const SpendTrendsHeaderContainer = styled.div`
  padding-top: 4px;
  padding-bottom: 8px;
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

const Icon = styled.div`
  padding-bottom: 0.33rem;
`;

const SpendTrendsHeaderLegend = styled.span`
  color: #475467;
  font-style: normal;
  font-weight: 400;
  display: flex;
  align-items: center;
  font-size: 0.9rem;
`;

const TITLE = "Spend Prediction";

const LEGENDS = [
  {
    title: "Spend",
    imageSrc: "SpendIcon",
  },
  {
    title: "Projected spend",
    imageSrc: "ProjectedSpendIcon",
  },
  {
    title: "Budget Cap",
    imageSrc: "BudgetCapIcon",
  },
];

const SpendTrends = ({ data: spendTrendData }) => {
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
            <div>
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

  const chartOptions = {
    chart: {
      height: 300,
      type: "area",
      events: {
        load: function () {
          const extremeValuesObj = this.yAxis[0].getExtremes();
          if (extremeValuesObj?.max < budgetCap) {
            extremeValuesObj.max += (budgetCap * 1.1);
          }
          setExtremeValues(extremeValuesObj);
          this.yAxis[0].setExtremes(extremeValuesObj.min, extremeValuesObj.max)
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
          "<div style='width: 12rem;font-size: 1rem;'><span style='color: rgb(194,194,194);'><b>" +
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
      max: budgetCap * 1.1,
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
        // color: 'red',
        // fillColor: 'red',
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
        // states: {
        //   inactive: {
        //     opacity: 1,
        //   },
        // },
      },
    },
  };

  return (
    <SpendTrendsWidgetContainer>
      {renderSpendTrendsHeader()}
      {
        spendTrendData?.length && (
          <HighchartsReact highcharts={Highcharts} options={chartOptions} />
        )
      }
    </SpendTrendsWidgetContainer>
  );
};

export default SpendTrends;
