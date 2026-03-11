import { renderToStaticMarkup } from "react-dom/server";

import ChartTooltip from "../../../../components/common/ChartTooltip";
import { WidgetLabelText } from "../../../../pages/PredictiveAnalytics/styles";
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

import {
  formatNumberThousandSeparatedWithoutCurrency,
  getCurrencyKey,
} from "../../../../utils/helpers";
import {
  formatPredictiveMetrics,
  formatPredictiveMetricsRaw,
} from "../../../../utils/predictiveAnalyticsFormatters";
import {
  DropContainer,
  DropdownLegend,
  DropdownLegendLabel,
  StatContainer,
  Value,
  Stat,
} from "./styles";

export const TABS = [
  { title: "All Sources", key: "" },
  { title: "Sponsored", key: "Sponsored" },
  { title: "Non sponsored", key: "Non sponsored" },
];

export const UP_TO_DATE_FUNNEL_INFO_TEXT =
  "The funnel shows the cumulative performance at each stage for the full lifecycle of your orders.";
export const DATE_RANGE_FUNNEL_INFO_TEXT =
  "The funnel shows the performance at each stage for the date range selected above.";

const LINE_CHART_COLOR = "#82B2F9";

const isStageValid = (stage, config, index) => {
  if ([0, 1].includes(index)) {
    return (
      stage[config.titleKey] !== config.withdrawsKey &&
      !!stage?.[config.statKey]
    );
  }
  return stage[config.titleKey] !== config.withdrawsKey;
};

export const getLegendOption = (selectedOptions, isHovering) => {
  if (
    !selectedOptions ||
    !Array.isArray(selectedOptions) ||
    selectedOptions.length < 2
  ) {
    return "Please select 2 options";
  }

  const [option1, option2] = selectedOptions;
  const legend1 = option1.display;
  const legend2 = option2.display;

  return (
    <DropdownLegend>
      <div>
        <span className="l1" />
        {legend1}
      </div>
      <span>vs</span>
      <div>
        <span className="l2" />
        {legend2}
      </div>
    </DropdownLegend>
  );
};

export const getLegend = (selected) => {
  const [displayKey1, displayKey2] = selected.map((option) => option.display);

  return (
    <DropdownLegend space="wide">
      <div>
        <span className="l1" />
        <DropdownLegendLabel>{displayKey1}</DropdownLegendLabel>
      </div>
      <div>
        <span className="l2" />
        <DropdownLegendLabel>{displayKey2}</DropdownLegendLabel>
      </div>
    </DropdownLegend>
  );
};

export const constructSourceLegends = ({ selectedFilters }) => {
  if (!selectedFilters) return [];
  return [
    { label: selectedFilters[0]?.display, color: "#525DC2" },
    { label: selectedFilters[1]?.display, color: "#82B2F9" },
  ];
};

