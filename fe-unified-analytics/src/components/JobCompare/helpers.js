export const getChartDataOptions = ({
  value,
  currency,
  avgMedianCompensation,
  avgMinMarketCompensation,
  avgMaxMarketCompensation,
}) => {
  const POINTS_IN_INTERVAL = 5;

  return {
    chart: {
      margin: [50, 0, 50, 50],
      events: {
        load: function () {
          this.series[0].data.forEach(function (point, i) {
            const labels = [
              "",
              "",
              "Low <br/>(25% below median)",
              "",
              "Median",
              "",
              "High <br/>(25% above median)",
              "",
              "",
            ];
            if (i % POINTS_IN_INTERVAL === 0) {
              point.update({
                color: "black",
                dataLabels: {
                  enabled: true,
                  format: labels[Math.floor(i / POINTS_IN_INTERVAL)],
                  overflow: "justify", // Prevent label overflow
                  crop: true, // Crop labels within the chart area
                  style: {
                    fontSize: "13px",
                    color: "#000", // Set label text color
                  },
                  align: "center", // Adjust alignment as needed
                  verticalAlign: "top", // Adjust vertical alignment as needed
                  x: 0, // Adjust horizontal positioning
                  y: 0, // Adjust vertical positioning
                },
              });
            }
          });
        },
      },
    },
    title: null,
    credits: {
      enabled: false,
    },
    xAxis: {
      alignTicks: false,
      max: value > avgMaxMarketCompensation ? value * 1.25 : avgMaxMarketCompensation * 1.25,
      startOnTick: true, // Start the axis on a tick
      plotLines: [
        {
          color: "#4350A5",
          width: 2,
          value,
          label: {
            formatter: function () {
              return `<div style="z-index: 200;color: var(--plain-gray-500, #6B7280);font-size: 1rem;font-style: normal;font-weight: 400;max-width: 250px">Your job lies here</div>`;
            },
            useHTML: false,
            x: value < avgMedianCompensation ? 20 : -20,
            align: value < avgMedianCompensation ? "left" : "right",
            rotation: 0,
            y: 10,
            verticalAlign: "top",
            style: {
              color: "white",
            },
          },
          zIndex: 100,
        },
      ],
      labels: {
        formatter: function () {
          if(this.value < 0) {
            return ''
          }

          let value = this.value;
          let suffix = "";

          if (value >= 1000000) {
            value /= 1000000;
            suffix = "M";
          } else if (value >= 1000) {
            value /= 1000;
            suffix = "K";
          }

          return currency + Math.trunc(value) + suffix;
        },
      },
    },
    yAxis: {
      gridLineWidth: 0,
      title: {
        text: null,
      },
      labels: {
        enabled: false,
      },
    },
    legend: {
      enabled: false,
    },
    series: [
      {
        type: "bellcurve",
        color: "#525DC2",
        pointsInInterval: POINTS_IN_INTERVAL,
        intervals: 4,
        baseSeries: 1,
        zIndex: -1,
        marker: {
          enabled: false,
        },
      },
      {
        data: [
          avgMinMarketCompensation,
          avgMedianCompensation,
          avgMaxMarketCompensation,
        ],
        visible: false,
      },
    ],
    plotOptions: {
      column: {
        dataLabels: {
          enabled: true,
        },
      },
      series: {
        enableMouseTracking: false,
        borderWidth: 0,
      },
    },
  };
};
