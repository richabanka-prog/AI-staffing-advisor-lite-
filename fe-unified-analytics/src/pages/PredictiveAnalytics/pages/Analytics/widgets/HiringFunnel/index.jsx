import React, { useMemo, useState } from "react";

import {
  HiringFunnelContainer,
  Header,
  Body,
  Stat,
  Stats,
  StatsContainer,
  Value,
} from "./styles";

import Title from "../../../../../../components/common/Title";
import EmptyText from "../../../../../../components/common/EmptyText";
import WidgetEmptyState from "../../../../../../components/common/WidgetEmptyState";
import Tooltip from "../../../../../../components/common/Tooltip";
import Chart from "../../../../../../components/common/Chart";
import Dropdown from "../../../../../../components/common/Dropdown";

import {
  constructFunnelChart,
  parseFunnelData,
} from "./helpers";

const CUSTOM_OPTIONS_CONTAINER_STYLE = {
  left: 0,
  right: "auto",
  maxHeight: "30vh",
};

const DATA = [
  {
    "Metric": "Sourced",
    "SortBy": 0,
    "Values": 161450,
    "Conversion from previous state": null,
    "Drop from previous state": null
  },
  {
    "Metric": "Submissions",
    "SortBy": 1,
    "Values": 127657,
    "Conversion from previous state": "0%",
    "Drop from previous state": "100%"
  },
  {
    "Metric": "Screening",
    "SortBy": 2,
    "Values": 56074,
    "Conversion from previous state": "801057.14%",
    "Drop from previous state": "No Drop"
  },
  {
    "Metric": "Interviews",
    "SortBy": 3,
    "Values": 29999,
    "Conversion from previous state": "0.18%",
    "Drop from previous state": "99.82%"
  },
  {
    "Metric": "Hires",
    "SortBy": 3,
    "Values": 9999,
    "Conversion from previous state": "0.18%",
    "Drop from previous state": "99.82%"
  }
]

const CONFIG = {
  "showTitle": true,
  "showLogScale": false,
  "title": "Hiring funnel",
  "viewMore": true,
  "dataConfig": { "titleKey": "Metric", "statKey": "Values", "conversionKey": "Conversion from previous state", "dropKey": "Drop from previous state" },
  "viewMoreDisabled": false
}

const HiringFunnelWidget = ({
  data,
}) => {
  const [selectedMetric, setSelectedMetric] = useState({ key: "ALL_SOURCES", display: "All sources" });

  const chartData = useMemo(() => {
    if (!!data?.length) {
      const parsed = parseFunnelData(data, selectedMetric);
      const stats = parsed.stats;
      const options = constructFunnelChart(parsed.parsedData);

      return {
        stats,
        options,
      };
    }

    return null;
  }, [data, selectedMetric]);

  return (
    <HiringFunnelContainer>
      <Header>
        <Title text="Hiring funnel" />
        <Dropdown
          idKey="display"
          valueKey="display"
          options={[
            { key: "ALL_SOURCES", display: "All sources" },
            { key: "SPONSORED", display: "Sponsored" },
            { key: "NON_SPONSORED", display: "Non sponsored" }
          ]}
          selected={selectedMetric}
          onChange={(option) => setSelectedMetric(option)}
          customOptionsContainerStyle={CUSTOM_OPTIONS_CONTAINER_STYLE}
        />
      </Header>
      <Body>
        {
          !!chartData?.stats?.length && (
            <StatsContainer>
              {
                !!chartData?.stats && (
                  chartData.stats.map((stat, index, self) => (
                    <Stats key={stat.title}>
                      <Tooltip text={stat.title} position="bottom">
                        <Title
                          title={stat.title}
                          text={stat.title}
                        />
                      </Tooltip>
                      {stat.value !== 0 ? (
                        <>
                          <Value>{stat.value.toLocaleString("en-US")}</Value>
                          {index !== 0 ? <Stat>{stat.drop}</Stat> : null}
                        </>
                      ) : (
                        <EmptyText text="No data" style={{ width: "max-content" }} />
                      )}
                    </Stats>
                  ))
                )
              }
            </StatsContainer>
          )
        }
        {
          !!chartData?.options && <Chart options={chartData.options} />
        }
        {
          !chartData && <WidgetEmptyState />
        }
      </Body>
    </HiringFunnelContainer>
  );
};

export default HiringFunnelWidget;
