import { renderToStaticMarkup } from "react-dom/server";

import ChartTooltip from "../../../../components/common/ChartTooltip";
import { WidgetLabelText } from "../../../../pages/PredictiveAnalytics/styles";
import { formatNumberThousandSeparatedWithoutCurrency } from "../../../../utils/helpers";
import Icon from "../../../../components/common/Icon";

const COLORS = [
  "#525DC2",
  "#7681E8",
  "#649EF5",
  "#82B2F9",
  "#59CEE0",
  "#7CE0F0",
  "#47BAFB",
  "#85CB8B",
  "#B3D4FC",
];

const isStageValid = (stage, config, index) => {
  if ([0, 1].includes(index)) {
    return (
      stage[config.titleKey] !== config.withdrawsKey &&
      !!stage?.[config.statKey]
    );
  }
  return stage[config.titleKey] !== config.withdrawsKey;
};

// Format drop value - handles both decimal (0.548) and string ("54.8%") formats
const formatDropValue = (value) => {
  if (value === null || value === undefined) return null;

  // If already a string with %, return as is
  if (typeof value === "string" && value.includes("%")) {
    return value;
  }

  // If it's a number, convert to percentage
  if (typeof value === "number") {
    // Handle negative values (shouldn't show as drop)
    if (value <= 0) return null;
    // Convert decimal to percentage string
    return `${(value * 100).toFixed(2)}%`;
  }

  return null;
};

export const constructChart = ({ data, config, showBackfill = false }) => {
  if (!data?.length || !config) return null;

  const categories = [
    ...new Set(
      data
        .filter((item, index) => isStageValid(item, config, index))
        .map((item) => item[config.titleKey]),
    ),
  ].filter(Boolean);

  // Determine which keys to use based on showBackfill
  const statKey = showBackfill
    ? config.backfillStatKey || config.statKey
    : config.statKey;
  const dropKey = showBackfill
    ? config.backfillDropKey || config.dropKey
    : config.dropKey;

  // Build series array
  const series = [];

  // Add backfill series (grey bars showing difference) if showBackfill is true
  if (showBackfill && config.backfillStatKey) {
    series.push({
      name: "Missed Events",
      data: categories.map((category) => {
        const item = data.find((item) => item[config.titleKey] === category);
        const backfillValue = item?.[config.backfillStatKey] || 0;
        const originalValue = item?.[config.statKey] || 0;
        // Backfill is the difference between total and original
        const backfillDiff = Math.max(0, backfillValue - originalValue);
        return {
          y: backfillDiff,
          color: "#CBD5E0", // Grey color for backfill
        };
      }),
      dataLabels: {
        enabled: false, // Values and drop-off shown in xAxis labels
      },
    });
  }

  // Add original values series
  series.push({
    name: showBackfill ? "Original" : config.title,
    data: categories.map((category, index) => ({
      y: data.find((item) => item[config.titleKey] === category)?.[
        config.statKey
      ],
      color: COLORS[index % COLORS.length],
    })),
    dataLabels: {
      enabled: false, // Values and drop-off shown in xAxis labels
    },
  });

  const chartOptions = {
    chart: {
      type: "bar",
      backgroundColor: "transparent",
      options3d: {
        enabled: true,
        viewDistance: 10,
      },
      height: 552,
    },
    title: {
      text: null,
    },
    xAxis: {
      categories,
      opposite: true,
      gridLineWidth: 0,
      labels: {
        useHTML: true,
        formatter: function () {
          // Get the value and drop-off based on showBackfill
          const entry = data?.find(
            (item) => item[config.titleKey] === this.value,
          );
          const displayValue = showBackfill
            ? entry?.[config.backfillStatKey]
            : entry?.[config.statKey];
          const dropValue = showBackfill
            ? entry?.[config.backfillDropKey]
            : entry?.[config.dropKey];
          const formattedDrop = formatDropValue(dropValue);

          return renderToStaticMarkup(
            <WidgetLabelText>
              {this.value}
              <br />
              <span
                style={{ display: "flex", alignItems: "center", gap: "8px" }}
              >
                <strong>
                  {formatNumberThousandSeparatedWithoutCurrency(
                    displayValue,
                    "compact",
                  )}
                </strong>
                {formattedDrop && (
                  <span
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "2px",
                      color: "#718096",
                      fontSize: "14px",
                    }}
                  >
                    <span
                      style={{
                        height: "16px",
                        width: "16px",
                        color: "#D32F2F",
                      }}
                    >
                      &#x2193;
                    </span>
                    {formattedDrop}
                  </span>
                )}
              </span>
            </WidgetLabelText>,
          );
        },
      },
    },
    yAxis: {
      title: {
        text: "",
      },
      labels: {
        enabled: false,
      },
      gridLineWidth: 0,
    },
    plotOptions: {
      bar: {
        borderRadius: 0,
        pointPadding: 0,
        groupPadding: 0,
        borderWidth: 0,
        depth: 100,
        stacking: showBackfill ? "normal" : undefined, // Stack bars when showing backfill
        states: {
          hover: {
            brightness: 0.1,
          },
          inactive: {
            opacity: 1,
          },
        },
      },
    },
    series,
    tooltip: {
      useHTML: true,
      backgroundColor: "rgba(31, 31, 31, 0.9)",
      style: {
        opacity: 1,
      },
      outside: true,
      shared: true,
      formatter: function () {
        if (showBackfill && this.points?.length > 1) {
          const [backfillPoint, originalPoint] = this.points;
          const multiSeriesList = [
            {
              label: "Original",
              value: originalPoint?.y?.toLocaleString() || "0",
            },
            {
              label: "Missed Events",
              value: backfillPoint?.y?.toLocaleString() || "0",
            },
          ];
          return renderToStaticMarkup(
            <ChartTooltip title={this.x} multiSeriesList={multiSeriesList} />,
          );
        }
        return renderToStaticMarkup(
          <ChartTooltip
            label={this.x}
            value={this.y?.toLocaleString() || "0"}
          />,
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

export const constructStats = ({ data, config }) => {
  if (!data?.length || !config) return null;

  const stats = data
    .filter((item) => isStageValid(item, config))
    .map((item) => ({
      name: item[config.titleKey],
      value: item[config.statKey],
      drop: item[config.dropKey],
    }));

  return stats;
};
