const getRangeData = (key, jobCompensationCompareData) =>
  key ? jobCompensationCompareData.map((obj) => obj[key]?.value) : [];

const getSeries = (config, jobCompensationCompareData) => {
  const series = config?.dataColumns.map(({ name, key, color }) => ({
    name,
    color,
    data: getRangeData(key, jobCompensationCompareData),
  }));
  return series;
};

export const constructChartOptions = (jobCompensationCompareData, config) => {
  return {
    chart: {
      type: "column",
      panning: true,
      panKey: "shift",
      zoomType: "x",
    },
    title: null,
    credits: {
      enabled: false,
    },
    subtitle: false,
    xAxis: {
      categories: getRangeData(
        config?.dimensionKey,
        jobCompensationCompareData
      ),
      offset: 10,
    },
    yAxis: {
      min: 0,
      title: {
        text: "% of Jobs",
      },
    },
    tooltip: {
      pointFormat:
        '<span style="color:{series.color}">{series.name}</span>: <b>{point.y}</b> ({point.percentage:.0f}%)<br/>',
    },
    plotOptions: {
      column: {
        stacking: "percent",
        dataLabels: {
          enabled: true,
          format: "{point.percentage:.0f}%",
        },
        pointWidth: 20,
        pointPadding: 100,
      },
    },
    legend: {
      enabled: false,
    },
    series: getSeries(config, jobCompensationCompareData),
  };
};
