import React, { useMemo } from "react";

import { LegendsContainer, Header, Title, Body, LabelText, Row, EmptyContainer } from "./styles";

import { formatPredictiveMetrics } from "../../../../../utils/predictiveAnalyticsFormatters";
import EmptyText from "../../../../../components/common/EmptyText";

const Legends = ({
  data,
  config,
  metric,
  dimension,
  selectedRow,
  onRowSelect,
  searchText = "",
}) => {
  const columns = useMemo(() => {
    return [
      dimension.display,
      `${metric.display} ${metric?.suffix ? `(${metric?.suffix})` : ""}`,
      // "TREND"
    ];
  }, [data, metric, dimension]);

  const rows = useMemo(() => {
    if (!data?.length || !metric?.column || !dimension?.column) return [];
    const categories = [...new Set(data.map((item) => item[dimension.column]))]
      .filter(Boolean)
      .filter((category) => category.toLocaleLowerCase().includes(searchText?.toLocaleLowerCase()));
    return categories
      .map((category) => {
        const categoryData = data.filter((item) => item[dimension.column] === category);
        const totalJobs = categoryData.reduce(
          (acc, item) => acc + parseFloat(item[config.jobsKey]),
          0
        );
        const totalMetricValue = categoryData.reduce((acc, item) => {
          const jobs = item[config.jobsKey];
          const metricValue = parseFloat(item[metric?.column]);
          return acc + metricValue * jobs;
        }, 0);
        const metricValue = totalJobs > 0 ? totalMetricValue / totalJobs : 0;
        return {
          title: category,
          display:
            category.toLocaleLowerCase().charAt(0).toUpperCase() +
            category.toLocaleLowerCase().slice(1),
          value: isNaN(metricValue)
            ? ""
            : formatPredictiveMetrics({ value: metricValue, column: metric.display }),
          rawValue: isNaN(metricValue) ? 0 : metricValue,
          trend: 2,
          trendIcon: "greenUp",
        };
      })
      .sort((a, b) => b.rawValue - a.rawValue);
  }, [data, metric, dimension, searchText]);

  return (
    <LegendsContainer>
      <Header>
        {columns.map((column, index) => (
          <Title key={column} style={{ width: index === 0 ? "40%" : "10rem" }}>
            {column}
          </Title>
        ))}
      </Header>
      <Body>
        {!!rows?.length &&
          rows.map((item) => {
            return (
              <Row
                key={item.title}
                onClick={() => onRowSelect(item.title)}
                isActive={selectedRow === item.title}
              >
                <LabelText style={{ width: "70%" }} isActive={selectedRow === item.title}>
                  {item.display}
                </LabelText>
                <LabelText style={{ width: "10rem" }} isActive={selectedRow === item.title}>
                  {item.value}
                </LabelText>
                {/* <LabelText style={{ width: "10rem" }}>
                  <Icon name={item.trendIcon} />
                  {item.trend}
                </LabelText> */}
              </Row>
            );
          })}
        {!rows?.length && (
          <EmptyContainer>
            <EmptyText />
          </EmptyContainer>
        )}
      </Body>
    </LegendsContainer>
  );
};

export default Legends;
