import React, { useMemo, useState } from "react";
import {
  HiringPipelineWidgetContainer,
  Header,
  ContentContainer,
  StatsContainer,
  StatCard,
  StatTitle,
  StatValue,
  TableContainer,
  EmptyStateContainer,
} from "./styles";

import Title from "../../../../../components/common/Title";
import DataTable from "../../../../../components/common/DataTable";
import WidgetEmptyState from "../../../../../components/common/WidgetEmptyState";
import WidgetDownload from "../../../../../components/common/WidgetDownload";
import { parseStatsData, getRowColorClass, getColumns, parseTableData } from "./helpers";

const HiringPipelineWidget = ({ data, config, filters, onDownload }) => {
  const [page, setPage] = useState(1);

  const sortOrder = filters?.hiringFunnelFilter?.split(",").filter(Boolean) || [];

  const tableData = useMemo(() => {
    return parseTableData(data, config, sortOrder);
  }, [data, config, sortOrder]);

  const columns = useMemo(() => {
    return getColumns({ data: tableData, config, sortOrder });
  }, [tableData, config, sortOrder]);

  const stats = useMemo(() => {
    return parseStatsData({ data, config });
  }, [data, config]);

  return (
    <HiringPipelineWidgetContainer>
      {config?.showTitle && (
        <Header>
          <Title text={config?.title || "Current hiring pipeline"} />
          {!!onDownload && <WidgetDownload onDownload={onDownload} />}
        </Header>
      )}

      {!!tableData?.length && !!columns?.length && (
        <ContentContainer>
          {config?.stats?.show && stats?.length > 0 && (
            <StatsContainer>
              {stats.map((stat, index) => (
                <StatCard key={index}>
                  <StatTitle>{stat.title}</StatTitle>
                  <StatValue>{stat.value}</StatValue>
                </StatCard>
              ))}
            </StatsContainer>
          )}

          {tableData?.length > 0 && columns?.length > 0 && (
            <TableContainer>
              <DataTable
                data={tableData}
                columns={columns}
                headerOptionsEnabled={false}
                // page={page}
                // onPageCountChange={(count) => {
                //   setPageCount(count);
                //   setPage(1);
                // }}
                tableAdditionalWidth={0}
                sortingEnabled={false}
              />
            </TableContainer>
          )}
        </ContentContainer>
      )}
      {!tableData?.length || (!columns?.length && <WidgetEmptyState />)}
    </HiringPipelineWidgetContainer>
  );
};

export default HiringPipelineWidget;
