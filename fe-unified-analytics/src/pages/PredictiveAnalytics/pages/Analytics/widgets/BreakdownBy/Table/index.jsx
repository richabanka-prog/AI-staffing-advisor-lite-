import React, { useMemo } from "react";

import {
  LegendsContainer,
  Header,
  Title,
  Body,
  LabelText,
  Row,
} from "./styles";

import Icon from "../../../../../../../components/common/Icon";

const Legends = ({ data, metric, dimension, selectedRow, onRowSelect }) => {

  const columns = useMemo(() => {
    return [
      dimension.display,
      metric.display,
      // "TREND"
    ]
  }, [data, metric, dimension])

  const rows = useMemo(() => {
    const categories = [...new Set(data.map(item => item[dimension.key]))]
    return categories.map((category) => {
      const categoryData = data.filter(item => item[dimension.key] === category)
      const metricValue = metric.type === "average"
        ? categoryData.reduce((acc, item) => acc + parseFloat(item[metric.key]), 0) / categoryData.length
        : categoryData.reduce((acc, item) => acc + (parseFloat(item[metric.key]) * 100), 0) / categoryData.length
      return {
        title: category,
        value: metric.suffix === "days" ? `${Math.ceil(metricValue)} ${metric.suffix}` : `${metricValue.toFixed(2)} ${metric.suffix}`,
        trend: 2,
        trendIcon: "greenUp"
      }
    })
  }, [data, metric, dimension])

  return (
    <LegendsContainer>
      <Header>
        {
          columns.map((column, index) => (
            <Title
              key={column}
              style={{ width: index === 0 ? "40%" : "10rem" }}
            >
              {column}
            </Title>
          ))
        }
      </Header>
      <Body>
        {
          rows.map((item) => {
            return (
              <Row
                key={item.title}
                onClick={() => onRowSelect(item.title)}
                isActive={selectedRow === item.title}
              >
                <LabelText style={{ width: "70%" }} isActive={selectedRow === item.title}>{item.title}</LabelText>
                <LabelText style={{ width: "10rem" }} isActive={selectedRow === item.title}>{item.value}</LabelText>
                {/* <LabelText style={{ width: "10rem" }}>
                  <Icon name={item.trendIcon} />
                  {item.trend}
                </LabelText> */}
              </Row>
            )
          })
        }
      </Body>
    </LegendsContainer>
  );
};

export default Legends;