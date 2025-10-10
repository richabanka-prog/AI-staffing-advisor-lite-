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
  EmptyStateContainer
} from "./styles";

import Title from "../../../../../components/common/Title";
import DataTable from "../../../../../components/common/DataTable";
import WidgetEmptyState from "../../../../../components/common/WidgetEmptyState";
import { parseHiringPipelineData, parseStatsData, getRowColorClass } from "./helpers";

const HiringPipelineWidget = ({ data, config }) => {
  const [page, setPage] = useState(1);
  const [pageCount, setPageCount] = useState(1);
  
  const { tableData, columns } = useMemo(() => {
    return parseHiringPipelineData({ data: data?.tableData, config });
  }, [data, config]);
  
  const stats = useMemo(() => {
    return parseStatsData({ statsData: data?.statsData, config });
  }, [data, config]);
  
  // Add row class names for styling
  const processedTableData = useMemo(() => {
    return tableData.map(row => ({
      ...row,
      _rowClassName: getRowColorClass(row.Metric)
    }));
  }, [tableData]);
  
  if ((!tableData?.length && !stats?.length)) {
    return (
      <HiringPipelineWidgetContainer>
        <EmptyStateContainer>
          <WidgetEmptyState />
        </EmptyStateContainer>
      </HiringPipelineWidgetContainer>
    );
  }
 
  return (
    <HiringPipelineWidgetContainer>
      {config?.showTitle && (
        <Header>
          <Title text={config?.title || "Current hiring pipeline"} />
        </Header>
      )}
      
      <ContentContainer>
        {/* Left side - Stats */}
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
        
        {/* Right side - Table */}
        {tableData?.length > 0 && columns?.length > 0 && (
          <TableContainer>
            <DataTable
              data={processedTableData}
              columns={columns}
              headerOptionsEnabled={false}
              page={page}
              onPageCountChange={(count) => {
                setPageCount(count);
                setPage(1);
              }}
              tableAdditionalWidth={0}
            />
          </TableContainer>
        )}
      </ContentContainer>
    </HiringPipelineWidgetContainer>
  );
};

export default HiringPipelineWidget;
