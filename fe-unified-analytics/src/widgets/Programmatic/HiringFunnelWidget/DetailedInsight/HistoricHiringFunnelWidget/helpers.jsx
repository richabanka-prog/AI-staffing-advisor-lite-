import React from "react";
import { renderToStaticMarkup } from "react-dom/server";

import ChartTooltip from "../../../../../components/common/ChartTooltip";

import { formatNumberThousandSeparatedWithoutCurrency, getChartHeight } from "../../../../../utils/helpers";

export const VIEW_MORE_DISABLED_TEXT =
  "Kindly choose a specific client to access detailed analytics. The Hiring Funnel details cannot be merged across multiple Mojo clients or instances.";

const PARTIAL_DATA_COLORS = ["#525DC2", "#649EF5", "#59CEE0", "#85CB8B"];
const COMPLETE_DATA_COLORS = [
  "#525DC2",
  "#7681E8",
  "#649EF5",
  "#82B2F9",
  "#59CEE0",
  "#7CE0F0",
  "#85CB8B",
  "#C5E08C",
];

export const getTitleStyles = (count) => {
  if (count <= 4) return {}
  return {
    overflow: "hidden",
    wordBreak: "break-all",
    width: "110px",
    textOverflow: "ellipsis",
    whiteSpace: "nowrap",
  };
}

export const parseFunnelData = (data, config, sortOrder) => {
  if (sortOrder) {
    const customSortOrder = sortOrder.split(",");


    data.sort((a, b) => {
      const titleA = a[config.titleKey];
      const titleB = b[config.titleKey];
      const indexA = customSortOrder.indexOf(titleA);
      const indexB = customSortOrder.indexOf(titleB);
      return indexA - indexB;
    });
  }
  return {
    stats: data.map((item) => ({
      title: item[config.titleKey],
      value: item[config.statKey],
      drop: typeof (item?.[config.dropKey]) === "string" ? (item?.[config.dropKey]?.includes("%") ? `${item[config.dropKey]} drop` : item[config.dropKey]) : item?.[config.dropKey],
    })),
    parsedData: data.map((item) => ({
      name: item[config.titleKey],
      value: item[config.statKey],
    })),
  };
};

const getSeriesData = (data, config) => {
  if (!data) {
    return null;
  }

  const entries = [
    ...data.map((item) => ({
      y:
        item.value === 0
          ? config?.showLogScale
            ? 0.02
            : item.value
          : item.value,
      name: item.name,
    })),
    {
      y:
        data[data.length - 1].value === 0
          ? config?.showLogScale
            ? 0.02
            : data[data.length - 1].value
          : data[data.length - 1].value,
      name: data[data.length - 1].name,
    },
  ]

  const seriesData = [
    {
      type: "areaspline",
      data: entries,
      zoneAxis: "x",
      zones: data.map((_, index) => ({
        value: index + 1,
        color:
          data.length <= 4
            ? PARTIAL_DATA_COLORS[index]
            : COMPLETE_DATA_COLORS[index],
      })),
      states: {
        inactive: {
          opacity: 1,
        },
      },
    },
  ];

  const seriesMinValue = Math.min(...data.map((dataObj) => dataObj.value));

  const seriesMaxValue = Math.max(...data.map((dataObj) => dataObj.value));

  if (seriesMinValue <= 0) {
    seriesData.push({
      type: "areaspline",
      data: [
        ...data.map((item) => ({
          y: -seriesMaxValue / 20,
          name: item.name,
        })),
        {
          y: -seriesMaxValue / 20,
          name: data[data.length - 1].name,
        },
      ],
      enableMouseTracking: false, // Disable hover for this series
      zoneAxis: "x",
      zones: data.map((_, index) => ({
        value: index + 1,
        color:
          data.length <= 4
            ? PARTIAL_DATA_COLORS[index]
            : COMPLETE_DATA_COLORS[index],
      })),
      states: {
        inactive: {
          opacity: 1,
        },
      },
    });
  }

  return seriesData;
};

export const constructFunnelChart = (data, config, uiConfig) => {
  const seriesMaxValue = Math.max(...data.map((dataObj) => dataObj.value));

  return {
    chart: {
      height: getChartHeight(uiConfig?.width, config, 180, 200, 220),
      margin: 0,
    },
    title: {
      text: "",
    },
    xAxis: {
      visible: false,
      legend: {
        enabled: false,
      },
    },
    yAxis: {
      visible: false,
      min: !!config?.showLogScale ? 0.01 : 0 - seriesMaxValue / 20,
      legend: {
        enabled: false,
      },
      type: !!config?.showLogScale ? "logarithmic" : "linear",
    },
    legend: {
      enabled: false,
    },
    tooltip: {
      useHTML: true,
      followPointer: true,
      backgroundColor: "rgba(31, 31, 31, 0.9)",
      formatter: function () {
        return renderToStaticMarkup(
          <ChartTooltip
            title={this.key}
            label={formatNumberThousandSeparatedWithoutCurrency(config?.showLogScale ? this.y === 0.02 ? 0 : this.y : this.y)}
          />
        );
      },
    },
    credits: {
      enabled: false,
    },
    plotOptions: {
      areaspline: {
        marker: {
          enabled: false,
        },
      },
    },
    series: getSeriesData(data, config),
  };
};

