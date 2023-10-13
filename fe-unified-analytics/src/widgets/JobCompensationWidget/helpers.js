const COLORS = [
  "#525DC2",
  "#747474",
  "#E8E8E8",
  "#64B4F6",
  "#7FC485",
  "#F8B788",
];

const JOBS = "Jobs";
const SALARY = "Salary";
const NO_SALARY_DATA = "No salary data";
const PAYING_MORE_THAN_MARKET = "Paying more than market";
const NORMAL_RANGE = "Normal range";
const PAYING_LESS_THAN_MARKET = "Paying less than market";

const COMPENSATION_DATA_KEYS = {
  [JOBS]: "inbound_norm_jobs.count",
  [SALARY]: "inbound_norm_jobs.jobs_with_salary_data",
  [NO_SALARY_DATA]: "inbound_norm_jobs.jobs_without_salary_data",
  [PAYING_MORE_THAN_MARKET]: "inbound_norm_jobs.paying_more_than_market",
  [NORMAL_RANGE]: "inbound_norm_jobs.paying_in_range_of_market",
  [PAYING_LESS_THAN_MARKET]: "inbound_norm_jobs.paying_less_than_market",
};

export const constructChartOptions = (data) => {
  const getCompensationData = (key) => {
    const compensationData = data[COMPENSATION_DATA_KEYS[key]].value;
    return compensationData;
  };

  return {
    chart: {
      type: "sankey",
      width: 800,
      height: 300,
    },
    credits: {
      enabled: false,
    },
    title: {
      text: null,
    },
    accessibility: {
      point: {
        valueDescriptionFormat:
          "{index}. {point.from} to {point.to}, {point.weight}.",
      },
    },
    tooltip: {
      headerFormat: null,
      pointFormat:
        "{point.fromNode.name} \u2192 {point.toNode.name}: {point.weight}",
      nodeFormat: "{point.name}: {point.sum}",
    },
    xAxis: {
      labels: {
        enabled: false, // Hide x-axis labels
      },
    },
    yAxis: {
      labels: {
        enabled: false, // Hide y-axis labels
      },
    },
    plotOptions: {
      series: {
        nodePadding: 10, // Adjust the node padding as needed
        nodeHeight: 50,
        dataLabels: {
          style: {
            fontWeight: "bold", // Change the font weight
            color: "black", // Change the font color
          },
        },
      },
      sankey: {
        curveFactor: 0,
      }
    },
    series: [
      {
        keys: ["from", "to", "weight"],
        minLinkWidth: 80,
        nodeWidth: 10,
        nodes: [
          {
            id: JOBS,
            color: COLORS[0],
            dataLabels: {
              enabled: true,
              format: "{point.name}<br>{point.sum}",
              x: 50,
            },
          },
          {
            id: SALARY,
            color: COLORS[1],
            dataLabels: {
              enabled: true,
              format: "{point.name}<br>{point.sum}",
              x: 50,
            },
          },
          {
            id: NO_SALARY_DATA,
            color: COLORS[2],
            dataLabels: {
              enabled: true,
              format: "{point.name}<br>{point.sum}",
              x: 70,
            },
          },
          {
            id: PAYING_MORE_THAN_MARKET,
            color: COLORS[3],
            dataLabels: {
              enabled: true,
              format: "{point.name}<br>{point.sum}",
              x: 50,
            },
          },
          {
            id: NORMAL_RANGE,
            color: COLORS[4],
            dataLabels: {
              enabled: true,
              format: "{point.name}<br>{point.sum}",
              x: 50,
            },
          },
          {
            id: PAYING_LESS_THAN_MARKET,
            color: COLORS[5],
            dataLabels: {
              enabled: true,
              format: "{point.name}<br>{point.sum}",
              x: 50,
            },
          },
        ],

        data: [
          {
            from: JOBS,
            to: SALARY,
            weight: getCompensationData(SALARY),
            color: {
              linearGradient: { x1: 0, x2: 1, y1: 0, y2: 0 },
              stops: [
                [0, "rgba(95, 111, 255, 0.15)"], // Starting color
                [1, "rgba(95, 182, 255, 0.15)"], // Ending color
              ],
            },
          },
          {
            from: JOBS,
            to: NO_SALARY_DATA,
            weight: getCompensationData(NO_SALARY_DATA),
            color: {
              linearGradient: { x1: 0, x2: 1, y1: 0, y2: 0 },
              stops: [
                [0, "rgba(95, 111, 255, 0.15)"], // Starting color
                [1, "rgba(232, 232, 232, 0.15)"], // Ending color
              ],
            },
          },
          {
            from: SALARY,
            to: PAYING_MORE_THAN_MARKET,
            weight: getCompensationData(PAYING_MORE_THAN_MARKET),
            color: {
              linearGradient: { x1: 0, x2: 1, y1: 0, y2: 0 },
              stops: [
                [0, "rgba(116, 116, 116, 0.15)"], // Starting color
                [1, "rgba(248, 183, 136, 0.15)"], // Ending color
              ],
            },
          },
          {
            from: SALARY,
            to: NORMAL_RANGE,
            weight: getCompensationData(NORMAL_RANGE),
            color: {
              linearGradient: { x1: 0, x2: 1, y1: 0, y2: 0 },
              stops: [
                [0, "rgba(116, 116, 116, 0.15)"], // Starting color
                [1, "rgba(127, 196, 133, 0.15)"], // Ending color
              ],
            },
          },
          {
            from: SALARY,
            to: PAYING_LESS_THAN_MARKET,
            weight: getCompensationData(PAYING_LESS_THAN_MARKET),
            color: {
              linearGradient: { x1: 0, x2: 1, y1: 0, y2: 0 },
              stops: [
                [0, "rgba(116, 116, 116, 0.15)"], // Starting color
                [1, "rgba(248, 183, 136, 0.15)"], // Ending color
              ],
            },
          },

          // [JOBS, SALARY, getCompensationData(SALARY)],
          // [JOBS, NO_SALARY_DATA, getCompensationData(NO_SALARY_DATA)],
          // [
          //   SALARY,
          //   PAYING_MORE_THAN_MARKET,
          //   getCompensationData(PAYING_MORE_THAN_MARKET),
          // ],
          // [SALARY, NORMAL_RANGE, getCompensationData(NORMAL_RANGE)],
          // [
          //   SALARY,
          //   PAYING_LESS_THAN_MARKET,
          //   getCompensationData(PAYING_LESS_THAN_MARKET),
          // ],
        ],
      },
    ],
  };
};
