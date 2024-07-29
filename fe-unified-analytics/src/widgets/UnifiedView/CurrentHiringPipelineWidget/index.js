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

import { getColumns, getStats, parseTableData } from "./helpers";
import { MIXPANEL_ATTRIBUTES_KEY } from "../../../constants/AppConstants";
import { onTrackMixPanelEvent } from "../../../helpers/eventHandler";

const CurrentHiringPipelineWidget = ({
  config,
  data,
  filters,
  uiConfig,
  onTriggerLocalFilter,
}) => {
  const tableData = parseTableData(data, config)

  const columns = useMemo(() => {
    return getColumns(tableData, config);
  }, [tableData, config]);

  const stats = getStats(data, config)

  return (
    <CurrentHiringPipelineWidgetContainer>
      <Header screenWidth={uiConfig?.width}>
        {!!config?.showTitle && <Title text={config?.title || ""} />}
      </Header>
      <StatsContainer>
        <Stat>
          <StatsTitle>Current Open req</StatsTitle>
          <StatsValue>{stats?.openReq}</StatsValue>
        </Stat>
        <Stat>
          <StatsTitle>Active candidates</StatsTitle>
          <StatsValue>{stats?.activeCandidates}</StatsValue>
        </Stat>
        <Stat>
          <StatsTitle>Estimated hire in the next 30 days</StatsTitle>
          <StatsValue>{stats?.estimatedHire}</StatsValue>
        </Stat>
      </StatsContainer>
      {
        !!columns?.length && (
          <TableContainer>
            <DataTable
              data={tableData.slice(1)}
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