export const constructFunnelStats = ({ data, config }) => {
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

export const parseMetrics = ({ data, config, filters, type }) => {
  const currencyKey = getCurrencyKey(data);
  if (!data?.length || !config || !filters) return [];

  return [
    {
      name: filters[0].key === "Total Spend" ? "Total Spend" : filters[0].label,
      value: formatPredictiveMetrics({
        value:
          filters[0].key === "Total Spend"
            ? data.reduce(
                (acc, item) => acc + parseFloat(item[filters[0].key] || 0),
                0,
              )
            : data.reduce(
                (acc, item) => acc + parseFloat(item[filters[0].key] || 0),
                0,
              ) / data.length,
        column: filters[0].display,
        currencyKey,
        type,
      }),
    },
    {
      name: filters[1].key === "Total Spend" ? "Total Spend" : filters[1].label,
      value: formatPredictiveMetrics({
        value:
          filters[1].key === "Total Spend"
            ? data.reduce(
                (acc, item) => acc + parseFloat(item[filters[1].key] || 0),
                0,
              )
            : data.reduce(
                (acc, item) => acc + parseFloat(item[filters[1].key] || 0),
                0,
              ) / data.length,
        column: filters[1].display,
        currencyKey,
        type,
      }),
    },
  ];
};

export const constructFunnelChart = ({ data, config, showBackfill }) => {
  if (!data?.length || !config) return null;

  const categories = [
    ...new Set(
      data
        .filter((item, index) => isStageValid(item, config, index))
        .map((item) => item[config.titleKey]),
    ),
  ].filter(Boolean);

  if (!categories?.length) return null;

  const series = [
    ...(showBackfill
      ? [
          {
            name: "Missed Events",
            data: categories.map((category) => {
              const item = data.find(
                (item) => item[config.titleKey] === category,
              );
              return {
                y: item?.[config.backfillStatKey] - item?.[config.statKey],
                color: "#CBD5E0",
              };
            }),
            dataLabels: {
              enabled: true,
              useHTML: true,
              inside: false,
              x: 10,
              formatter: function () {
                const entry = data?.find(
                  (item) => item[config.titleKey] === this.x,
                );
                const key = showBackfill
                  ? config.backfillStatKey
                  : config.statKey;
                return renderToStaticMarkup(
                  <StatContainer>
                    <Value>
                      {formatNumberThousandSeparatedWithoutCurrency(
                        entry?.[key],
                        "compact",
                      )}
                    </Value>
                    <DropContainer>
                      {!!entry?.[config.backfillDropKey] && (
                        <Icon name="redDown" height="5" width="10" />
                      )}
                      <Stat>{entry?.[config.backfillDropKey]}</Stat>
                    </DropContainer>
                  </StatContainer>,
                );
              },
            },
          },
        ]
      : []),
    {
      name: "Original",
      data: categories.map((category, index) => ({
        y: data.find((item) => item[config.titleKey] === category)?.[
          config.statKey
        ],
        color: COLORS[index % COLORS.length],
      })),
      dataLabels: {
        enabled: !showBackfill,
        useHTML: true,
        inside: false,
        x: 10,
        formatter: function () {
          const entry = data?.find((item) => item[config.titleKey] === this.x);
          const key = config.statKey;
          return renderToStaticMarkup(
            <StatContainer>
              <Value>
                {formatNumberThousandSeparatedWithoutCurrency(
                  entry?.[key],
                  "compact",
                )}
              </Value>
              <DropContainer>
                {!!entry?.[config.dropKey] && (
                  <Icon name="redDown" height="5" width="10" />
                )}
                <Stat>{entry?.[config.dropKey]}</Stat>
              </DropContainer>
            </StatContainer>,
          );
        },
      },
    },
  ];

  const chartOptions = {
    chart: {
      type: "bar",
      height: 320,
      scrollablePlotArea: {
        minHeight: series?.[0]?.data?.length * 50,
        opacity: 1,
      },
      backgroundColor: "transparent",
      options3d: {
        enabled: true,
        viewDistance: 10,
      },
      animation: false,
      paddingRight: 30,
    },
    title: {
      text: null,
    },
    xAxis: {
      categories,
      gridLineWidth: 0,
      labels: {
        useHTML: true,
        formatter: function () {
          return renderToStaticMarkup(
            <WidgetLabelText>{this.value.toLocaleLowerCase()}</WidgetLabelText>,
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
        borderRadius: 4,
        pointWidth: 50,
        pointPadding: 0.1,
        depth: 100,
        stacking: "normal",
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
      shared: true,
      formatter: function () {
        if (showBackfill) {
          const [p1, p2] = this.points;
          const multiSeriesList = [
            {
              label: "Original",
              value: p2.y.toLocaleString(),
            },
            {
              label: "Missed Events",
              value: p1.y.toLocaleString(),
            },
          ];
          return renderToStaticMarkup(
            <ChartTooltip title={this.x} multiSeriesList={multiSeriesList} />,
          );
        }
        return renderToStaticMarkup(
          <ChartTooltip label={this.x} value={this.y.toLocaleString()} />,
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

export const constructSourceChart = ({ data, config, filters }) => {
  if (!data?.length || !config || !filters) return null;
  const currencyKey = getCurrencyKey(data);

  const [valueKey1, valueKey2] = filters.map((filter) => filter.key);
  const [displayKey1, displayKey2] = filters.map((filter) => filter.display);

  const categories = [
    ...new Set(data.map((item) => item[config.sourceKey])),
  ].filter(Boolean);

  let series = [];

  series.push({
    type: "column",
    name: displayKey1,
    yAxis: 0,
    data: categories.map(
      (category) =>
        data.find((item) => item[config.sourceKey] === category)?.[valueKey1] ||
        0,
    ),
  });

  series.push({
    type: "spline",
    name: displayKey2,
    color: LINE_CHART_COLOR,
    yAxis: 1,
    data: categories.map(
      (category) =>
        data.find((item) => item[config.sourceKey] === category)?.[valueKey2] ||
        0,
    ),
  });

  const chartOptions = {
    chart: {
      height: 280,
      panning: true,
      panKey: "shift",
      zoomType: "x",
      scrollablePlotArea: {
        minWidth: data.length * 100,
        // scrollPositionX: 1,
        opacity: 1,
      },
    },
    title: {
      text: null,
    },
    xAxis: {
      categories,
      lineColor: "rgba(0, 0, 0, 0.12)",
      lineWidth: 1,
      tickLength: 0,
      labels: {
        useHTML: true,
        rotation: 0,
        formatter: function () {
          return renderToStaticMarkup(
            <WidgetLabelText
              style={{
                whiteSpace: "break-spaces",
                maxWidth: "100px",
                padding: "0 0.8rem",
              }}
            >
              {this.value.toLocaleLowerCase()}
            </WidgetLabelText>,
          );
        },
      },
    },
    yAxis: [
      {
        title: {
          text: `${displayKey1} ${
            filters[0].suffix ? `(${filters[0].suffix})` : ""
          }`,
        },
        gridLineWidth: 0.5,
        gridLineColor: "#E0E0E0",
        gridLineDashStyle: "ShortDash",
        labels: {
          enabled: true,
          formatter: function () {
            const val = this.value;
            const formatted = formatPredictiveMetricsRaw({
              value: val,
              column: displayKey1,
              currencyKey,
            });
            return formatted.toLocaleString();
          },
        },
      },
      ...(displayKey2
        ? [
            {
              min: 0,
              title: {
                text: `${displayKey2} ${
                  filters[1].suffix ? `(${filters[1].suffix})` : ""
                }`,
              },
              labels: {
                style: {
                  color: "#777777",
                },
                formatter: function () {
                  const val = this.value;
                  const formatted = formatPredictiveMetricsRaw({
                    value: val,
                    column: displayKey2,
                    currencyKey,
                  });
                  return formatted.toLocaleString();
                },
              },
              opposite: true,
            },
          ]
        : []),
    ],
    plotOptions: {
      column: {
        borderRadius: 5,
        pointWidth: 16,
        color: "#6E78D9",
      },
    },
    series,
    tooltip: {
      useHTML: true,
      backgroundColor: "rgba(31, 31, 31, 0.9)",
      shared: true,
      formatter: function () {
        const categoryData = data.find(
          (item) => item[config.sourceKey] === this.x,
        );

        if (!categoryData) return "";

        const value1 = categoryData[valueKey1] || 0;
        const value2 = categoryData[valueKey2] || 0;

        const multiSeriesList = [
          {
            label: displayKey1,
            value: formatPredictiveMetrics({
              value: value1,
              column: displayKey1,
              currencyKey,
            }),
          },
          {
            label: displayKey2,
            value: formatPredictiveMetrics({
              value: value2,
              column: displayKey2,
              currencyKey,
            }),
          },
        ];

        return renderToStaticMarkup(
          <ChartTooltip title={this.x} multiSeriesList={multiSeriesList} />,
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
