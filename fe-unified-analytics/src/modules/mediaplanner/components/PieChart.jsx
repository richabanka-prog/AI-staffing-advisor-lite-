// ... existing code ...
import Highcharts from "highcharts";
import HighchartsReact from "highcharts-react-official";
import HelpIcon from "@mui/icons-material/Help";
import { Box, CircularProgress, Typography } from "@mui/material";
import { formatCurrency } from "@joveo/react-iris";

// PieChart Component

const PieChart = ({ mediaPlanData }) => {
  if (!mediaPlanData?.publisherData?.publisherCategoryWiseData) {
    return (
      <Box
        sx={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          height: "400px",
        }}
      >
        <CircularProgress />
      </Box>
    );
  }

  const { publisherBudgetMap, totalBudget } =
    mediaPlanData.publisherData.publisherCategoryWiseData;

  // Transform data for the pie chart
  const chartData = Object.entries(publisherBudgetMap).map(
    ([category, budget]) => {
      // Calculate percentage
      const percentage = (budget / totalBudget) * 100;

      // Format category name for display
      let displayName;
      if (category === "JobBoard") {
        displayName = "Job-boards";
      } else if (category === "SocialMedia") {
        displayName = "Social media";
      } else {
        displayName = category;
      }

      return {
        name: displayName,
        y: percentage,
        value: budget,
        category: category,
        percentage: percentage,
      };
    }
  );

  // Sort data by percentage (descending)
  chartData.sort((a, b) => b.percentage - a.percentage);

  // Assign colors based on percentage rank
  const colors = ["#7681E8", "#649EF5", "#7CE0F0", "#EAD485", "#C5E08C"];
  chartData.forEach((item, index) => {
    item.color = index < colors.length ? colors[index] : "#74E8FA"; // Default to light blue for any additional categories
  });

  const options = {
    chart: {
      type: "pie",
      height: 400,
      style: {
        fontFamily: "San Francisco, Arial, sans-serif",
      },
    },
    title: {
      text: null,
    },
    tooltip: {
      formatter: function () {
        return (
          `${this.series.name}: <b>${this.point.percentage.toFixed(
            1
          )}%</b><br/>` +
          `Budget: <b>${formatCurrency(this.point.value, "USD", "en-US")}</b>`
        );
      },
    },
    plotOptions: {
      pie: {
        allowPointSelect: true,
        cursor: "pointer",
        dataLabels: {
          enabled: true,
          distance: 30,
          connectorShape: "crookedLine",
          connectorColor: "#cccccc",
          connectorPadding: 5,
          style: {
            fontWeight: "normal",
            fontSize: "14px",
            color: "#333333",
            textOutline: "none",
          },
          formatter: function () {
            return (
              '<span style="font-weight: normal">' +
              this.point.name +
              "</span><br>" +
              '<span style="font-weight: bold">' +
              Math.round(this.percentage) +
              "%</span>"
            );
          },
          useHTML: true,
          softConnector: false,
          connectorWidth: 1.5,
          dashStyle: "dot",
        },
        showInLegend: true,
        innerSize: "60%",
        borderWidth: 0,
        colors: chartData.map((item) => item.color),
        center: ["50%", "50%"], // Ensure the pie chart is centered
      },
    },
    credits: {
      enabled: false,
    },
    legend: {
      enabled: true,
      x: -100,
      layout: "vertical",
      align: "right",
      verticalAlign: "middle",
      useHTML: true, // Enable HTML in legend labels
      labelFormatter: function () {
        // This function returns HTML for each legend item
        return `<div style="display: flex; align-items: center;gap: 2px;margin-bottom: 24px;margin-right: 24px;">
                  <div style="width: 16px; height: 16px; background-color: ${this.color}; 
                              border-radius: 2.5px; margin-right: 8px;"></div>
                  <span style="font-weight: 500; font-size: 12px; 
                             font-family: San Francisco, Arial, sans-serif; 
                             color: #3D4759;">${this.name}</span>
                </div>`;
      },
      // You can remove these as they'll be handled by the HTML
      symbolHeight: 0,
      symbolWidth: 0,
      itemStyle: {
        fontWeight: "500",
        fontSize: "12px",
        fontFamily: "San Francisco, Arial, sans-serif",
        color: "#3D4759",
      },
      events: {
        itemClick: function (e) {
          e.preventDefault();
          // Prevent the default legend click behavior (toggling visibility)
          return false;
        },
      },
    },
    series: [
      {
        name: "Budget Share",
        colorByPoint: true,
        data: chartData,
      },
    ],
  };

  // Format the total budget for display
  const formattedTotalBudget = new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(totalBudget);

  return (
    <>
      <Box sx={{ position: "relative", height: "500px", p: 2 }}>
        <HighchartsReact highcharts={Highcharts} options={options} />

        {/* Center text showing total budget */}
        <Box
          sx={{
            position: "absolute",
            top: "calc(50% - 36px)", // Adjust for the header height (56px/2)
            left: "calc(50% - 120px)", // Adjust for the sidenav width (47px/2)
            transform: "translate(-50%, -50%)",
            textAlign: "center",
            pointerEvents: "none",
            width: "120px", // Fixed width to ensure proper centering
          }}
        >
          <Typography variant="body2Medium" color="text.light">
            Total budget
          </Typography>
          <Typography variant="h5" color="text.dark" fontWeight="bold">
            {formattedTotalBudget}
          </Typography>
        </Box>

        {/* Footer note */}
      </Box>
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: 1,
          mt: 4,
          p: 2,
          backgroundColor: "background.lighter",
          borderRadius: "8px",
        }}
      >
        <HelpIcon sx={{ color: "icon.dark", fontSize: 14 }} />
        <Typography variant="body2Medium" color="text.darker">
          Social media includes Instagram, Tiktok and other platforms
          region-wise and Others include Display-ADs etc
        </Typography>
      </Box>
    </>
  );
};

export default PieChart;
