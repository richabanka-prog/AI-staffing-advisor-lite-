import React, { useMemo, useState } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import Highcharts from "highcharts";
import HighchartsReact from "highcharts-react-official";
import styled from "styled-components";

import ChartTooltip from "../../components/common/ChartTooltip";

import {
  getCurrentSpendData,
  getProjectedSpendData,
  getBudgetCap,
  getFormattedDate,
} from "./spendTrends.helper";

import SpendIcon from "./assets/spend";
import BudgetCapIcon from "./assets/budgetCap";
import ProjectedSpendIcon from "./assets/projectedSpend";
import { formatNumber, getFormattedSpend } from "../../utils/helpers";
<<<<<<< HEAD
import EmptyText from "../../components/common/EmptyText";
=======
>>>>>>> c2a7cc6 (added max budget text)

const SpendTrendsWidgetContainer = styled.div`
  padding: 0rem 1.5rem 0.4rem 0.4rem;
  background-color: white;
  /* border: 1px solid rgb(226, 232, 240); */
  border-radius: 0.5rem;
`;
const SpendTrendsHeaderTitle = styled.p`
  font-style: normal;
  font-weight: 500;
  font-size: 1rem;
  line-height: 2rem;
  color: #374151;
  padding-left: 0.6rem;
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
  margin-bottom: 1rem;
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
  font-size: 1rem;
`;

const EmptyContainer = styled.div`
  width: 100%;
  min-height: 40vh;
  display: flex;
  align-items: center;
  justify-content: center;

  span {
    color: #9fa6b2;
    font-size: 1rem;
  }
`;

const Text = styled.span`
  font-size: 0.9rem;
  font-weight: 400;
  color: #9fa6b2;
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

  const chartOptions = {
    chart: {
      height: 260,
      type: "area",
      events: {
        load: function () {
          const extremeValuesObj = this.yAxis[0].getExtremes();
          if (extremeValuesObj?.max < Number(budgetCap)) {
            extremeValuesObj.max += budgetCap * 1.1;
          }
          this.yAxis[0].setExtremes(extremeValuesObj.min > 0 ? extremeValuesObj.min : 0, extremeValuesObj.max);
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
        const formattedDate = getFormattedDate(this.x);
        const formattedSpend = getFormattedSpend(this.y);
        return renderToStaticMarkup(
          <ChartTooltip
            title={formattedDate}
            label={this.series.name}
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
      max: extremeValues?.max,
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
          value: Number(budgetCap),
          width: 2,
        },
      ],
      plotBands: [
        {
          color: "rgba(210, 214, 220, 0.3)",
          from: !!budgetCap ? budgetCap : extremeValues?.max,
          to: extremeValues?.max,
          zIndex: 4,
          label: {
            text: !!budgetCap ? "Max Budget $" + formatNumber(budgetCap) : "", // Content of the label.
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
      ],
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
          enabled: false,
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
          enabled: false,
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
      },
    },
  };

  return (
    <SpendTrendsWidgetContainer>
      {renderSpendTrendsHeader()}
      {spendTrendData?.length ? (
        <HighchartsReact highcharts={Highcharts} options={chartOptions} />
      ) : null}
      {!spendTrendData || spendTrendData.length === 0 ? (
        <EmptyContainer>
          <EmptyText />
        </EmptyContainer>
      ) : null}
    </SpendTrendsWidgetContainer>
  );
};

export default SpendTrends;
