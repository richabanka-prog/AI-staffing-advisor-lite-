import { CURRENCY_SIGN_TO_KEY_MAP } from "../../constants/AppConstants";
import { formatNumberThousandSeparated } from "../../utils/helpers";

const getPlotLines = ({
  row,
  value: currentCompensation,
  currency,
  job,
  twentyFivePercentLessThanMedian,
  twentyFivePercentMoreThanMedian,
}) => {
  const medianCompensation =
    row["inbound_norm_jobs.avg_median_market_rate"]["value"];

  if (currentCompensation <= (medianCompensation * 3) / 4) {
    return [
      {
        color: "#B8B8B8",
        width: 2,
        value: 1,
        dashStyle: "solid",
        label: {
          text: twentyFivePercentLessThanMedian,
          align: "center",
          rotation: 0,
          y: -10,
          verticalAlign: "bottom",
          style: {
            color: "white",
          },
        },
        zIndex: 100,
      },
      {
        color: "#B8B8B8",
        width: 2,
        value: 1,
        dashStyle: "solid",
        label: {
          formatter: function () {
            return `<div style="z-index: 200;color: var(--plain-gray-500, #6B7280);font-size: 1rem;font-style: normal;font-weight: 400;max-width: 250px;">Your 
            <span style="color: #2D39A0;font-size: 1rem;font-style: normal;font-weight: 600;">${job}</span><br>job lies here</div>`;
          },
          useHTML: false,
          x: 20,
          align: "left",
          rotation: 0,
          y: 20,
          verticalAlign: "top",
          style: {
            color: "white",
          },
        },
        zIndex: 100,
      },
      {
        color: "#B8B8B8",
        width: 2,
        value: 2,
        dashStyle: "dash",
        label: {
          text: formatNumberThousandSeparated(
            medianCompensation,
            CURRENCY_SIGN_TO_KEY_MAP[currency]
          ),
          align: "center",
          rotation: 0,
          y: -10,
          verticalAlign: "bottom",
          style: {
            color: "white",
          },
        },
        zIndex: 100,
      },
      {
        color: "#525DC2",
        width: 2,
        value: 3,
        dashStyle: "solid",
        label: {
          text: twentyFivePercentMoreThanMedian,
          align: "center",
          rotation: 0,
          y: -10,
          verticalAlign: "bottom",
          style: {
            color: "white",
          },
        },
        zIndex: 100,
      },
    ];
  }
  if (currentCompensation <= medianCompensation) {
    return [
      {
        color: "#B8B8B8",
        width: 2,
        value: 1,
        dashStyle: "dash",
        label: {
          text: twentyFivePercentLessThanMedian,
          align: "center",
          rotation: 0,
          y: -10,
          verticalAlign: "bottom",
          style: {
            color: "white",
          },
        },
        zIndex: 100,
      },
      {
        color: "#B8B8B8",
        width: 2,
        value: 2,
        dashStyle: "solid",
        label: {
          formatter: function () {
            return `<div style="z-index: 200;color: var(--plain-gray-500, #6B7280);font-size: 1rem;font-style: normal;font-weight: 400;max-width: 250px">Your 
            <span style="color: #2D39A0;font-size: 1rem;font-style: normal;font-weight: 600;">${job}</span> <br>job lies here</div>`;
          },
          useHTML: false,
          x: 20,
          align: "left",
          rotation: 0,
          y: 20,
          verticalAlign: "top",
          style: {
            color: "white",
          },
        },
        zIndex: 100,
      },
      {
        color: "#B8B8B8",
        width: 2,
        value: 2,
        dashStyle: "solid",
        label: {
          text: formatNumberThousandSeparated(
            medianCompensation,
            CURRENCY_SIGN_TO_KEY_MAP[currency]
          ),
          align: "center",
          rotation: 0,
          y: -10,
          verticalAlign: "bottom",
          style: {
            color: "white",
          },
        },
        zIndex: 100,
      },
      {
        color: "#525DC2",
        width: 2,
        value: 3,
        dashStyle: "dash",
        label: {
          text: twentyFivePercentMoreThanMedian,
          align: "center",
          rotation: 0,
          y: -10,
          verticalAlign: "bottom",
          style: {
            color: "white",
          },
        },
        zIndex: 100,
      },
    ];
  }
  return [
    {
      color: "#B8B8B8",
      width: 2,
      value: 1,
      dashStyle: "dash",
      label: {
        text: twentyFivePercentLessThanMedian,
        align: "center",
        rotation: 0,
        y: -10,
        verticalAlign: "bottom",
        style: {
          color: "white",
        },
      },
      zIndex: 100,
    },
    {
      color: "#B8B8B8",
      width: 2,
      value: 2,
      dashStyle: "dash",
      label: {
        text: formatNumberThousandSeparated(
          medianCompensation,
          CURRENCY_SIGN_TO_KEY_MAP[currency]
        ),
        align: "center",
        rotation: 0,
        y: -10,
        verticalAlign: "bottom",
        style: {
          color: "white",
        },
      },
      zIndex: 100,
    },
    {
      color: "#525DC2",
      width: 2,
      value: 3,
      dashStyle: "solid",
      label: {
        text: twentyFivePercentMoreThanMedian,
        align: "center",
        rotation: 0,
        y: -10,
        verticalAlign: "bottom",
        style: {
          color: "white",
        },
      },
      zIndex: 100,
    },
    {
      color: "#B8B8B8",
      width: 2,
      value: 3,
      dashStyle: "solid",
      label: {
        formatter: function () {
          return `<div style="z-index: 200;color: var(--plain-gray-500, #6B7280);font-size: 1rem;font-style: normal;font-weight: 400;max-width: 250px">Your 
            <span style="color: #2D39A0;font-size: 1rem;font-style: normal;font-weight: 600;">${job}</span> <br>job lies here</div>`;
        },
        useHTML: false,
        x: 20,
        align: "left",
        rotation: 0,
        y: 20,
        verticalAlign: "top",
        style: {
          color: "white",
        },
      },
      zIndex: 100,
    },
  ];
};

