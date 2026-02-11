import React, { useMemo } from "react";

import {
  StatListWithIconWidgetContainer,
  Header,
  StatsContainer,
} from "./styles";

import Title from "../../../../../components/common/Title";
import StatsCard from "../../../../../components/common/StatsCard";
import WidgetEmptyState from "../../../../../components/common/WidgetEmptyState";
import WidgetDownload from "../../../../../components/common/WidgetDownload";

import { parseData } from "./helpers";

const StatListWithIconWidget = ({ data, config, uiConfig, onDownload }) => {
  const breakdownData = useMemo(() => {
    return parseData(data, config);
  }, [data, config])

  const orientation = config?.orientation || "horizontal";

  const isDescriptionRequired = Boolean(
    config?.dataConfig?.[0]?.descriptionKey
  );

  return (
    <StatListWithIconWidgetContainer isEmpty={!breakdownData?.length}>
      <Header>
        {!!config?.showTitle && <Title text={config?.title || ""} />}
        {
          (!!onDownload) && (
            <WidgetDownload onDownload={onDownload} />
          )
        }
      </Header>
      {!!breakdownData?.length && (
        <StatsContainer
          orientation={orientation}
          isDescriptionRequired={isDescriptionRequired}
        >
          {breakdownData.map((item, index) => (
            <StatsCard
              icon={item.icon}
              title={item.title}
              value={item.value}
              additionalInfo={item.additionalInfo}
              description={item.description}
              key={index}
              diffIcon={item.diffIcon || null}
              iconHeight={config?.iconHeight}
              iconWidth={config?.iconWidth}
              titleAtTop={config?.titleAtTop}
              infoText={item.infoText}
              tooltipStyle={config?.tooltipStyle || {}}
            />
          ))}
        </StatsContainer>
      )}
      {!breakdownData?.length && <WidgetEmptyState />}
    </StatListWithIconWidgetContainer>
  );
};

export default StatListWithIconWidget;
