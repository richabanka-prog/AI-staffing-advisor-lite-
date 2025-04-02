import React from 'react';
import { renderToStaticMarkup } from "react-dom/server";

import ChartTooltip from '../../../components/common/ChartTooltip';

import {
  formatNumberThousandSeparatedWithoutCurrency,
  formatNumberThousandSeparated,
  getCurrencyKey,
  convertNegativePercentageToPositive,
  getChartHeight
} from '../../../utils/helpers';
import { ChartLabel, ChartTextContainer, ChartValue } from './styles';

export const isDataValid = (data, config) => {
  const current = data?.find(item => item[config?.prevCurrentTargetKey]?.[config?.prevCurrentValueKey] === "Current")
  if (!current) return false
  const programmatic = current?.[config.programmaticApplicationsTargetKey][config.programmaticApplicationsValueKey] || 0
  const oversourced = current?.[config.oversourcedApplicationsTargetKey][config.oversourcedApplicationsValueKey] || 0
  const overspend = current?.[config.overspendTargetKey][config.overspendValueKey] || 0
  if (!programmatic && !oversourced && !overspend) return false
  return true
}

const getDesciptionFields = (item) => {
  if (item.diffValue === 0) {
    return {
      description: "No change from previous period"
    }
  } else if (!!item.diffValue) {
    const isSpend = ["overspend", "opportunity to save"].includes(item.title.toLocaleLowerCase())
    const img = item.diffValue >= 0 ? isSpend ? "redUp" : "greenUp" : isSpend ? "redDown" : "greenDown"
    return {
      descriptionImgSrc: img,
      description: `${convertNegativePercentageToPositive(
        item.diffPercentage
      )} from previous period`
    }
  }
}

const getDiffValue = (data, config, metric) => {
  const prev = data?.find(item => item[config?.prevCurrentTargetKey]?.[config?.prevCurrentValueKey] === "Previous")
  if (!prev) return 0
  const current = data?.find(item => item[config?.prevCurrentTargetKey]?.[config?.prevCurrentValueKey] === "Current")
  const diff = parseInt(current[metric?.metricTargetKey]?.[metric?.metricValueKey]) - parseInt(prev[metric?.metricTargetKey]?.[metric?.metricValueKey])
  return diff
}

const getDiffPercentage = (data, config, metric) => {
  const prev = data?.find(item => item[config?.prevCurrentTargetKey]?.[config?.prevCurrentValueKey] === "Previous")
  if (!prev) return 0
  const current = data?.find(item => item[config?.prevCurrentTargetKey]?.[config?.prevCurrentValueKey] === "Current")
  const diff = parseInt(current[metric?.metricTargetKey]?.[metric?.metricValueKey]) - parseInt(prev[metric?.metricTargetKey]?.[metric?.metricValueKey])
  const prevValue = parseInt(prev[metric?.metricTargetKey]?.[metric?.metricValueKey])
  const diffPercentage = (diff / prevValue) * 100
  return `${formatNumberThousandSeparatedWithoutCurrency(diffPercentage)}%`
}

export const getStats = (data, config) => {
  if (!data?.length || !config) return null
  const current = data.find(item => item?.[config.prevCurrentTargetKey][config.prevCurrentValueKey] === "Current")
  if (!current) return null
  const currencyKey = getCurrencyKey(data);
  const labels = config?.labels || ["Oversourced applications", "Overspend"]
  return [
    { metricTargetKey: config.oversourcedApplicationsTargetKey, metricValueKey: config.oversourcedApplicationsValueKey, title: labels[0] },
    { metricTargetKey: config.overspendTargetKey, metricValueKey: config.overspendValueKey, currencyKey, title: labels[1] },
  ].map(item => {
    const fields = {
      title: item.title,
      value: !!item?.currencyKey ? formatNumberThousandSeparated(current?.[item.metricTargetKey]?.[item.metricValueKey] || 0, currencyKey) : formatNumberThousandSeparatedWithoutCurrency(current?.[item.metricTargetKey]?.[item.metricValueKey] || 0),
      diffValue: getDiffValue(data, config, item),
      diffPercentage: getDiffPercentage(data, config, item),
      diff: getDiffValue(data, config, item) || "No change from previous period",
    }
    return {
      ...fields,
      ...getDesciptionFields(fields)
    }
  })
}

export const getLegends = (config) => {
  if (!config) return []

  return ["Required", "Oversourced"].map((item, index) => ({
    name: item,
    color: config?.colors[index]
  }))
}

const getChartLabels = (data, config) => {
  if (!data?.length || !config) return null
  const label = "Applications through programmatic";
  const current = data.find(item => item?.[config.prevCurrentTargetKey][config.prevCurrentValueKey] === "Current")
  const value = formatNumberThousandSeparatedWithoutCurrency(current?.[config.programmaticApplicationsTargetKey]?.[config.programmaticApplicationsValueKey] || 0);
  return { label, value }
}

export const getBannerText = (data, config) => {
  if (!data?.length || !config) return ""
  const current = data.find(item => item?.[config.prevCurrentTargetKey][config.prevCurrentValueKey] === "Current")
  if (!current) return ""

  const received = formatNumberThousandSeparatedWithoutCurrency(current?.[config.programmaticApplicationsTargetKey][config.programmaticApplicationsValueKey] || 0)
  const talentPool = formatNumberThousandSeparatedWithoutCurrency(current?.[config.talentPoolSourceTargetKey][config.talentPoolSourceValueKey] || 0)

  return `Out of the ${received} applications received, ${talentPool} could have been effectively sourced from the talent pool.`
}

export const constructChart = (data, config, uiConfig) => {
  if (!data?.length || !config) return null

  const chartLabels = getChartLabels(data, config);

  const current = data.find(item => item?.[config.prevCurrentTargetKey][config.prevCurrentValueKey] === "Current")
  const programmatic = current?.[config.programmaticApplicationsTargetKey][config.programmaticApplicationsValueKey] || 0
  const oversourced = current?.[config.oversourcedApplicationsTargetKey][config.oversourcedApplicationsValueKey] || 0
  const required = programmatic - oversourced

  return {
    chart: {
      plotBackgroundColor: null,
      plotBorderWidth: 0,
      plotShadow: false,
      type: "pie",
      height: getChartHeight(uiConfig?.width, config, 120, 140, 170),
    },
    credits: {
      enabled: false,
    },
    title: {
      useHTML: true,
      text: renderToStaticMarkup(<ChartTextContainer>
        <ChartValue>{chartLabels.value}</ChartValue>
        <ChartLabel>{chartLabels.label}</ChartLabel>
      </ChartTextContainer>),
      verticalAlign: 'middle',
      y: 70,
    },
    tooltip: {
      useHTML: true,
      backgroundColor: "rgba(31, 31, 31, 0.9)",
      formatter: function () {
        const name = this.key
        const value = formatNumberThousandSeparatedWithoutCurrency(this.y)

        return renderToStaticMarkup(
          <ChartTooltip
            title={name}
            label={value}
          />
        );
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
        center: ['50%', '120%'],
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
            color: config?.colors[0]
          },
          {
            name: "Oversourced",
            y: oversourced,
            color: config?.colors[1]
          },
        ],
      },
    ],
  }
}