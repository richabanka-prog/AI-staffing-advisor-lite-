import React, { useMemo } from "react";

import {
  StatListWidgetContainer,
  Header,
  Body,
  Insight,
} from "./styles";

import Title from "../../../components/common/Title";
import StatsCard from "../../../components/common/StatsCard";
import WidgetEmptyState from "../../../components/common/WidgetEmptyState";
import WidgetDownload from "../../../components/common/WidgetDownload";

import { parseStatList } from "./helpers";

const StatListWidget = ({
  data,
  config,
  onDownload
}) => {
  const metrics = useMemo(() => {
    if (!data?.length || !config) return []
    return parseStatList({ data, config })
  }, [data, config])

  const orientation = config?.orientation || "vertical";

  return (
    <StatListWidgetContainer isEmpty={!metrics?.length}>
      <Header>
        <Title text={config?.title || ""} />
        {
          (!!onDownload) && (
            <WidgetDownload onDownload={onDownload} />
          )
        }
      </Header>
      <Body orientation={orientation}>
        {
          !!metrics?.length && (
            <>
              {
                metrics.map((item, index) => (
                  <StatsCard
                    key={index}
                    icon={item.icon}
                    title={item.title}
                    value={item.value}
                    actualValue={item.actualValue}
                    diff={item.diff?.text}
                    diffIcon={item.diff?.icon || null}
                    iconHeight={config?.iconHeight}
                    iconWidth={config?.iconWidth}
                    titleAtTop={config?.titleAtTop}
                    infoText={item?.infoText}
                    description={item.description}
                    showDiff={item.showDiff}
                    showActualValueOnHover={true}
                  />
                ))
              }
              <Insight>{data.insight}</Insight>
            </>
          )
        }
        {
          !metrics?.length && <WidgetEmptyState />
        }
      </Body>
    </StatListWidgetContainer >
  );
};

export default StatListWidget;