import React, { useMemo, useState, useEffect } from "react";

import {
  BreakdownByContainer,
  Header,
  TitleContainer,
  TableContainer,
  PaginationContainer,
} from "./styles";

import Title from "../../../../../../components/common/Title";
import DataTable from "../../../../../../components/common/DataTable";
import Pagination from "../../../../../../components/common/Pagination";
import PerformanceFilters from "./Filters";
import Dropdown from '../../../../../../components/common/Dropdown';
import SearchBox from "../../../../../../components/common/SearchBox";

import { getColumns } from "./helpers";

const CUSTOM_OPTIONS_CONTAINER_STYLE = {
  left: 0,
  right: "auto",
  maxHeight: "30vh",
};

const BreakdownBy = ({ data, source }) => {
  const [sortSelection, setSortSelection] = useState(null);
  const [selectedMetric, setSelectedMetric] = useState({ key: "jobs", display: "Jobs" });
  const [page, setPage] = useState(1)
  const [pageCount, setPageCount] = useState(0)
  const [searchText, setSearchText] = useState("")

  const columns = useMemo(() => {
    return getColumns(data, source);
  }, [data, source]);

  useEffect(() => {
    if (!!data?.filters?.length)
      setSortSelection(ss => ss || data.filters[0]);
  }, [data?.filters?.length]);

  const filteredData = source === "Sponsored" ? data.filter(item => !!item.JOVEO_CLICKS) : data


  return (
    <BreakdownByContainer>
      <Header>
        {/* <TitleContainer>
          <Title text="Breakdown by" />
          <Dropdown
            idKey="display"
            valueKey="display"
            options={[
              { key: "jobs", display: "Jobs" },
              { key: "job-types", display: "Job types" },
              { key: "sourcers", display: "Sourcers" },
              { key: "regions", display: "Regions" },
              { key: "cost-centres", display: "Cost centres" },
              { key: "branches", display: "Branches" },
            ]}
            selected={selectedMetric}
            onChange={(option) => setSelectedMetric(option)}
            customOptionsContainerStyle={CUSTOM_OPTIONS_CONTAINER_STYLE}
            style={{ zIndex: 2 }}
          />
        </TitleContainer> */}
        {/* <PerformanceFilters
          options={data?.filters}
          selected={sortSelection}
          onChange={setSortSelection}
        /> */}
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
    </BreakdownByContainer>
  );
};

export default BreakdownBy;