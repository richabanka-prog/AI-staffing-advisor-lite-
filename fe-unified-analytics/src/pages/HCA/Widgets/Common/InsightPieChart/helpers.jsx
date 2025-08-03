import { renderToStaticMarkup } from "react-dom/server";
import { formatNumberThousandSeparatedWithoutCurrency, getCurrencyKey } from "../../../../../utils/helpers";
import ChartTooltip from "../../../../../components/common/ChartTooltip";


export const formatData = (data, currencyKey, filter, type = "standard") => {
   if (filter?.type === "currency") {
     return formatNumberThousandSeparated(data, currencyKey, type);
   }
   if (filter?.type === "percentage") {
     return `${formatNumberThousandSeparatedWithoutCurrency(data)}%`
   }
   return formatNumberThousandSeparatedWithoutCurrency(data, type);
 }

export const getLegends = ({ data, config }) => {
   if (!data?.length || !config) return [];
 
   const currencyKey = getCurrencyKey(data)
   const colors = config.colors;
   const legendsSuffix = config?.legendsSuffix || "";
 
   return data.map((item, index) => {
     const value = item[config?.valueKey]
     const formattedValue = formatData(value, currencyKey, config, "compact")
     return {
       color: colors[index % colors.length],
       label: `${item[config?.columnKey]} - ${formattedValue} ${legendsSuffix}`,
     }
   });
 }

export const constructPieChart = ({ data, config }) => {
  if (!data?.length || !config) return null;
  const colors = config.colors;

  return {
    chart: {
      type: "pie",
      height: 250,
      width: 250,
    },
    credits: {
      enabled: false,
    },
    title: {
      text: null,
    },
    tooltip: {
      useHTML: true,
      enabled: true,
      backgroundColor: "rgba(31, 31, 31, 0.9)",
      formatter: function () {
        const name = this.key;
        const value = formatNumberThousandSeparatedWithoutCurrency(this.y, "compact");
        return renderToStaticMarkup(
          <ChartTooltip label={name} value={value} />
        );
      },
    },
    plotOptions: {
      series: {
        dataLabels: [
          {
            enabled: false,
          },
        ],
        size: "100%",
        innerSize: "50%",
      },
    },
    series: [{
      name: "Resource",
      data: data.map((item) => ({
        name: item[config.columnKey],
        y: item[config.valueKey],
        color: colors[data.indexOf(item) % colors.length],
      })),
    }],
  };
};