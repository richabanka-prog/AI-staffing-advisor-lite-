import React, { useMemo, useState } from "react";
import { renderToStaticMarkup } from "react-dom/server";

import {
  HiringFunnelContainer,
  Header,
  Body,
  Stat,
  Stats,
  StatsContainer,
  Value,
  StatTitle,
} from "./styles";

import Title from "../../../../../../components/common/Title";
import EmptyText from "../../../../../../components/common/EmptyText";
import WidgetEmptyState from "../../../../../../components/common/WidgetEmptyState";
import Tooltip from "../../../../../../components/common/Tooltip";
import Chart from "../../../../../../components/common/Chart";
import Dropdown from "../../../../../../components/common/Dropdown";
import ChartTooltip from "../../../../../../components/common/ChartTooltip";

import {
  constructFunnelChart,
  parseFunnelData,
} from "./helpers";
import { formatNumberThousandSeparatedWithoutCurrency } from "../../../../../../utils/helpers";

const CUSTOM_OPTIONS_CONTAINER_STYLE = {
  left: 0,
  right: "auto",
  maxHeight: "30vh",
};

const SPONSORED_FIELDS = [
  { key: "JOVEO_CLICKS", display: "Clicks" },
  { key: "JOVEO_APPLIES", display: "Applies" },
  { key: "SOURCED_COUNT", display: "Sourced" },
  { key: "SUBMISSION_COUNT", display: "Submissions" },
  { key: "SCREENING_COUNT", display: "Screening" },
  { key: "INTERVIEW_COUNT", display: "Interviews" },
  { key: "ONBOARDING_COUNT", display: "Hires" },
]

const NON_SPONSORED_FIELDS = [
  { key: "SOURCED_COUNT", display: "Sourced" },
  { key: "SUBMISSION_COUNT", display: "Submissions" },
  { key: "SCREENING_COUNT", display: "Screening" },
  { key: "INTERVIEW_COUNT", display: "Interviews" },
  { key: "ONBOARDING_COUNT", display: "Hires" },
]

const HiringFunnelWidget = ({
  data,
}) => {
  const [selectedMetric, setSelectedMetric] = useState({ key: "ALL_SOURCES", display: "All sources" });

  const stats = useMemo(() => {
    if (selectedMetric.key === "Joveo") {
      return SPONSORED_FIELDS.map(category => ({
        name: category.display,
        value: data.reduce((acc, item) => acc + (parseFloat(item[category.key]) || 0), 0)
      }))
    } else {
      return NON_SPONSORED_FIELDS.map(category => ({
        name: category.display,
        value: data.reduce((acc, item) => acc + (parseFloat(item[category.key]) || 0), 0)
      }))
    }
  }, [data, selectedMetric])

  const categories = useMemo(() => {
    if (selectedMetric.key === "Joveo") {
      return SPONSORED_FIELDS.map(field => field.display)
    } else {
      return NON_SPONSORED_FIELDS.map(field => field.display)
    }

  }, [data, selectedMetric])

  const series = useMemo(() => {
    if (selectedMetric.key === "Joveo") {
      return [{
        name: selectedMetric.display,
        data: SPONSORED_FIELDS.map(category => data.reduce((acc, item) => acc + (parseFloat(item[category.key]) || 0), 0))
      }]
    } else {
      return [{
        name: selectedMetric.display,
        data: NON_SPONSORED_FIELDS.map(category => data.reduce((acc, item) => acc + (parseFloat(item[category.key]) || 0), 0))
      }]
    }
  }, [data, selectedMetric])

  const chartOptions = {
    chart: {
      type: 'bar',
      height: stats.length * 50,
      backgroundColor: 'transparent',
    },
    title: {
      text: null,
    },
    xAxis: {
      categories
    },
    yAxis: {
      title: {
        text: "",
      },
      gridLineWidth: 0.5,
      gridLineColor: '#E0E0E0',
      gridLineDashStyle: 'ShortDash',
    },
    plotOptions: {
      bar: {
        borderRadius: 5,
        pointWidth: 30,
        pointPadding: 0,
        color: '#6E78D9',
      },
    },
    series,
    tooltip: {
      useHTML: true,
      backgroundColor: "rgba(31, 31, 31, 0.9)",
      shared: true,
      formatter: function () {
        return renderToStaticMarkup(
          <ChartTooltip
            title={this.x}
            label={this.series.name}
            value={this.y.toFixed(2)}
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

  return (
    <HiringFunnelContainer>
      <Header>
        <Title text="Hiring funnel" />
        <Dropdown
          idKey="display"
          valueKey="display"
          options={[
            { key: "ALL_SOURCES", display: "All sources" },
            { key: "Joveo", display: "Sponsored" },
            { key: "Non Joveo", display: "Non sponsored" }
          ]}
          selected={selectedMetric}
          onChange={(option) => setSelectedMetric(option)}
          customOptionsContainerStyle={CUSTOM_OPTIONS_CONTAINER_STYLE}
        />
      </Header>
      <Body>
        {
          !!chartOptions && (
            <div style={{ flex: 3 }}>
              <Chart options={chartOptions} />
            </div>
          )
        }
        {
          !!stats?.length && (
            <StatsContainer>
              {
                stats.map((stat, index, self) => (
                  <Stats key={stat.name}>
                    <Tooltip text={stat.name} position="bottom">
                      <StatTitle>{stat.name}</StatTitle>
                    </Tooltip>
                    {stat.value !== 0 ? (
                      <>
                        <Value>{formatNumberThousandSeparatedWithoutCurrency(stat.value, "compact")}</Value>
                        {/* {index !== 0 ? <Stat>{stat.drop}</Stat> : null} */}
                      </>
                    ) : (
                      <EmptyText text="No data" style={{ width: "max-content" }} />
                    )}
                  </Stats>
                ))
              }
            </StatsContainer>
          )
        }
        {
          !chartOptions && <WidgetEmptyState />
        }
      </Body>
    </HiringFunnelContainer>
  );
};

export default HiringFunnelWidget;
