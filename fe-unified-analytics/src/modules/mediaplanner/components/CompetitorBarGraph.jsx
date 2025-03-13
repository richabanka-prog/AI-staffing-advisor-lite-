import React from "react";
import Highcharts from "highcharts";
import HighchartsReact from "highcharts-react-official";
import { Box, Typography } from "@mui/material";

const CompetitorBarGraph = ({ data }) => {
  console.log(data, "competiototo");
  const competitorCatgeories = Object.keys(data ?? {});
  const bargraphColors = [
    "#7681E8",
    "#82B2F9",
    "#59CEE0",
    "#85CB8B",
    "#FFC296",
  ];
  const plotSeriesData = competitorCatgeories?.map((key, index) => ({
    y: data[key],
    color: bargraphColors[index],
  }));
  const options = {
    chart: {
      type: "column",
      height: 258,
      width: 571,
    },
    title: {
      text: "",
    },
    xAxis: {
      categories: competitorCatgeories,
      title: {
        text: "Competitors",
        style: {
          color: "#3D4759", // Setting x-axis labels color
        },
        margin: 13,
        align: "middle",
        x: -40,
      },
      labels: {
        style: {
          color: "#718096", // Setting x-axis labels color
        },
      },
      lineColor: "#CBD5E0", // Setting x-axis line color
      tickColor: "#CBD5E0",
    },
    yAxis: {
      title: {
        text: "Postings",
        style: {
          color: "#3D4759", // Setting x-axis labels color
        },
      },
      min: 0,
      gridLineWidth: 1,
      gridLineColor: "#E2E8F0",
      gridLineDashStyle: "Solid",
      tickInterval: 500,
      labels: {
        style: {
          color: "#718096", // Setting x-axis labels color
        },
      },
    },

    tickColor: "#CBD5E0",
    legend: {
      enabled: false,
    },
    plotOptions: {
      column: {
        borderRadius: 3,
        pointPadding: 0.2,
        groupPadding: 0.2,
        pointWidth: 40,
        dataLabels: {
          enabled: false,
          //   format: "{y} postings",
          //   style: {
          //     fontWeight: "normal",
          //   },
        },
      },
    },
    tooltip: {
      formatter: function () {
        return `${this.y} postings`;
      },
    },
    series: [
      {
        data: plotSeriesData,
      },
    ],
    credits: {
      enabled: false,
      text: "",
      href: "",
    },
  };

  return (
    <Box
      sx={{
        width: "fit-content",
        display: "flex",
        flexDirection: "column",
        gap: 4.5,
        backgroundColor: "white",
        border: "1px solid",
        borderColor: "border.light",
        borderRadius: "12px",
        padding: 3,
      }}
    >
      <Box sx={{ display: "flex", flexDirection: "column", gap: 0.5 }}>
        <Typography variant="subtitle2Medium" color="text.darker">
          Competition
        </Typography>
        <Typography variant="body1Medium" color="text.main">
          Discover top 5 competitors in your category and location to stay ahead
        </Typography>
      </Box>
      <HighchartsReact highcharts={Highcharts} options={options} />
    </Box>
  );
};

export default CompetitorBarGraph;
