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

  useEffect(() => {
    if (!!data?.filters?.length)
      setSortSelection(ss => ss || data.filters[0]);
  }, [data?.filters?.length]);

  return (
    <SimpleTableWidgetContainer>
      <Header >
        <Title text="Leaderboard" />
        {/* <PerformanceFilters
          options={data?.filters}
          selected={sortSelection}
          onChange={setSortSelection}
        /> */}
      </Header>
      {
        !!columns?.length && (
          <TableContainer>
            <InfoBox>
              <Icon name="info" />
              <InfoText>Your current position is <b>{data?.current_position}th</b> in the leaderboard.</InfoText>
            </InfoBox>
            <DataTable
              data={data?.rows?.[sortSelection] || []}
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
