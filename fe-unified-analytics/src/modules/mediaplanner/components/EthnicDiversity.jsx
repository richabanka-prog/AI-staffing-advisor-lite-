import React from "react";
import Highcharts from "highcharts";
import HighchartsReact from "highcharts-react-official";
import { Box, Typography } from "@mui/material";

const EthnicDiversity = ({ data }) => {
  console.log(data, "data");
  const isDataEmpty = !data || Object.keys(data ?? {}).length === 0;
  const ethnicCategories = Object.keys(data ?? {});
  const ethnicCategoriesColors = [
    "#525DC2",
    "#82B2F9",
    "#7CE0F0",
    "#C5E08C",
    "#EAD485",
  ];
  const totalCount = Object.values(data ?? {}).reduce(
    (sum, count) => sum + count,
    0
  );

  const ethnicCategoriesData = ethnicCategories?.map((category, index) => ({
    color: ethnicCategoriesColors[index],
    y: totalCount ? Math.round((data[category] / totalCount) * 100) : 0,
  }));

  const options = {
    chart: {
      type: "bar",
      height: 187,
      width: 709,
    },
    title: {
      text: "",
    },
    xAxis: {
      categories: ethnicCategories,
      labels: {
        style: {
          fontFamily: "San Francisco",
          color: "#374151",
          lineHeight: "1.6",
          fontSize: "14px",
          fontWeight: "400",
        },
      },
      lineColor: "#E2E8F0",
    },
    yAxis: {
      min: 0,
      title: {
        text: null,
      },
      labels: {
        format: "{value}",
        style: {
          color: "#718096",
        },
        align: "middle",
      },
      opposite: true,
      gridLineWidth: 1,
      gridLineColor: "#E2E8F0",
      margin: 0,
      endOnTick: false,
    },
    plotOptions: {
      bar: {
        dataLabels: {
          enabled: true,
          format: "{y}%",
          style: {
            fontSize: "14px",
            fontWeight: "500",
            fontFamily: "San Francisco",
            color: "#1A202C",
            lineHeight: "1.6",
          },
        },
      },
      series: {
        pointWidth: 12,
      },
    },
    series: [
      {
        name: "Percentage",
        data: ethnicCategoriesData,
        showInLegend: false,
      },
    ],
    credits: {
      enabled: false,
    },
    tooltip: {
      formatter: function () {
        return `<b>${this.x}</b>: ${this.y}%`;
      },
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
      <Typography variant="subtitle2Medium" color="text.darker">
        Ethnic Diversity
      </Typography>
      {isDataEmpty ? (
        <Box
          sx={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            height: "100%",
            flexDirection: "column",
            width: "571px",
          }}
        >
          <Typography variant="body2Regular" color="text.main">
            No Ethnic Diversity data available in
          </Typography>
          <Typography variant="body2Regular" color="text.main">
            this location
          </Typography>
        </Box>
      ) : (
        <HighchartsReact highcharts={Highcharts} options={options} />
      )}
    </Box>
  );
};

export default EthnicDiversity;
