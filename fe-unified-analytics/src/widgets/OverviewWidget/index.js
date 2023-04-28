import React, { useMemo } from "react";
import { Anchor } from "../../styles/Typography";

import {
  SummaryWidgetWrapper,
  SummaryWidgetHeader,
  Title,
  Widget,
  Label,
  ValueH6,
  Span,
  ValueH7Med,
  EmptyData,
} from "./styles";
import Icon from "../../components/common/Icon";

import { parseOverviewData } from "./helper";

const MainSummaryWidget = ({ data }) => {
  const overviewData = useMemo(() => {
    const stats = data[0];
    const parsedData = parseOverviewData(stats);
    return parsedData;
  }, [data]);

  return (
    <SummaryWidgetWrapper>
      <SummaryWidgetHeader>
        <Title>Overview</Title>
        {/* <Anchor>View more</Anchor> */}
      </SummaryWidgetHeader>
      {overviewData.map((item) => (
        <Widget key={item.title}>
          <Span>
            <Icon name={item.title.toLowerCase()} />
            <Label>{item.title}</Label>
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
    </SummaryWidgetWrapper>
  );
};

export default MainSummaryWidget;