export const isNullData = (data, config) => {
  if (!data || data.length === 0 || !config) {
    return true;
  }

  const funnelValues = data.map(
    (item) =>
      item[config?.["dataConfig"]?.statKey]
  );

  const allValuesNull = funnelValues.every(
    (value) => value === 0 || value === null || value === undefined
  );
  return allValuesNull;
};

// Helper function to format time from seconds to readable format
export const formatTimeFromSeconds = (seconds) => {
  if (!seconds || seconds === 0) return "0";
  
  const days = Math.floor(seconds / 86400);
  const hours = Math.floor((seconds % 86400) / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  
  if (days > 0) {
    return `${days} day${days > 1 ? 's' : ''}`;
  } else if (hours > 0) {
    return `${hours}h`;
  } else if (minutes > 0) {
    return `${minutes} min${minutes > 1 ? 's' : ''}`;
  } else {
    return `${seconds}s`;
  }
};

// Helper function to construct time taken chart as Gantt chart
export const constructTimeChart = (data, config, uiConfig) => {
  if (!data || !config?.timeToFillKey) return null;

  const filteredData = data.filter(item => item[config.timeToFillKey] && item[config.timeToFillKey] > 0);
  
  if (filteredData.length === 0) return null;

  // Calculate cumulative time data for Gantt chart
  let cumulativeTime = 0;
  const ganttData = filteredData.map((item, index) => {
    const startTime = cumulativeTime;
    const duration = item[config.timeToFillKey];
    const endTime = cumulativeTime + duration;
    cumulativeTime = endTime;

    return {
      name: item[config.dataConfig.titleKey],
      low: startTime,
      high: endTime,
      duration: duration,
      color: data.length <= 4 
        ? PARTIAL_DATA_COLORS[index] || PARTIAL_DATA_COLORS[PARTIAL_DATA_COLORS.length - 1]
        : COMPLETE_DATA_COLORS[index] || COMPLETE_DATA_COLORS[COMPLETE_DATA_COLORS.length - 1]
    };
  });

  const maxTime = Math.max(...ganttData.map(item => item.high));

  return {
    chart: {
      type: 'columnrange',
      inverted: true,
      height: Math.max(ganttData.length * 50 + 100, 250),
      // margin: [20, 80, 60, 200],
    },
    title: {
      text: '',
    },
    xAxis: {
      categories: ganttData.map(item => item.name),
      labels: {
        style: {
          fontSize: '12px',
          color: '#7f7f7f'
        }
      },
      lineWidth: 0,
      tickWidth: 0
    },
    yAxis: {
      min: 0,
      max: maxTime,
      title: {
        text: 'Timeline',
        style: {
          fontSize: '12px',
          color: '#7f7f7f'
        }
      },
      labels: {
        formatter: function() {
          return formatTimeFromSeconds(this.value);
        },
        style: {
          fontSize: '11px',
          color: '#7f7f7f'
        }
      },
      gridLineWidth: 1,
      gridLineColor: '#f1f5f9',
      tickInterval: maxTime / 5
    },
    tooltip: {
      useHTML: true,
      followPointer: true,
      backgroundColor: "rgba(31, 31, 31, 0.9)",
      formatter: function () {
        const startTime = formatTimeFromSeconds(this.point.low);
        const endTime = formatTimeFromSeconds(this.point.high);
        const duration = formatTimeFromSeconds(this.point.high - this.point.low);
        
        return renderToStaticMarkup(
          <div style={{ color: 'white', fontSize: '12px', padding: '8px' }}>
            <div style={{ fontWeight: 'bold', marginBottom: '4px' }}>{this.point.name}</div>
            <div>Duration: {duration}</div>
            <div>Start: {startTime}</div>
            <div>End: {endTime}</div>
          </div>
        );
      },
    },
    legend: {
      enabled: false
    },
    credits: {
      enabled: false
    },
    plotOptions: {
      columnrange: {
        dataLabels: {
          enabled: false,
        },
      }
    },
    series: [{
      name: 'Time taken',
      data: ganttData.map((item, index) => ({
        x: index,
        low: item.low,
        high: item.high,
        name: item.name,
        color: item.color
      })),
      showInLegend: false
    }]
  };
};

// Helper function to parse time data for Gantt chart
export const parseTimeData = (data, config) => {
  if (!data || !config?.timeToFillKey) return null;
  
  const filteredData = data.filter(item => item[config.timeToFillKey] && item[config.timeToFillKey] > 0);
  
  let cumulativeTime = 0;
  return filteredData.map(item => {
    const startTime = cumulativeTime;
    const duration = item[config.timeToFillKey];
    const endTime = cumulativeTime + duration;
    cumulativeTime = endTime;

    return {
      title: item[config.dataConfig.titleKey],
      startTime,
      endTime,
      duration,
      formattedDuration: formatTimeFromSeconds(duration),
      formattedStartTime: formatTimeFromSeconds(startTime),
      formattedEndTime: formatTimeFromSeconds(endTime)
    };
  });
};
