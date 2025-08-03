import React, { useMemo, useState, useEffect } from "react";

import {
  SimpleTableWidgetContainer,
  Header,
  TableContainer,
  PaginationContainer,
} from "./styles";

import Title from "../../../../../components/common/Title";
import DataTable from "../../../../../components/common/DataTable";
import Pagination from "../../../../../components/common/Pagination";

import { getColumns } from "./helpers";

const SimpleTableWidget = ({ data }) => {
  const [sortSelection, setSortSelection] = useState(null);
  const [page, setPage] = useState(1)
  const [pageCount, setPageCount] = useState(0)

  const columns = useMemo(() => {
    return getColumns(data);
  }, [data]);

  return (
    <SimpleTableWidgetContainer>
      <Header >
        <Title text={data?.title} />
      </Header>
      {
        !!columns?.length && (
          <TableContainer>
            <DataTable
              data={data?.rows || []}
              columns={columns}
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
    </SimpleTableWidgetContainer>
  );
};

export default SimpleTableWidget;