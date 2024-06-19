import React, { useMemo, useState, useEffect } from "react";

import {
  CurrentHiringPipelineWidgetContainer,
  Header,
  TableContainer,
  StatsContainer,
  Stat,
  StatsTitle,
  StatsValue
} from "./styles";

import Title from "../../../components/common/Title";
import DataTable from "../../../components/common/DataTable";

import { getColumns } from "./helpers";
import { MIXPANEL_ATTRIBUTES_KEY } from "../../../constants/AppConstants";
import { onTrackMixPanelEvent } from "../../../helpers/eventHandler";

const CurrentHiringPipelineWidget = ({
  config,
  data,
  filters,
  uiConfig,
  onTriggerLocalFilter,
}) => {
  const columns = useMemo(() => {
    return getColumns(config);
  }, [config]);

  return (
    <CurrentHiringPipelineWidgetContainer>
      <Header screenWidth={uiConfig?.width}>
        {!!config?.showTitle && <Title text={config?.title || ""} />}
      </Header>
      <StatsContainer>
        <Stat>
          <StatsTitle>Current Open req</StatsTitle>
          <StatsValue>924</StatsValue>
        </Stat>
        <Stat>
          <StatsTitle>Active candidates</StatsTitle>
          <StatsValue>26332</StatsValue>
        </Stat>
        <Stat>
          <StatsTitle>Estimated hire in the next 30 days</StatsTitle>
          <StatsValue>60</StatsValue>
        </Stat>
      </StatsContainer>
      {
        !!columns?.length && (
          <TableContainer>
            <DataTable
              data={data}
              columns={columns}
              headerOptionsEnabled={false}
            />
          </TableContainer>
        )
      }
    </CurrentHiringPipelineWidgetContainer>
  );
};

export default CurrentHiringPipelineWidget;
