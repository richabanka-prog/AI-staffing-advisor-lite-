import React, { useMemo, useState, useEffect } from "react";

import {
  PerformanceBreakdownWidgetContainer,
  Header,
  TableContainer,
  PaginationContainer,
  Footer,
} from "./styles";

import Title from "../../../components/common/Title";
import DataTable from "../../../components/common/DataTable";
import Pagination from "../../../components/common/Pagination";

import { getColumns } from "./helpers";
import Download from "../../../components/common/WidgetDownload";

const PerformanceBreakdown = ({
  config,
  data,
  filters,
  uiConfig,
  onFilterChange,
  onDownload
}) => {
  const [page, setPage] = useState(1)
  const [pageCount, setPageCount] = useState(0)

  const columns = useMemo(() => {
    return getColumns(config, data);
  }, [config, data]);

  return (
    <PerformanceBreakdownWidgetContainer>
      <Header screenWidth={uiConfig?.width}>
        {!!config?.showTitle && <Title text={config?.title || ""} />}
        {
          !!onDownload && <Download onDownload={onDownload} />
        }
      </Header>
      {
        !!columns?.length && (
          <TableContainer>
            <DataTable
              data={data}
              columns={columns}
              headerOptionsEnabled={false}
              // sortingEnabled={false}
              page={page}
              onPageCountChange={(count) => {
                setPageCount(count)
                setPage(1)
              }}
            />
          </TableContainer>
        )
      }
      <Footer>
        {
          (pageCount > 1 && !!data?.length) && (
            <PaginationContainer>
              <Pagination
                pageCount={pageCount}
                currentPage={page}
                onPageChange={setPage}
              />
            </PaginationContainer>
          )
        }
      </Footer>
    </PerformanceBreakdownWidgetContainer>
  );
};

export default PerformanceBreakdown;
