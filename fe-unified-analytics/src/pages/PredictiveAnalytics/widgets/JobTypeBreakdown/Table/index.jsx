import React from "react";

import {
  LegendsContainer,
  Header,
  Title,
  Body,
  LabelText,
  Row,
} from "./styles";

import Icon from "../../../../../components/common/Icon";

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

const Legends = ({ data, config, metricFilter, countryFilter }) => {
  // const legendData = parseLegendData({
  //   data,
  //   config,
  //   metricFilter,
  //   countryFilter,
  // });

  // const totalData = getTotalData(data, config, metricFilter, countryFilter);

  return (
    <LegendsContainer>
      <Header>
        {
          COLUMNS.map((column, index) => (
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
          DATA.map((item) => {
            return (
              <Row>
                <LabelText style={{ width: "40%" }}>{item.title}</LabelText>
                <LabelText style={{ width: "10rem" }}>{item.value}</LabelText>
                <LabelText style={{ width: "10rem" }}>
                  <Icon name={item.trendIcon} />
                  {item.trend}
                </LabelText>
              </Row>
            )
          })
        }
      </Body>
    </LegendsContainer>
  );
};

export default Legends;