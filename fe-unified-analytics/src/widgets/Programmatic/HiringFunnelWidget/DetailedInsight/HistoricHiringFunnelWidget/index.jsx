import React from "react";

import {
  Body,
  Header,
  HiringFunnelContainer
} from "./styles";

import Title from "../../../../../components/common/Title";
import WidgetEmptyState from "../../../../../components/common/WidgetEmptyState";

import HiringFunnelWidget from "../..";
import ColumnStepWidget from "../ColumnStepWidget";

const HistoricHiringFunnelWidget = ({
  data,
  config,
  uiConfig
}) => {
  const hasValidData = data && data.length > 0;

  return (
    <HiringFunnelContainer>
      <Header>
        {
          !!config?.showTitle && <Title text={config.title} />
        }
      </Header>
      <Body>
        {hasValidData ? (
          <>
            <HiringFunnelWidget
              data={data}
              config={config?.funnelConfig}
              uiConfig={uiConfig}
            />
            <ColumnStepWidget
              data={data}
              config={config?.timeToFillConfig}
              uiConfig={uiConfig}
            />
          </>
        ) : (
          <WidgetEmptyState />
        )}
      </Body>
    </HiringFunnelContainer>
  );
};

export default HistoricHiringFunnelWidget;
