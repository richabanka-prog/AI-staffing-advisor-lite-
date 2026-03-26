import React from "react";
import { renderToStaticMarkup } from "react-dom/server";

import ChartTooltip from "../../../components/common/ChartTooltip";

import {
  formatNumberThousandSeparatedWithoutCurrency,
  formatNumberThousandSeparated,
  getCurrencyKey,
  getDiffValue,
} from "../../../utils/helpers";
import { formatDiff } from "../../../utils/formatters";
import { ChartLabel, ChartTextContainer, ChartValue } from "./styles";

export const isDataValid = (data, config) => {
  const current = data?.find((item) => item?.[config?.prevCurrentKey] === "Current");
  if (!current) return false;
  const programmatic = current?.[config.programmaticApplicationsKey] || 0;
  const oversourced = current?.[config.oversourcedApplicationsKey] || 0;
  const overspend = current?.[config.overspendKey] || 0;
  if (!programmatic && !oversourced && !overspend) return false;
  return true;
};

export const getStats = (data, config) => {
  if (!data?.length || !config) return null;
  const current = data.find((item) => item?.[config.prevCurrentKey] === "Current");
  if (!current) return null;
  const currencyKey = getCurrencyKey(data);
  const labels = config?.labels || ["Oversourced applications", "Overspend"];
  return [
    {
      key: config.oversourcedApplicationsKey,
      title: labels[0],
      diffKey: config.oversourcedApplicationsDiffKey,
      diffType: "normal",
    },
    {
      key: config.overspendKey,
      currencyKey,
      title: labels[1],
      diffKey: config.overspendDiffKey,
      diffType: "reverse",
    },
  ].map((item) => {
    const diffValue = getDiffValue(current?.[item?.diffKey]);
    const fields = {
      title: item.title,
      value: !!item?.currencyKey
        ? formatNumberThousandSeparated(current?.[item.key] || 0, currencyKey)
        : formatNumberThousandSeparatedWithoutCurrency(current?.[item.key] || 0),
    };
    return {
      ...fields,
      diff: formatDiff({
        diff: diffValue,
        type: item?.diffType,
      }),
    };
  });
};

export const getLegends = (config) => {
  if (!config) return [];

  return ["Required", "Oversourced"].map((item, index) => ({
    name: item,
    color: config?.colors[index],
  }));
};

const getChartLabels = (data, config) => {
  if (!data?.length || !config) return null;
  const label = "Applications through programmatic";
  const current = data.find((item) => item?.[config.prevCurrentKey] === "Current");
  const value = formatNumberThousandSeparatedWithoutCurrency(
    current?.[config.programmaticApplicationsKey] || 0
  );
  return { label, value };
};

export const getBannerText = (data, config) => {
  if (!data?.length || !config) return "";
  const current = data.find((item) => item?.[config.prevCurrentKey] === "Current");
  if (!current) return "";

  const receivedValue = current?.[config.programmaticApplicationsKey] || 0;
  const talentPoolValue = current?.[config.talentPoolSourceKey] || 0;

  const received = formatNumberThousandSeparatedWithoutCurrency(
    current?.[config.programmaticApplicationsKey] || 0
  );
  const talentPool = formatNumberThousandSeparatedWithoutCurrency(
    current?.[config.talentPoolSourceKey] || 0
  );

  return `Out of the ${received} applications received, ${talentPoolValue > receivedValue ? received : talentPool} could have been effectively sourced from the talent pool.`;
};

export const constructChart = ({ data, config }) => {
  if (!data?.length || !config) return null;

  const chartLabels = getChartLabels(data, config);

  const current = data.find((item) => item?.[config.prevCurrentKey] === "Current");
  const programmatic = current?.[config.programmaticApplicationsKey] || 0;
  const oversourced = current?.[config.oversourcedApplicationsKey] || 0;
  const required = programmatic - oversourced;

  return {
    chart: {
      plotBackgroundColor: null,
      plotBorderWidth: 0,
      plotShadow: false,
      type: "pie",
      height: config?.chartHeight || 170,
    },
    credits: {
      enabled: false,
    },
    title: {
      useHTML: true,
      text: renderToStaticMarkup(
        <ChartTextContainer>
          <ChartValue>{chartLabels.value}</ChartValue>
          <ChartLabel>{chartLabels.label}</ChartLabel>
        </ChartTextContainer>
      ),
      verticalAlign: "middle",
      y: 70,
    },
    tooltip: {
      useHTML: true,
      backgroundColor: "rgba(31, 31, 31, 0.9)",
      formatter: function () {
        const name = this.key;
        const value = formatNumberThousandSeparatedWithoutCurrency(this.y);

        return renderToStaticMarkup(<ChartTooltip title={name} label={value} />);
      },
    },
    plotOptions: {
      pie: {
        cursor: "pointer",
        dataLabels: {
          enabled: false,
        },
        startAngle: -90,
        endAngle: 90,
        center: ["50%", "120%"],
        size: "200%",
      },
    },
    series: [
      {
        borderWidth: 9,
        borderColor: null,
        innerSize: "98%",
        data: [
          {
            name: "Required",
            y: required,
            color: config?.colors[0],
          },
          {
            name: "Oversourced",
            y: oversourced,
            color: config?.colors[1],
          },
        ],
      },
    ],
  };
};
