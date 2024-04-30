export const constructChart = (data) => {
  return {
    credits: {
      enabled: false,
    },
    title: {
      text: null,
    },
    chart: {
      height: 300,
      animation: false,
      events: {
        load: function () {
          var chart = this,
            offsetLeft = -20,
            offsetTop = 10,
            x = chart.plotLeft + chart.plotWidth / 2 + offsetLeft,
            y = chart.plotTop + chart.plotHeight / 2 + offsetTop,
            value = 0;

          chart.series[0].yData.forEach(function (point) {
            value += point;
          });

          chart.renderer
            .text("84%", x, y)
            .add()
            .css({
              fontSize: "1.5rem",
              fontWeight: "800",
              lineHeight: "30px",
              color: "var(--Plain-Gray-700, #374151)",
            })
            .toFront();
        },
      },
    },
    plotOptions: {
      pie: {
        dataLabels: {
          enabled: false,
          color: "#fff",
          format: "{point.y}",
          distance: -25,
        },
        animation: false,
        showInLegend: true,
      },
    },
    legend: {
      layout: "vertical",
      borderRadius: 10,
      symbolHeight: 10,
      symbolWidth: 14,
      symbolRadius: 2,
      symbolPadding: 10,
      itemMarginTop: 4,
      itemMarginBottom: 4,
      itemStyle: {
        color: "#000",
        fontSize: "0.9rem",
        fontWeight: 400,
        lineHeight: "24px",
      },
      labelFormatter: function () {
        console.log(this);
        return `${this.name} (${this.y}%)`;
      },
      align: "center",
      verticalAlign: "bottom",
      x: 0,
      y: 0,
    },

    tooltip: {
      valueSuffix: "%",
    },
    series: [
      {
        type: "pie",
        innerSize: "80%",
        colors: data.map((dataObj) => dataObj.color),
        data: data.map((dataObj) => [dataObj.name, dataObj.count]),
      },
    ],
  };
};
