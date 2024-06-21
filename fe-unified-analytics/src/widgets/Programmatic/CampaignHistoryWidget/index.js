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

import { LEGENDS, parseData } from "./helpers";

const CampaignHistoryWidget = ({
  config,
  data,
  uiConfig,
}) => {
  const parsedData = parseData(data, config);

  return (
    <CampaignHistoryWidgetContainer>
      <Header screenWidth={uiConfig?.width}>
        {!!config?.showTitle && <Title text={config?.title || ""} />}
        <LegendsContainer>
          {
            LEGENDS.map(item => (
              <Legend>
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
              <ActiveText>Active for 6/12 days</ActiveText>
              <MonthText>in June 2024</MonthText>
            </ActiveContainer>
            <CalendarContainer>
              {
                Array.from(Array(30).keys()).map(item => (
                  <DayContainer>
                    <Day>Sun</Day>
                    <Date type="active">1</Date>
                  </DayContainer>
                ))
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
