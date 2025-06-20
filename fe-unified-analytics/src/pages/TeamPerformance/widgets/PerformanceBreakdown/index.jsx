import React, { useMemo, useState, useEffect } from "react";

import {
  SimpleTableWidgetContainer,
  Header,
  TableContainer,
  PaginationContainer,
  InfoBox,
  InfoText,
} from "./styles";

import Title from "../../../../components/common/Title";
import DataTable from "../../../../components/common/DataTable";
import Pagination from "../../../../components/common/Pagination";
import PerformanceFilters from "./Filters";
import Icon from '../../../../components/common/Icon';

import { getColumns } from "./helpers";

const SimpleTableWidget = ({ data }) => {
  const [sortSelection, setSortSelection] = useState(null);
  const [page, setPage] = useState(1)
  const [pageCount, setPageCount] = useState(0)

  const columns = useMemo(() => {
    return getColumns(data);
  }, [data]);

  const onSortFilterChange = (option) => {
  };

  // useEffect(() => {
  //   if (!!filters?.sort && !!config?.sortOptions?.length)
  //     setSortSelection(config.sortOptions.find((item) => item.key === filters.sort));
  // }, [filters, config?.sortOptions]);

  return (
    <SimpleTableWidgetContainer>
      <Header >
        <Title text="Performance breakdown" />
        <PerformanceFilters
          options={data?.filters}
          selected={sortSelection}
          onChange={onSortFilterChange}
        />
      </Header>
      {
        !!columns?.length && (
          <TableContainer>
            {/* <InfoBox>
              <Icon name="info" />
              <InfoText>Your current position is <b>{data?.current_position}th</b> in the leaderboard.</InfoText>
            </InfoBox> */}
            <DataTable
              data={data?.rows}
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
