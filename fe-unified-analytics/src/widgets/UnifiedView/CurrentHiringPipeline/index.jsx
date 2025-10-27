import React, { useMemo } from "react";

import {
  CurrentHiringPipelineWidgetContainer,
  Header,
  TableContainer,
  StatsContainer,
  Stat,
  StatsTitle,
  StatsValue,
  EmptyContainer,
  InfoContainer,
  InfoText
} from "./styles";

import Title from "../../../components/common/Title";
import DataTable from "../../../components/common/DataTable";
import EmptyText from "../../../components/common/EmptyText";
import Icon from "../../../components/common/Icon";
import WidgetDownload from "../../../components/common/WidgetDownload";

import { getColumns, getStats, parseTableData } from "./helpers";

const INFO_TEXT = "This data reflects the current status and does not change with the date range selected."

const CurrentHiringPipelineWidget = ({
  config,
  data,
  uiConfig,
  onDownload
}) => {
  const tableData = parseTableData(data, config)

  const columns = useMemo(() => {
    return getColumns(tableData, config);
  }, [tableData, config]);

  const stats = getStats(data, config)

  return (
    <CurrentHiringPipelineWidgetContainer>
      <Header>
        {!!config?.showTitle && <Title text={config?.title || ""} />}
        <InfoContainer>
          <Icon name="info" />
          <InfoText>{INFO_TEXT}</InfoText>
          {
            (!!onDownload) && (
              <WidgetDownload onDownload={onDownload} />
            )
          }
        </InfoContainer>
      </Header>
      {
        !!data?.length && (
          <>
            <StatsContainer>
              <Stat>
                <StatsTitle>Open jobs</StatsTitle>
                <StatsValue>{stats?.openReq}</StatsValue>
              </Stat>
              <Stat>
                <StatsTitle>Candidates</StatsTitle>
                <StatsValue>{stats?.activeCandidates}</StatsValue>
              </Stat>
              <Stat>
                <StatsTitle>Estimated hires from pipeline</StatsTitle>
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
          </>
        )
      }
      {
        !data?.length && (
          <EmptyContainer>
            <EmptyText text="No data available" />
          </EmptyContainer>
        )
      }
    </CurrentHiringPipelineWidgetContainer>
  );
};

export default CurrentHiringPipelineWidget;
