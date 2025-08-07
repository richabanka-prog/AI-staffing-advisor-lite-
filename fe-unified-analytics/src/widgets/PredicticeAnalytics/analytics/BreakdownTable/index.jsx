import React, { useMemo, useState, useEffect } from "react";

import {
  BreakdownTableContainer,
  Header,
  TableContainer,
  PaginationContainer,
} from "./styles";

import DataTable from "../../../../components/common/DataTable";
import Pagination from "../../../../components/common/Pagination";
import SearchBox from "../../../../components/common/SearchBox";
import Title from "../../../../components/common/Title";

import { getColumns } from "./helpers";

const BreakdownTable = ({
  data,
  config,
  filters
}) => {
  const [page, setPage] = useState(1)
  const [pageCount, setPageCount] = useState(0)
  const [searchText, setSearchText] = useState("")

  const filteredData = useMemo(() => {
    if (!searchText) return data
    return data.filter(item => item?.["Job Title"]?.toLowerCase().includes(searchText.toLowerCase()) || item?.["Job Category"]?.toLowerCase().includes(searchText.toLowerCase()))
  }, [data, searchText])

  const columns = useMemo(() => {
    if (!config) return []
    return getColumns({ data, config, source: filters?.source });
  }, [data, config, filters?.source]);

  return (
    <BreakdownTableContainer>
      <Header>
        <Title text={config?.title || "Breakdown table"} />
        <SearchBox
          placeholder={"Search orders"}
          value={searchText}
          onChange={setSearchText}
          searchBoxContainerStyle={{ padding: "0.5rem 1rem", width: "50%" }}
        />
      </Header>
      {
        !!columns?.length && (
          <TableContainer>
            <DataTable
              data={filteredData || []}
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
    </BreakdownTableContainer>
  );
};

export default BreakdownTable;