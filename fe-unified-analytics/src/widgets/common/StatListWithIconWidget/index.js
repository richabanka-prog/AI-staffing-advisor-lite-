import React, { useMemo } from "react";

import {
  StatListWithIconWidgetContainer,
  Header,
  StatsContainer,
  EmptyContainer
} from "./styles";

import Title from "../../../components/common/Title";
import StatsCard from "../../../components/common/StatsCard";
import EmptyText from "../../../components/common/EmptyText";

import { parseData } from "./helpers";

const StatListWithIconWidget = ({ data, config, uiConfig }) => {
  const breakdownData = useMemo(() => {
    return parseData(data, config);
  }, [data, config]);

  console.log('breakdownData',breakdownData)

  const orientation = config?.orientation || "horizontal";

  return (
    <StatListWithIconWidgetContainer>
      <Header>
        {!!config?.showTitle && <Title text={config?.title || ""} />}
      </Header>
      {
        !!breakdownData?.length && (
          <StatsContainer orientation={orientation}>
            {
              breakdownData.map((item, index) => (
                <StatsCard
                  icon={item.icon}
                  title={item.title}
                  value={item.value}
                  description={item.description}
                  key={index}
                />
              ))
            }
          </StatsContainer>
        )
      }
      {
        !breakdownData?.length && (
          <EmptyContainer>
            <EmptyText text="No data available" />
          </EmptyContainer>
        )
      }
    </StatListWithIconWidgetContainer>
  );
};

export default StatListWithIconWidget;
