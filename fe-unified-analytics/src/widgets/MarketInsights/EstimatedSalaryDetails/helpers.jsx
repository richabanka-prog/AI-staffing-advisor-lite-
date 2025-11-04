import {
  CURRENCY_SIGN_TO_KEY_MAP,
  DEVICE_SIZES_PX,
} from "../../../constants/AppConstants";
import { formatNumberThousandSeparated, getChartHeight } from "../../../utils/helpers";

export const getChartDataOptions = ({
  currency,
  lowMarketCompensation,
  medianMarketCompensation,
  highMarketCompensation,
  screenWidth,
  config
}) => {
  const data = [
    lowMarketCompensation,
    medianMarketCompensation,
    highMarketCompensation,
  ];

  return {
    chart: {
      margin: [50, 0, 50, 0],
      width: screenWidth < DEVICE_SIZES_PX.MOBILE ? 400 : null,
      height: getChartHeight(screenWidth, config, 200, 250, 250),
      events: {
        load: function () {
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
      alignTicks: false,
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
              )} Median salary</span></div>`;
            },
            useHTML: false,
            align: "left",
            rotation: 0,
            y: -10,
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

          const formattedValue = value.toFixed(2);

          return currency + formattedValue + suffix;
        },
      },
    },
    yAxis: {
      gridLineWidth: 0,
      min: 0,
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
    colorAxis: {
      tickAmount: 3,
      min: 0,
      visible: true,
    },
    series: [
      {
        type: "bellcurve",
        color: "#525DC2",
        pointsInInterval: 1,
        baseSeries: 1,
        zIndex: -1,
        marker: {
          enabled: false,
        },
        zoneAxis: "x",
        zones: [
          {
            value: lowMarketCompensation,
            color: "#B8BDEB",
          },
          {
            value: highMarketCompensation,
            color: "#6E78D9",
          },
          {
            color: "#414ED1",
          },
        ],
      },
      {
        data,
        visible: false,
        marker: {
          enabled: false,
        },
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
