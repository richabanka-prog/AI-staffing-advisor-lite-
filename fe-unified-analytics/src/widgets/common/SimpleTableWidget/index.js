import React, { useMemo, useState } from "react";

import {
  SimpleTableWidgetContainer,
  Header,
  TableContainer,
  PaginationContainer
} from "./styles";

import Title from "../../../components/common/Title";
import DataTable from "../../../components/common/DataTable";
import Pagination from "../../../components/common/Pagination";
import PerformanceFilters from "./PerformanceFilters";

import { getColumns } from "./helpers";

const SimpleTableWidget = ({ config, data, uiConfig }) => {
  const [sortSelection, setSortSelection] = useState(null);
  const [page, setPage] = useState(1)
  const [pageCount, setPageCount] = useState(0)

  const columns = useMemo(() => {
    return getColumns(config);
  }, [config]);

  return (
    <SimpleTableWidgetContainer>
      <Header>
        {!!config?.showTitle && <Title text={config?.title || ""} />}
        {!!config?.sortSelection && data?.length && (
          <PerformanceFilters
            options={config?.sortOptions}
            selected={sortSelection}
            onChange={setSortSelection}
          />
        )}
      </Header>
      {
        !!columns?.length && (
          <TableContainer>
            <DataTable
              data={data}
              columns={columns}
              tableContainerStyle={{ maxHeight: "467px" }}
              headerOptionsEnabled={false}
              page={page}
              onPageCountChange={(count) => {
                setPageCount(count)
                setPage(1)
              }}
            />
          </TableContainer>
        )
      }
      {
        (pageCount > 0 && !!data?.length) && (
          <PaginationContainer>
            <Pagination
              pageCount={pageCount}
              currentPage={page}
              onPageChange={setPage}
            />
          </PaginationContainer>
        )
      }
    </SimpleTableWidgetContainer>
  );
};

export default SimpleTableWidget;
