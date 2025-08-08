import React, { useMemo, useState, useEffect } from "react";

import {
  ImpactedJobsContainer,
  Header,
  TitleContainer,
  TableContainer,
  PaginationContainer,
} from "./styles";

import DataTable from "../../../../components/common/DataTable";
import Pagination from "../../../../components/common/Pagination";
import SearchBox from "../../../../components/common/SearchBox";

import { getColumns } from "./helpers";

const ImpactedJobs = ({
  data,
  config,
  filters
}) => {
  const [page, setPage] = useState(1)
  const [pageCount, setPageCount] = useState(0)
  const [searchText, setSearchText] = useState("")

  const columns = useMemo(() => {
    if (!config) return []
    return getColumns(data, config);
  }, [data, config]);

  return (
    <ImpactedJobsContainer>
      <Header>
        <SearchBox
          placeholder={"Search jobs"}
          value={searchText}
          onChange={setSearchText}
          searchBoxContainerStyle={{ padding: "0.5rem 1rem" }}
        />
      </Header>
      {
        !!columns?.length && (
          <TableContainer>
            <DataTable
              data={data || []}
              columns={columns}
              headerOptionsEnabled={false}
              page={page}
              searchText={searchText}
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
    </ImpactedJobsContainer>
  );
};

export default ImpactedJobs;