import React, { useEffect, useMemo } from "react";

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

import { parseOverviewData, getStats } from "./helpers";

const OverviewWidget = ({ data, config }) => {
  const overviewData = useMemo(() => {
    if (!data?.length) return [];
    const stats = getStats(data);
    const parsedData = parseOverviewData(stats, config);
    return parsedData;
  }, [data, config]);

  useEffect(() => {
    window.onmessage = (event) => {
      console.log("window message in overview widget", event.data)
    };
    return () => {
      window.onmessage = null;
    };
  }, [])

  return (
    <SummaryWidgetWrapper>
      <SummaryWidgetHeader>
        {
          config?.showTitle && <Title>{config?.title}</Title>
        }
      </SummaryWidgetHeader>
      {
        !overviewData?.length && (
          <EmptyContainer>
            <EmptyText />
          </EmptyContainer>
        )
      }
      {
        overviewData?.length > 0 && (
          <OverwidgetDataContainer>
            {
              overviewData.map((item) => (
                <Widget key={item.title}>
                  <Span>
                    <Icon name={item.title.toLowerCase()} />
                    <WidgetRight>
                      <LabelInfo>
                        <Label>{item.title}</Label>
                        <ValueH7Med>
                          {
                            item?.value || <EmptyData>No data</EmptyData>
                          }
                        </ValueH7Med>
                      </LabelInfo>
                      {
                        item?.description && (
                          <CalulatedInfo>
                            {
                              item?.descriptionImgSrc && (
                                <DescriptionIcon
                                  src={item.descriptionImgSrc}
                                  alt={item.title}
                                />
                              )
                            }
                            <Description>{item.description}</Description>
                          </CalulatedInfo>
                        )
                      }
                    </WidgetRight>
                  </Span>
                </Widget>
              ))}
          </OverwidgetDataContainer>
        )
      }
    </SummaryWidgetWrapper>
  );
};

export default OverviewWidget;
