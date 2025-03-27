import React from "react";
import Highcharts from "highcharts";
import HighchartsReact from "highcharts-react-official";
import { Box, Typography, Tooltip } from "@mui/material";

const CompetitorBarGraph = ({ data }) => {
  // Check if data is empty or undefined
  const isDataEmpty = !data || Object.keys(data ?? {}).length === 0;

  // If data is empty, show the "No data" message

  // If data exists, proceed with the original component
  const competitorCatgeories = Object.keys(data ?? {});
  const bargraphColors = [
    "#7681E8",
    "#82B2F9",
    "#59CEE0",
    "#85CB8B",
    "#FFC296",
  ];

  // Function to truncate long names
  const truncateName = (name, maxLength = 20) => {
    if (!name) return "";
    if (name.length <= maxLength) return name;
    return name.substring(0, maxLength) + "...";
  };

  // Create truncated categories for display
  const truncatedCategories = competitorCatgeories.map((name) =>
    truncateName(name)
  );

  const plotSeriesData = competitorCatgeories?.map((key, index) => ({
    y: data[key],
    color: bargraphColors[index],
    // Store original name for tooltip
    originalName: key,
  }));

  const options = {
    chart: {
      type: "column",
      height: 258,
      width: 571,
      marginBottom: 80, // Increase bottom margin to accommodate labels
    },
    title: {
      text: "",
    },
    xAxis: {
      categories: truncatedCategories,
      title: {
        text: "Competitors",
        style: {
          color: "#3D4759",
        },
        margin: 13,
        align: "middle",
        x: -40,
      },
      labels: {
        style: {
          color: "#718096",
        },
        // Limit label height and add ellipsis
        overflow: "ellipsis",
        rotation: 0,
        y: 20,
        // Ensure labels don't take too much space
        useHTML: true,
        formatter: function () {
          const index = this.axis.categories.indexOf(this.value);
          const originalName = competitorCatgeories[index];
          return `<div style="max-width: 80px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;" title="${originalName}">${this.value}</div>`;
        },
      },
      lineColor: "#CBD5E0",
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
        },
      },
    },
    tooltip: {
      formatter: function () {
        // Use the original name in tooltip
        return `<b>${this.point.originalName}</b><br/>${this.y} postings`;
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
          Discover top competitors in your category and location to stay ahead
        </Typography>
      </Box>
      {isDataEmpty ? (
        <Box
          sx={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            height: "100%",
            flexDirection: "column",
            width: "571px",
            height: "258px",
          }}
        >
          <Typography variant="body2Regular" color="text.main">
            No competitor data available in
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

export default CompetitorBarGraph;
