import React, { useMemo, useState, useEffect } from "react";

import {
  BreakdownByContainer,
  Header,
  TitleContainer,
  TableContainer,
  PaginationContainer,
} from "./styles";

import Title from "../../../../components/common/Title";
import DataTable from "../../../../components/common/DataTable";
import Pagination from "../../../../components/common/Pagination";
import PerformanceFilters from "./Filters";
import Dropdown from '../../../../components/common/Dropdown';

import { getColumns } from "./helpers";

const CUSTOM_OPTIONS_CONTAINER_STYLE = {
  left: 0,
  right: "auto",
  maxHeight: "30vh",
};

const BreakdownBy = ({ data }) => {
  const [sortSelection, setSortSelection] = useState(null);
  const [selectedMetric, setSelectedMetric] = useState({ key: "jobs", display: "Jobs" });
  const [page, setPage] = useState(1)
  const [pageCount, setPageCount] = useState(0)

  const columns = useMemo(() => {
    return getColumns(data);
  }, [data]);

  useEffect(() => {
    if (!!data?.filters?.length)
      setSortSelection(ss => ss || data.filters[0]);
  }, [data?.filters?.length]);

  console.log({ data })

  return (
    <BreakdownByContainer>
      <Header>
        <TitleContainer>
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
        </TitleContainer>
        <PerformanceFilters
          options={data?.filters}
          selected={sortSelection}
          onChange={setSortSelection}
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