const getCategories = (row, currentCompensation) => {
  const medianCompensation =
    row["inbound_norm_jobs.avg_median_market_rate"]["value"];

  if (currentCompensation <= (medianCompensation * 3) / 4) {
    return [
      "",
      '<span style="color: #283593">Less than 25%</span>',
      "Median",
      "25% more than Median",
      "",
    ];
  }

  if (currentCompensation <= medianCompensation) {
    return [
      "",
      "Less than 25%",
      '<span style="color: #283593">Median</span>',
      "25% more than Median",
      "",
    ];
  }
  return [
    "",
    "Less than 25%",
    "Median",
    '<span style="color: #283593">25% more than Median</span>',
    "",
  ];
};

export const getChartDataOptions = ({
  row,
  value,
  currency,
  job,
  twentyFivePercentLessThanMedian,
  twentyFivePercentMoreThanMedian,
}) => {
  const plotLines = getPlotLines({
    row,
    value,
    currency,
    job,
    twentyFivePercentLessThanMedian,
    twentyFivePercentMoreThanMedian,
  });

  return {
    chart: {
      type: "column",
      alignTicks: false, // Prevents the chart from centering
      marginTop: 20,
      marginLeft: 0,
      height: 300,
    },
    title: null,
    credits: {
      enabled: false,
    },
    xAxis: {
      categories: getCategories(row, value),
      plotLines: plotLines,
      startOnTick: false,
      endOnTick: false,
      lineWidth: 0,
    },
    yAxis: {
      visible: false,
    },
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
    series: [
      {
        type: "bellcurve",
        showInLegend: false,
        color: "#525DC2",
        smooth: false,
        data: [
          {
            y: 0,
          },
          {
            y: 25,
          },
          {
            y: 50,
          },
          {
            y: 25,
          },
          {
            y: 0,
          },
        ],
      },
    ],
  };
};
