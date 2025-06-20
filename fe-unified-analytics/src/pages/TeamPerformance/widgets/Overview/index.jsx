import React, { useMemo } from "react";

import {
  StatListWithIconWidgetContainer,
  Header,
  StatsContainer,
} from "./styles";

import Title from "../../../../components/common/Title";
import StatsCard from "./Card";
import WidgetEmptyState from "../../../../components/common/WidgetEmptyState";

import { parseData } from "./helpers";

const StatListWithIconWidget = ({ data, config, uiConfig }) => {
  const breakdownData = useMemo(() => {
    return parseData(data, config);
  }, [data, config]);

  const orientation = config?.orientation || "horizontal";

  const isDescriptionRequired = Boolean(
    config?.dataConfig?.[0]?.descriptionTargetKey
  );

  return (
    <StatListWithIconWidgetContainer isEmpty={!breakdownData?.length}>
      <Header>
        <Title text="Overview" />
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
              description={item.description}
              key={index}
              diffIcon={item.diffIcon || null}
              iconHeight={config?.iconHeight}
              iconWidth={config?.iconWidth}
              titleAtTop={config?.titleAtTop}
            />
          ))}
          <p style={{ fontSize: "14px", color: "#718096", fontWeight: "400", alignSelf: "flex-start" }}>On average, a sourcer handles 15 open requisitions, with 8 exceeding this average.</p>
        </StatsContainer>
      )}
      {!breakdownData?.length && <WidgetEmptyState />}
    </StatListWithIconWidgetContainer>
  );
};

export default StatListWithIconWidget;
