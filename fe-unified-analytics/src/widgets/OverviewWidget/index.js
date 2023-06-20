import React, { useMemo } from "react";

import {
  SummaryWidgetWrapper,
  SummaryWidgetHeader,
  Title,
  Widget,
  Label,
  Span,
  ValueH7Med,
  EmptyData,
  LabelInfo,
  CalulatedInfo,
  DescriptionIcon,
  Description,
  OverwidgetDataContainer,
} from "./styles";
import Icon from "../../components/common/Icon";

import { parseOverviewData } from "./helper";

const MainSummaryWidget = ({ data }) => {
  const overviewData = useMemo(() => {
    const stats = data[1];
    const parsedData = parseOverviewData(stats);

    return parsedData;
  }, [data]);

  return (
    <SummaryWidgetWrapper>
      <SummaryWidgetHeader>
        <Title>Overview</Title>
        {/* <Anchor>View more</Anchor> */}
      </SummaryWidgetHeader>
      <OverwidgetDataContainer>
        {overviewData.map((item) => (
          <Widget key={item.title}>
            <Span>
              <Icon name={item.title.toLowerCase()} />
              <LabelInfo>
                <Label>{item.title}</Label>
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
              </LabelInfo>
              {/* <ValueH6>{e.stats}</ValueH6> */}
            </Span>
            <ValueH7Med>
              {item.value ? (
                `${item?.unit || ""}${item.value}`
              ) : (
                <EmptyData>No data</EmptyData>
              )}
            </ValueH7Med>
          </Widget>
        ))}
      </OverwidgetDataContainer>
    </SummaryWidgetWrapper>
  );
};

export default MainSummaryWidget;
