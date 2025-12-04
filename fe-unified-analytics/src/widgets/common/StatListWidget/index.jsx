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

import { parseStatList } from "./helpers";

const StatListWidget = ({
  data,
  config
}) => {
  const metrics = useMemo(() => {
    if (!data?.length || !config) return []
    return parseStatList({ data, config })
  }, [data, config])

  const orientation = config?.orientation || "vertical";

  console.log({ metrics })

  return (
    <StatListWidgetContainer isEmpty={!metrics?.length}>
      <Header>
        <Title text={config?.title || ""} />
      </Header>
      {
        !!metrics?.length && (
          <StatsContainer
            orientation={orientation}
          >
            {
              metrics.map((item, index) => (
                <Card
                  key={index}
                  icon={item.icon}
                  title={item.title}
                  value={item.value}
                  iconHeight={config?.iconHeight || 24}
                  iconWidth={config?.iconWidth || 24}
                  change={item.diff?.text}
                  changeIcon={item.diff?.icon}
                />
              ))
            }
            <Insight>{data.insight}</Insight>
          </StatsContainer>
        )
      }
      {
        !metrics?.length && <WidgetEmptyState />
      }
    </StatListWidgetContainer>
  );
};

export default StatListWidget;