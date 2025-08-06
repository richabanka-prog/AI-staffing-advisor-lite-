import React, { useEffect, useMemo, useState } from "react";

import {
  Header,
  LandingPageTableWidgetContainer,
  PaginationContainer,
  TableContainer
} from "./styles";

import DataTable from "../../../../../components/common/DataTable";
import Pagination from "../../../../../components/common/Pagination";
import Title from "../../../../../components/common/Title";

import Dropdown from "../../../../../components/common/Dropdown";
import { getColumns } from "./helpers";

const LandingPageTableWidget = ({ data, setScrollToBottom = () => {}, setSelectedTab = () => {} , style = {} , changeFilter, setChangeFilter}) => {
  const [page, setPage] = useState(1)
  const [pageCount, setPageCount] = useState(0)
  const [selectedFilter, setSelectedFilter] = useState(null)
  const columns = useMemo(() => {
    return getColumns(data, setScrollToBottom, setSelectedTab);
  }, [data]);

  const handleFilterChange = (option) => {
    setSelectedFilter(option)
    setChangeFilter(false)
  }

  useEffect(() => {
    if( !!data && !!data?.filters) {
      setSelectedFilter(data?.filters[0])
    }
  }, [data])

  useEffect(() => {
    if(changeFilter) {
      setSelectedFilter(data?.filters[1])
      setScrollToBottom(false)
    }
  }, [changeFilter])

  return (
    <LandingPageTableWidgetContainer style={style}>
      <Header >
        <Title text={data?.title} />
        {data?.filters && 
          <Dropdown
            options={data?.filters}
            onChange={handleFilterChange}
            selected={selectedFilter}
            placeholder="Select filter"
            idKey="key"
            valueKey="title"
            style={{zIndex: 5 }}
        />}
      </Header>
      {
        !!columns?.length && (
          <TableContainer>
            <DataTable
              data={data?.rows[selectedFilter?.key] || []}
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
    </LandingPageTableWidgetContainer>
  );
};

export default LandingPageTableWidget;