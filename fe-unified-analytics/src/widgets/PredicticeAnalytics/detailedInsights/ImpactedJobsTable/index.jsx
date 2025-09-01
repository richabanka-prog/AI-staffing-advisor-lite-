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
import PerformanceFilters from "./PerformanceFilters";

import { getColumns, JOB_FILTERS } from "./helpers";

const ImpactedJobs = ({
  data,
  config,
  insight,
  filters
}) => {
  const [page, setPage] = useState(1)
  const [pageCount, setPageCount] = useState(0)
  const [searchText, setSearchText] = useState("")
  const [selectedFilter, setSelectedFilter] = useState(null)

  const filteredData = useMemo(() => {
    if (!!selectedFilter && insight && !!data?.length) {
      if (selectedFilter?.key === JOB_FILTERS[0].key) {
        const orderIds = JSON.parse(insight?.["Order Ids"])?.map(item => item?.toString())
        const impacted = data?.filter(item => orderIds?.includes(item["Job ID"]))
        return impacted
      } else {
        return data
      }
    }
    return []
  }, [data, insight, selectedFilter])

  const columns = useMemo(() => {
    if (!config) return []
    return getColumns(filteredData, config);
  }, [filteredData, config]);

  useEffect(() => {
    setSelectedFilter(sf => !sf ? JOB_FILTERS[0] : sf)
  }, [])

  return (
    <ImpactedJobsContainer>
      <Header>
        <SearchBox
          placeholder={"Search orders"}
          value={searchText}
          onChange={setSearchText}
          searchBoxContainerStyle={{ padding: "0.5rem 1rem" }}
        />
        <PerformanceFilters
          options={JOB_FILTERS}
          selected={selectedFilter}
          onChange={setSelectedFilter}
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
        (pageCount > 1 && !!filteredData?.length) && (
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