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

const COLUMNS = ["JOB TYPE", "AVG TIME TO FILL(DAYS)", "TREND"];
const DATA = [
  {
    "title": "All", value: "23.5", trend: "4d", trendIcon: "greenDown"
  },
  {
    "title": "Permanent", value: "22.4", trend: "1.4d", trendIcon: "greenDown"
  },
  {
    "title": "Temporary", value: "26.8", trend: "1.2d", trendIcon: "redUp"
  },
  {
    "title": "Direct Hire", value: "21.2", trend: "1.7d", trendIcon: "greenDown"
  },
  {
    "title": "Sourcing", value: "23.1", trend: "3d", trendIcon: "redUp"
  }
]

const Legends = ({ data, filter }) => {
  // const legendData = parseLegendData({
  //   data,
  //   config,
  //   metricFilter,
  //   countryFilter,
  // });

  // const totalData = getTotalData(data, config, metricFilter, countryFilter);

  const columns = useMemo(() => {
    const metricColumn = filter.column || filter.display
    return [
      "JOB TYPE",
      metricColumn,
      // "TREND"
    ]
  }, [data])

  const rows = useMemo(() => {
    const categories = [...new Set(data.map(item => item.ORDER_TYPE))]
    return categories.map((category) => {
      const categoryData = data.filter(item => item.ORDER_TYPE === category)
      const metricValue = filter.type === "average"
        ? categoryData.reduce((acc, item) => acc + parseFloat(item[filter.key]), 0) / categoryData.length
        : categoryData.reduce((acc, item) => acc + (parseFloat(item[filter.key]) * 100), 0) / categoryData.length
      return {
        title: category,
        value: filter.suffix === "days" ? `${Math.ceil(metricValue)} ${filter.suffix}` : `${metricValue.toFixed(2)} ${filter.suffix}`,
        trend: 2,
        trendIcon: "greenUp"
      }
    })
  }, [data, filter])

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
              <Row>
                <LabelText style={{ width: "70%" }}>{item.title}</LabelText>
                <LabelText style={{ width: "10rem" }}>{item.value}</LabelText>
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