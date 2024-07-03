import React from "react";

import {
  CampaignHistoryWidgetContainer,
  Header,
  ContentContainer,
  EmptyContainer,
  LegendsContainer,
  Legend,
  LegendText,
  ActiveContainer,
  ActiveText,
  MonthText,
  CalendarContainer,
  DayContainer,
  Day,
  Date
} from "./styles";

import Title from "../../../components/common/Title";
import EmptyText from "../../../components/common/EmptyText";
import Bullet from "../../../components/common/Bullet";

import { LEGENDS, parseData, getCurrentMonth, getActiveStatus } from "./helpers";

const CampaignHistoryWidget = ({
  config,
  data,
  uiConfig,
}) => {
  const parsedData = parseData(data, config);
  const month = getCurrentMonth(data, config)
  const activeStatus = getActiveStatus(data, config)

  console.log({ parsedData })

  return (
    <CampaignHistoryWidgetContainer>
      <Header screenWidth={uiConfig?.width}>
        {!!config?.showTitle && <Title text={config?.title || ""} />}
        <LegendsContainer>
          {
            LEGENDS.map(item => (
              <Legend key={JSON.stringify(item)}>
                <Bullet type={item.type} />
                <LegendText>{item.name}</LegendText>
              </Legend>
            ))
          }
        </LegendsContainer>
      </Header>
      {
        !!data?.length && (
          <ContentContainer screenWidth={uiConfig?.width}>
            <ActiveContainer>
              <ActiveText>Active for {activeStatus} days</ActiveText>
              <MonthText>in {month}</MonthText>
            </ActiveContainer>
            <CalendarContainer>
              {
                !!parsedData?.length && (
                  parsedData.map(item => (
                    <DayContainer key={JSON.stringify(item)}>
                      <Day>{item.day}</Day>
                      <Date type={item.type}>{item.date}</Date>
                    </DayContainer>
                  ))
                )
              }
            </CalendarContainer>
          </ContentContainer>
        )
      }
      {
        !data?.length && (
          <EmptyContainer>
            <EmptyText text="No data available" />
          </EmptyContainer>
        )
      }
    </CampaignHistoryWidgetContainer>
  );
};

export default CampaignHistoryWidget;
