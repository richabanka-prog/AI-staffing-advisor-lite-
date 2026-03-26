import React, { useMemo, useState } from "react";

import {
  LineChartWithProgressStatsWidgetContainer,
  Header,
  ContentContainer,
  ChartContainer,
  ChartScoreContainer,
  LabelText,
  ScoreText,
  ProgressBarContainer,
} from "./styles";

import Title from "../../../../components/common/Title";
import Chart from "../../../../components/common/Chart";
import ProgressBarList from "../../../../components/common/ProgressBarList";

const GREEN = "#89CB8C";
const RED = "#F57850";

const gradient = {
  linearGradient: { x1: 0, x2: 0, y1: 0, y2: 1 },
  stops: [
    [0, GREEN],
    [1, RED],
  ],
};

const LineChartWithProgressStatsWidget = ({ data }) => {
  const chartOptions = {
    chart: {
      type: "spline",
      height: 60,
      backgroundColor: "transparent",
      style: {
        fontFamily: "SF Pro Text, sans-serif",
      },
    },
    title: {
      text: "",
    },
    xAxis: {
      categories: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"],
      labels: {
        enabled: false,
      },
      tickLength: 0,
      lineColor: "transparent",
      gridLineWidth: 0,
    },
    yAxis: {
      title: {
        text: "",
      },
      labels: {
        enabled: false,
      },
      gridLineColor: "#E2E8F0",
      gridLineDashStyle: "Dot",
      gridLineWidth: 0,
      min: 0,
      // tickInterval: 5,
    },
    series: [
      {
        name: "Engagement score",
        data: data.data.map((item) => item.engagement_score),
        color: gradient,
        lineWidth: 2,
        marker: {
          enabled: false,
        },
      },
    ],
    legend: {
      enabled: false,
    },
    credits: {
      enabled: false,
    },
    tooltip: {
      enabled: false,
    },
  };

  const progressBarStats = [
    {
      name: "Email/SMS sent",
      value: data.metrics.email_sms_sent.progress,
      displayValue: data.metrics.email_sms_sent.display,
    },
    {
      name: "Open rate",
      value: data.metrics.open_rate.progress,
      displayValue: data.metrics.open_rate.display,
    },
    {
      name: "Response rate",
      value: data.metrics.response_rate.progress,
      displayValue: data.metrics.response_rate.display,
    },
  ];

  return (
    <LineChartWithProgressStatsWidgetContainer>
      <Header>
        <Title text="Engagement breakdown" />
      </Header>
      <ContentContainer>
        <ChartContainer>
          <ChartScoreContainer>
            <ScoreText>{data.metrics.engagement_score}</ScoreText>
            <LabelText>Engagement score</LabelText>
          </ChartScoreContainer>
          <Chart options={chartOptions} />
        </ChartContainer>
        <ProgressBarContainer>
          <ProgressBarList data={progressBarStats} />
        </ProgressBarContainer>
      </ContentContainer>
    </LineChartWithProgressStatsWidgetContainer>
  );
};

export default LineChartWithProgressStatsWidget;
