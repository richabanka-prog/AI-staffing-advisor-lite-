import React, { useMemo } from "react";

import {
  OverviewWidgetContainer,
  Header,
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
  ContentContainer,
  EmptyContainer,
} from "./styles";

import Icon from "../../../components/common/Icon";
import Title from "../../../components/common/Title";
import EmptyText from "../../../components/common/EmptyText";

import { parseOverviewData, getStats } from "./helpers";

const OverviewWidget = ({ data, config, uiConfig }) => {
  const overviewData = useMemo(() => {
    if (!data?.length) return [];
    const stats = getStats(data, config);
    const parsedData = parseOverviewData(stats, config);
    return parsedData;
  }, [data, config]);

  return (
    <OverviewWidgetContainer>
      <Header>
        {
          !!config?.showTitle && <Title text={config?.title || ""} />
        }
      </Header>
      {
        overviewData?.length > 0 && (
          <ContentContainer>
            {
              overviewData.map((item) => (
                <Widget screenWidth={uiConfig?.width} key={item.title}>
                  <Span>
                    <Icon name={item.icon} />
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
          </ContentContainer>
        )
      }
      {
        !overviewData?.length && (
          <EmptyContainer>
            <EmptyText />
          </EmptyContainer>
        )
      }
    </OverviewWidgetContainer>
  );
};

export default OverviewWidget;
