import React from "react";

import {
  Body,
  Header,
  HiringFunnelContainer
} from "./styles";

import Title from "../../../../../components/common/Title";
import WidgetEmptyState from "../../../../../components/common/WidgetEmptyState";
import WidgetDownload from "../../../../../components/common/WidgetDownload";

import FunnelWidget from "../../../../common/FunnelWidget";
import ColumnStepWidget from "../ColumnStepWidget";

const HistoricHiringFunnelWidget = ({
  data,
  config,
  uiConfig,
  onDownload
}) => {
  const hasValidData = data && data.length > 0;

  return (
    <HiringFunnelContainer>
      <Header>
        {!!config?.showTitle && <Title text={config.title} />}
        {!!onDownload && <WidgetDownload onDownload={onDownload} />}
      </Header>
      <Body>
        {hasValidData ? (
          <>
            <FunnelWidget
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
