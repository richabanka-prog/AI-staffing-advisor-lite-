import { renderToStaticMarkup } from "react-dom/server";

import { SubInnerText, CountText } from "./styles";

import ChartTooltip from "../../../../../components/common/ChartTooltip";

import { formatNumberThousandSeparatedWithoutCurrency } from "../../../../../utils/helpers";

export const constructPieChart = ({ data, config }) => {
  if (!data?.length || !config) return null;
  const colors = config.colors;

  const total = data.reduce((acc, item) => acc + item[config.valueKey], 0);

  return {
    chart: {
      type: "pie",
      height: config?.chartHeight || 350,
      width: config?.chartWidth || 350,
    },
    credits: {
      enabled: false,
    },
    title: {
      text: null,
    },
    subtitle: {
      useHTML: true,
      text: renderToStaticMarkup(
        <div>
          <SubInnerText>{`${config.innerText}`}</SubInnerText>
          <CountText>{formatNumberThousandSeparatedWithoutCurrency(total, "compact")}</CountText>
        </div>
      ),
      floating: true,
      verticalAlign: "middle",
      y: 10,
      style: {
        width: "200px",
        wordWrap: "break-word",
        overflowWrap: "break-word",
      },
    },
    tooltip: {
      useHTML: true,
      enabled: true,
      backgroundColor: "rgba(31, 31, 31, 0.9)",
      formatter: function () {
        const name = this.key;
        const value = formatNumberThousandSeparatedWithoutCurrency(this.y, "compact");
        return renderToStaticMarkup(<ChartTooltip title={name} value={value} />);
      },
    },
    plotOptions: {
      series: {
        dataLabels: [
          {
            enabled: true,
            alignTo: "connectors",
            formatter: function () {
              return `<p style="word-wrap: break-word;">
                        <p style="font-size: 12px; font-weight: 500; color: #777777;">${this.key}</div>
                        <p style="font-size: 12px; font-weight: 500; color: #777777;">(${this.y})</div>
                      </p>`;
            },
          },
        ],
        size: "60%",
        innerSize: "60%",
      },
    },
    series: [
      {
        name: "Events",
        data: data.map((item) => {
          return {
            name: item[config.labelKey],
            y: item[config.valueKey],
            color: colors[data.indexOf(item) % colors.length],
          };
        }),
      },
    ],
  };
};
