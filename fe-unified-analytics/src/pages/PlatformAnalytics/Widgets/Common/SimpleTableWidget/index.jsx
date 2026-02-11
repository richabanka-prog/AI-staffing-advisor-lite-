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
import Dropdown from "../../../../../components/common/Dropdown";

const SimpleTableWidget = ({ data, setScrollToBottom = () => { }, setSelectedTab = () => { }, style = {} }) => {
  const [page, setPage] = useState(1)
  const [pageCount, setPageCount] = useState(0)
  const [selectedFilter, setSelectedFilter] = useState(null)
  const columns = useMemo(() => {
    return getColumns(data, setScrollToBottom, setSelectedTab);
  }, [data]);

  const handleFilterChange = (option) => {
    setSelectedFilter(option)
  }

  useEffect(() => {
    if (!!data && !!data?.filters) {
      setSelectedFilter(data?.filters[0])
    }
  }, [data])

  return (
    <SimpleTableWidgetContainer style={style}>
      <Header >
        <Title text={data?.title} />
        {!!data?.filters?.length &&
          <Dropdown
            options={data?.filters}
            onChange={handleFilterChange}
            selected={selectedFilter}
            placeholder="Select filter"
            idKey="key"
            valueKey="title"
            style={{ zIndex: 5 }}
          />}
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