import React, { useMemo } from "react";

import {
  OverviewWidgetContainer,
  Header,
  Body,
  StatsContainer,
  Stat,
  StatDescription,
  StatTitle,
  StatValue,
  Label,
  EmptyData,
  CalulatedInfo,
  DescriptionIcon,
  Description,
  TooltipText,
  SubMetricValue,
  StatValueContainer,
} from "./styles";

import Icon from "../../../components/common/Icon";
import WidgetEmptyState from "../../../components/common/WidgetEmptyState";
import Title from "../../../components/common/Title";
import WidgetDownload from "../../../components/common/WidgetDownload";
import Tooltip from "../../../components/common/Tooltip";

import { parseOverviewData, getStats } from "./helpers";

const OverviewWidget = ({
  data,
  config,
  onDownload
}) => {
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
          config?.showTitle && <Title text={config?.title} />
        }
        {
          (!!onDownload) && (
            <WidgetDownload onDownload={onDownload} />
          )
        }
      </Header>
      <Body>
        {
          !overviewData?.length && <WidgetEmptyState />
        }
        {
          !!overviewData?.length && (
            <StatsContainer>
              {
                overviewData.map((item) => (
                  <Stat key={item.title}>
                    <StatDescription>
                      <Icon name={item.icon} />
                      <StatTitle>
                        <Label>{item.title}</Label>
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
                      </StatTitle>
                    </StatDescription>
                    <StatValue>
                      {!!item?.actualValue ? (
                        <Tooltip text={<TooltipText>{item?.actualValue}</TooltipText>} position="left">
                          {item?.value ? (
                            <StatValueContainer>
                              {item.value}
                              {item?.subMetricValue && <SubMetricValue> ({item.subMetricValue})</SubMetricValue>}
                            </StatValueContainer>
                          ) : <EmptyData>No data</EmptyData>}
                        </Tooltip>
                      ) : (
                        item?.value ? (
                          <StatValueContainer>
                            {item.value}
                            {item?.subMetricValue && <SubMetricValue>{item.subMetricValue}</SubMetricValue>}
                          </StatValueContainer>
                        ) : <EmptyData>No data</EmptyData>
                      )}
                    </StatValue>
                  </Stat>
                ))
              }
            </StatsContainer>
          )
        }
      </Body>
    </OverviewWidgetContainer>
  );
};

export default OverviewWidget;
