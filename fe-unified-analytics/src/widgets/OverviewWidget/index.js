import React, { useMemo } from "react";
import Smartlook from 'smartlook-client'

import {
  SummaryWidgetWrapper,
  SummaryWidgetHeader,
  Title,
  Widget,
  Label,
  Span,
  ValueH7Med,
  EmptyData,
  WidgetRight,
  LabelInfo,
  CalulatedInfo,
  DescriptionIcon,
  Description,
  OverwidgetDataContainer,
  EmptyContainer,
} from "./styles";
import Icon from "../../components/common/Icon";
import EmptyText from "../../components/common/EmptyText";

import { parseOverviewData, getStats } from "./helper";

Smartlook.init('325d1b57ffc83b274b1cba339d4060d2190b41a2')

const MainSummaryWidget = ({ data }) => {
  const overviewData = useMemo(() => {
    if (!data?.length) return [];
    const stats = getStats(data);
    const parsedData = parseOverviewData(stats);
    return parsedData;
  }, [data]);


  return (
    <SummaryWidgetWrapper>
      <SummaryWidgetHeader>
        <Title>Overview</Title>
        {/* <Anchor>View more</Anchor> */}
      </SummaryWidgetHeader>
      {data?.length > 0 ? (
        <OverwidgetDataContainer>
          {overviewData.map((item) => (
            <Widget key={item.title}>
              <Span>
                <Icon name={item.title.toLowerCase()} />
                <WidgetRight>
                  <LabelInfo
                  >
                    <Label>{item.title}</Label>
                    <ValueH7Med>
                      {item.value ? item.value : (
                        <EmptyData>No data</EmptyData>
                      )}
                    </ValueH7Med>
                  </LabelInfo>
                  {item.description ? (
                    <CalulatedInfo>
                      {item.descriptionImgSrc ? (
                        <DescriptionIcon
                          src={item.descriptionImgSrc}
                          alt={item.title}
                        />
                      ) : null}
                      <Description>{item.description}</Description>
                    </CalulatedInfo>
                  ) : null}
                </WidgetRight>
                {/* <ValueH6>{e.stats}</ValueH6> */}
              </Span>
            </Widget>
          ))}
        </OverwidgetDataContainer>
      ) : (
        <EmptyContainer>
          <EmptyText />
        </EmptyContainer>
      )}
    </SummaryWidgetWrapper>
  );
};

export default MainSummaryWidget;
