import React, { useMemo } from "react";

import {
  Body,
  CalulatedInfo,
  Description,
  DescriptionIcon,
  EmptyData,
  Header,
  Label,
  OverviewWidgetContainer,
  Stat,
  StatDescription,
  StatsContainer,
  StatTitle,
  StatValue
} from "./styles";

import Icon from "../../../../../components/common/Icon";
import Title from "../../../../../components/common/Title";
import WidgetEmptyState from "../../../../../components/common/WidgetEmptyState";

import { getStats, parseOverviewData } from "./helpers";

const OverviewWidget = ({
  data,
  config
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
                      {item?.value || <EmptyData>No data</EmptyData>}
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
