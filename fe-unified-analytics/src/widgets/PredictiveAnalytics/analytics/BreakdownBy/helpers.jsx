import { renderToStaticMarkup } from "react-dom/server";

import ChartTooltip from "../../../../components/common/ChartTooltip";
import { WidgetLabelText } from "../../../../pages/PredictiveAnalytics/styles";
import { formatDateForWidget, parseDateToCurrentTimezone } from "../../../../utils/dateHelpers";

export const constructTrendChart = ({ data, config, dimension, metric, entity }) => {
  if (!data?.length || !config || !dimension || !metric || !entity) return null;

  const filteredData = data
    .filter((item) => item[dimension?.column] === entity)
    .filter((item) => item[config?.prevCurrentKey] === "Current")
    .sort((a, b) => new Date(a[config?.dateKey]) - new Date(b[config?.dateKey]));
  const labels = [...new Set(filteredData.map((item) => item[config?.labelKey]))].filter(Boolean);

  const series = labels?.map((label) => ({
    name: label,
    data: filteredData
      .filter((item) => item[config?.labelKey] === label)
      .map((item) => ({
        x: Date.parse(item[config.dateKey]),
        y: item?.[config.jobsKey] || 0,
      })),
    marker: {
      enabled: false,
    },
  }));

  const chartOptions = {
    chart: {
      type: "line",
      height: 300,
      backgroundColor: "transparent",
    },
    title: {
      text: null,
    },
    xAxis: {
      title: {
        text: "",
      },
      // categories,
      type: "datetime",
      lineColor: "rgba(0, 0, 0, 0.12)",
      lineWidth: 1,
      tickLength: 0,
      labels: {
        useHTML: true,
        formatter: function () {
          const d = parseDateToCurrentTimezone(this.value, "T");
          const day = d.getUTCDate();
          const month = d.toLocaleDateString("en-US", {
            month: "short",
            timeZone: "UTC",
          });
          return renderToStaticMarkup(
            <WidgetLabelText
              style={{
                maxWidth: "150px",
                overflow: "hidden",
                textOverflow: "ellipsis",
                whiteSpace: "nowrap",
                textAlign: "right",
              }}
            >
              {`${day} ${month}`}
            </WidgetLabelText>
          );
        },
      },
    },
    yAxis: {
      title: {
        text: "No of orders",
      },
      gridLineWidth: 0.5,
      gridLineColor: "#E0E0E0",
      gridLineDashStyle: "ShortDash",
    },
    plotOptions: {
      column: {
        borderRadius: 5,
        color: "#6E78D9",
      },
    },
    series,
    tooltip: {
      useHTML: true,
      backgroundColor: "rgba(31, 31, 31, 0.9)",
      formatter: function () {
        const formattedDate = formatDateForWidget(this.x);
        return renderToStaticMarkup(
          <ChartTooltip
            title={`${metric.display} ${this.series.name}`}
            label={formattedDate}
            value={`${this.y.toString()} orders`}
          />
        );
      },
    },
    credits: {
      enabled: false,
    },
    legend: {
      symbolHeight: 8,
      symbolWidth: 25,
      symbolRadius: 2,
      itemStyle: {
        color: "#718096",
        fontSize: "14px",
        fontWeight: "normal",
        textOverflow: "ellipsis",
        fontFamily: "San Francisco",
      },
    },
  };
  return chartOptions;
};

export const constructChart = ({ data, config, dimension, metric, entity }) => {
  if (!data?.length || !config || !dimension || !metric || !entity) return null;

  if (!!config?.parseFromPrevCurrent && !config?.timelineView) {
    return constructTrendChart({ data, config, dimension, metric, entity });
  }

  const filteredData = data.filter((item) => item[dimension?.column] === entity);
  const categories = [...new Set(filteredData.map((item) => item[config?.labelKey]))].filter(
    Boolean
  );

  const series = [
    {
      name: metric.display,
      data: categories.map(
        (category) =>
          filteredData.find((item) => item[config.labelKey] === category)?.[config.jobsKey] || 0
      ),
    },
  ];

  const chartOptions = {
    chart: {
      type: "column",
      height: 300,
      backgroundColor: "transparent",
    },
    title: {
      text: null,
    },
    xAxis: {
      title: {
        text: metric?.label || metric?.display,
      },
      categories,
      lineColor: "rgba(0, 0, 0, 0.12)",
      lineWidth: 1,
      tickLength: 0,
      labels: {
        useHTML: true,
        formatter: function () {
          return renderToStaticMarkup(
            <WidgetLabelText>{this.value.toLocaleLowerCase()}</WidgetLabelText>
          );
        },
      },
    },
    yAxis: {
      title: {
        text: "No of orders",
      },
      gridLineWidth: 0.5,
      gridLineColor: "#E0E0E0",
      gridLineDashStyle: "ShortDash",
    },
    plotOptions: {
      column: {
        borderRadius: 5,
        color: "#6E78D9",
      },
    },
    series,
    tooltip: {
      useHTML: true,
      backgroundColor: "rgba(31, 31, 31, 0.9)",
      formatter: function () {
        return renderToStaticMarkup(
          <ChartTooltip
            title={this.series.name}
            label={this.x}
            value={`${this.y.toString()} orders`}
          />
        );
      },
    },
    credits: {
      enabled: false,
    },
    legend: {
      enabled: false,
    },
  };
  return chartOptions;
};
