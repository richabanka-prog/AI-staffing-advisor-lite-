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
} from "./styles";

import Icon from "../../../components/common/Icon";
import WidgetEmptyState from "../../../components/common/WidgetEmptyState";
import Title from "../../../components/common/Title";

import { parseOverviewData, getStats } from "./helpers";

const OverviewWidget = ({ data, config, uiConfig }) => {
  const overviewData = useMemo(() => {
    if (!data?.length) return [];
    const stats = getStats(data);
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
                      {
                        item?.value || <EmptyData>No data</EmptyData>
                      }
                    </StatValue>
                  </Stat>
                ))
              }
            </StatsContainer>







            // {
            //   overviewData.map((item) => (
            //     <Widget screenWidth={uiConfig?.width} key={item.title}>
            //       <Span>
            //         <Icon name={item.icon} />
            //         <WidgetRight>
            //           <LabelInfo>
            //             <Label>{item.title}</Label>
            //             <ValueH7Med>
            //               {
            //                 item?.value || <EmptyData>No data</EmptyData>
            //               }
            //             </ValueH7Med>
            //           </LabelInfo>
            //           {
            //             item?.description && (
            //               <CalulatedInfo>
            //                 {
            //                   item?.descriptionImgSrc && (
            //                     <DescriptionIcon
            //                       src={item.descriptionImgSrc}
            //                       alt={item.title}
            //                     />
            //                   )
            //                 }
            //                 <Description>{item.description}</Description>
            //               </CalulatedInfo>
            //             )
            //           }
            //         </WidgetRight>
            //       </Span>
            //     </Widget>
            //   ))}
            // </StatsContainer>
          )
        }
      </Body>
    </OverviewWidgetContainer>
  );
};

export default OverviewWidget;
