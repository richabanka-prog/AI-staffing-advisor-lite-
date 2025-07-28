import React, { useMemo } from "react";

import {
  StatListWidgetContainer,
  Header,
  StatsContainer,
  Insight,
} from "./styles";

import Title from "../../../components/common/Title";
import Card from "./Card";
import WidgetEmptyState from "../../../components/common/WidgetEmptyState";

const StatListWidget = ({
  data,
  config
}) => {
  const metrics = useMemo(() => {
    if (!data?.length || !config) return []
    return parseStatList({ data, config })
  }, [data])

  const orientation = "vertical";

  return (
    <StatListWidgetContainer isEmpty={!breakdownData?.length}>
      <Header>
        <Title text={config?.title || ""} />
      </Header>
      {
        !!metrics?.length && (
          <StatsContainer
            orientation={orientation}
          >
            {
              breakdownData.map((item, index) => (
                <Card
                  key={index}
                  icon={item.icon}
                  title={item.title}
                  value={item.value}
                  iconHeight={config?.iconHeight || 24}
                  iconWidth={config?.iconWidth || 24}
                  change={item.change}
                  changeIcon={item.changeIcon}
                />
              ))
            }
            <Insight>{data.insight}</Insight>
          </StatsContainer>
        )
      }
      {
        !breakdownData?.length && <WidgetEmptyState />
      }
    </StatListWidgetContainer>
  );
};

export default StatListWidget;