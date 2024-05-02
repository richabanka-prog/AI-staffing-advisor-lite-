import {
  CURRENCY_SIGN_TO_KEY_MAP,
  DEVICE_SIZES_PX,
} from "../../../constants/AppConstants";
import { formatNumberThousandSeparated } from "../../../utils/helpers";

export const getChartDataOptions = ({
  currency,
  lowMarketCompensation,
  medianMarketCompensation,
  highMarketCompensation,
}) => {
  const POINTS_IN_INTERVAL = 5;

  const LABELS = [
    "Low <br/>(25% below median)",
    "Median",
    "High <br/>(25% above median)",
  ];

  const data = [
    lowMarketCompensation,
    medianMarketCompensation,
    highMarketCompensation,
  ];

  return {
    chart: {
      margin: [50, 0, 50, 50],
      width:
        window.innerWidth < DEVICE_SIZES_PX.MOBILE
          ? window.innerWidth * 0.9
          : null,
      events: {
        load: function () {
          const seriesData = this.series[0].data;
          let currentLabelIndex = 0; // Start with the first label
          let labelAssigned = false;

          for (let i = 0; i < seriesData.length; i++) {
            const point = seriesData[i];
            if (i % POINTS_IN_INTERVAL === 0) {
              const xValue = point.x;

              if (!labelAssigned && xValue >= data[currentLabelIndex]) {
                point.update({
                  color: "black",
                  dataLabels: {
                    enabled: true,
                    format: LABELS[currentLabelIndex],
                    overflow: "none",
                    crop: false,
                    y: -2,
                    style: {
                      fontSize: "13px",
                    },
                  },
                });
                labelAssigned = true;
              } else {
                point.update({
                  dataLabels: {
                    enabled: false,
                  },
                });
              }

              if (
                xValue >= data[currentLabelIndex] &&
                currentLabelIndex < data.length - 1
              ) {
                currentLabelIndex++;
                labelAssigned = false; // Reset the labelAssigned flag
              }
            }
          }

          const extremeValuesObj = this.xAxis[0].getExtremes();
          const maxValue =
            medianMarketCompensation > data[2]
              ? medianMarketCompensation
              : data[2];
          if (extremeValuesObj.dataMax < maxValue) {
            extremeValuesObj.max = maxValue * 1.1;
          }

          this.xAxis[0].setExtremes(extremeValuesObj.min, extremeValuesObj.max);
        },
      },
    },
    title: null,
    credits: {
      enabled: false,
    },
    xAxis: {
      min: 0,
      alignTicks: false,
      startOnTick: true, // Start the axis on a tick
      plotLines: [
        {
          color: "#4350A5",
          width: 2,
          value: medianMarketCompensation,
          label: {
            formatter: function () {
              return `<div style="z-index: 200;color: var(--plain-gray-500, #6B7280);font-size: 1rem;font-style: normal;font-weight: 400;max-width: 250px"><div style="color: var(--gray-text-05, #1A202C);font-size: 14px;font-weight: 500;line-height: 20px;">Market payer</div><br/ ><span style="color: #434FB7;font-size: 14px;font-weight: 500;line-height: 20px;">${formatNumberThousandSeparated(
                medianMarketCompensation,
                CURRENCY_SIGN_TO_KEY_MAP[currency]
              )} Median Salary</span></div>`;
            },
            useHTML: false,
            align: "left",
            rotation: 0,
            y: 20,
            x: 10,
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
          if (this.value < 0) {
            return "";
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
        data,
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
