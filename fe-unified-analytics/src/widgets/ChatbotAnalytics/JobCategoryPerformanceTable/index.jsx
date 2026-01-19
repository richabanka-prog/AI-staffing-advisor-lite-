import React, { useMemo, useState } from "react";

import {
  Header,
  TitleContainer,
  PaginationContainer,
  SubHeaderContainer,
  TableWrapper,
  Note,
  Subtitle,
  HeaderContainer,
  JobCategoryPerformanceTableContainer,
  TitleTooltipContainer,
} from "./styles";

import DataTable from "../../../components/common/DataTable";
import Pagination from "../../../components/common/Pagination";
import SearchBox from "../../../components/common/SearchBox";
import Title from "../../../components/common/Title";
import WidgetDownload from "../../../components/common/WidgetDownload";
import WidgetEmptyState from "../../../components/common/WidgetEmptyState";

import { getColumns } from "./helpers";
import Tooltip from "../../../components/common/Tooltip";
import Icon from "../../../components/common/Icon";
import { useFetchWidgetData } from "../../../api/common";

const JobCategoryPerformanceTable = ({
  data,
  config,
  filters,
  widgetId,
  onDownload,
}) => {
  const [page, setPage] = useState(1);
  const [pageCount, setPageCount] = useState(0);
  const [searchText, setSearchText] = useState("");

  const filteredData = useMemo(() => {
    if (!searchText) return data;
    const localResults = data?.filter((item) =>
      item?.[config?.searchKey]?.toLowerCase().includes(searchText.toLowerCase())
    );
    return localResults;
  }, [data, searchText]);

  const columns = useMemo(() => {
    return getColumns(config, filteredData);
  }, [config, filteredData]);

  const totalRows = data?.[0]?.["Row Count"] || data?.length || 0;

  return (
    <JobCategoryPerformanceTableContainer>
      <Header>
        <HeaderContainer>
          <TitleContainer>
            <TitleTooltipContainer>
              <Title text={config?.title} />
              {!!config?.infoText && (
                <Tooltip text={config?.infoText} position={config?.tooltipStyle?.position} tooltipStyle={config?.tooltipStyle}>
                  <Icon name="info" height={14} width={14} />
                </Tooltip>
              )}
            </TitleTooltipContainer>
            {!!onDownload && <WidgetDownload onDownload={onDownload} />}
          </TitleContainer>
          <Subtitle>{config?.subtitle}</Subtitle>
        </HeaderContainer>
        <SubHeaderContainer>
          <SearchBox
            placeholder={"Search by job category"}
            value={searchText}
            autoFocus={false}
            clearIcon={true}
            onChange={setSearchText}
            searchBoxContainerStyle={{ padding: "0.3rem 1rem", width: "50%" }}
          />
        </SubHeaderContainer>
      </Header>
      {!!columns?.length && !!filteredData?.length && (
        <TableWrapper>
          <DataTable
            data={filteredData || []}
            columns={columns}
            headerOptionsEnabled={false}
            page={page}
            isLoading={false}
            onPageCountChange={(count) => {
              setPageCount(count);
              setPage(1);
            }}
            tableAdditionalWidth={100}
          />
        </TableWrapper>
      )}
      {(!filteredData?.length || !columns?.length) &&

        <WidgetEmptyState />
      }
      {pageCount > 1 && !!data?.length && (
        <PaginationContainer>
          <Note>
            <strong>Note : </strong>
            {(() => {
              const pageSize = 10;
              const displayedTotal = totalRows > 500 ? 500 : totalRows;
              const startRecord = (page - 1) * pageSize + 1;
              const endRecord = Math.min(page * pageSize, displayedTotal);

              if (totalRows > 500) {
                return `Showing ${startRecord}-${endRecord} of first 500 records (${totalRows} total).`;
              }
              return `Showing ${startRecord}-${endRecord} of ${totalRows} records.`;
            })()}
          </Note>
          <Pagination
            pageCount={pageCount}
            currentPage={page}
            onPageChange={setPage}
          />
        </PaginationContainer>
      )}
    </JobCategoryPerformanceTableContainer>
  );
};

export default JobCategoryPerformanceTable;
