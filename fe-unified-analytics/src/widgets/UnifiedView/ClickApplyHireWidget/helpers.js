export const constructChart = (data, config) => {
  return {
    chart: {
      type: 'column',
      height: 200
    },
    credits: {
      enabled: false
    },
    title: {
      text: '',
    },
    subtitle: {
      enabled: false
    },
    xAxis: {
      categories: ['USA', 'China', 'Brazil', 'EU', 'India', 'Russia'],
      crosshair: true,
      accessibility: {
        description: 'Countries'
      }
    },
    yAxis: {
      min: 0,
      labels: {
        enabled: false
      }
    },
    legend: {
      enabled: false
    },
    tooltip: {
      valueSuffix: ' (1000 MT)'
    },
    plotOptions: {
      column: {
        pointPadding: 0.2,
        borderWidth: 0
      }
    },
    series: [
      {
        name: 'Corn',
        data: [406292, 260000, 107000, 68300, 27500, 14500]
      },
      {
        name: 'Wheat',
        data: [51086, 136000, 5500, 141000, 107180, 77000]
      }
    ]
  }
}