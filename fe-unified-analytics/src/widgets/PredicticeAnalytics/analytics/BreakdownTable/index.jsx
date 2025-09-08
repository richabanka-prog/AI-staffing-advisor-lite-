import React, { useMemo, useState } from "react";

import {
  BreakdownTableContainer,
  ButtonsContainer,
  Header,
  PaginationContainer,
  SubHeaderContainer,
  TableContainer,
  Note,
} from "./styles";

import DataTable from "../../../../components/common/DataTable";
import Pagination from "../../../../components/common/Pagination";
import SearchBox from "../../../../components/common/SearchBox";
import Title from "../../../../components/common/Title";
import ColumnSelection from "../../../../components/ColumnSelection";
import Icon from "../../../../components/common/Icon";
import Modal from "../../../../components/common/Modal";
import DownloadReport from "./DownloadReport";

import { BREAKDOWN_TABLE_COLUMN_DEFAULTS, BREAKDOWN_TABLE_DEFAULT_SELECTIONS, getColumnsFromSelections, parseColumnOrderByColumns, parsePinnedColumns } from "./helpers";

const BreakdownTable = ({
  data,
  config,
  filters,
  combinedFilters,
  advancedFilters,
  advancedFiltersOptions
}) => {
  const [page, setPage] = useState(1)
  const [pageCount, setPageCount] = useState(0)
  const [searchText, setSearchText] = useState("")
  const [isColumnSelectionOpen, toggleColumnSelection] = useState(false)
  const [isDownloadReportOpen, toggleDownloadReport] = useState(false)
  const [columnSelections, setColumnSelections] = useState(BREAKDOWN_TABLE_DEFAULT_SELECTIONS)
  const [showBackfill, setShowBackfill] = useState(false)
  const [pinnedColumns, setPinnedColumns] = useState([])

  const filteredData = useMemo(() => {
    if (!searchText) return data;
    return data.filter(
      (item) =>
        item?.["Job Title"]?.toLowerCase().includes(searchText.toLowerCase()) ||
        item?.["Job Category"]?.toLowerCase().includes(searchText.toLowerCase()) ||
        item?.["Job ID"]?.toLowerCase().includes(searchText.toLowerCase())
    );
  }, [data, searchText]);

  const columns = useMemo(() => {
    if (!config) return []
    return getColumnsFromSelections({ data, config, source: filters?.source, selections: columnSelections, showBackfill, toggleBackfill: setShowBackfill });
  }, [data, config, filters?.source, columnSelections, showBackfill]);

  const columnsSelected = useMemo(() => {
    if (!columnSelections) {
      const defaultDimensions = BREAKDOWN_TABLE_COLUMN_DEFAULTS.dimensions
      let defaultMetrics = BREAKDOWN_TABLE_COLUMN_DEFAULTS.metrics.map(item => ({ ...item, options: item.options.map(opt => ({ ...opt, id: JSON.stringify(opt) })) }))

      return {
        dimensions: defaultDimensions,
        metrics: defaultMetrics,
        order: parseColumnOrderByColumns({ dimensions: defaultDimensions, metrics: defaultMetrics, order: columnSelections?.order })
      }
    }
    // Use the actual columnSelections instead of defaults
    const selectedDimensions = columnSelections.dimensions || BREAKDOWN_TABLE_DEFAULT_SELECTIONS.dimensions
    let selectedMetrics = columnSelections.metrics || BREAKDOWN_TABLE_DEFAULT_SELECTIONS.metrics
    return {
      dimensions: selectedDimensions,
      metrics: selectedMetrics,
      order: parseColumnOrderByColumns({ dimensions: selectedDimensions, metrics: selectedMetrics, order: columnSelections?.order })
    }
  }, [columnSelections])


  const handleColumnSelection = (selections) => {
    setColumnSelections(selections);
    toggleColumnSelection(false);
  };

  return (
    <BreakdownTableContainer>
      <Header>
        <Title text={config?.title || "Breakdown table"} />
        <SubHeaderContainer>
          <SearchBox
            placeholder={"Search by order title, order id"}
            value={searchText}
            autoFocus={false}
            clearIcon={true}
            onChange={setSearchText}
            searchBoxContainerStyle={{ padding: "0.3rem 1rem", width: "50%" }}
          />
          <ButtonsContainer>
            <Icon name="columns" onClick={() => toggleColumnSelection(true)} style={{ cursor: "pointer" }} />
            <Icon name="download-dark" onClick={() => toggleDownloadReport(true)} style={{ cursor: "pointer" }} />
          </ButtonsContainer>
        </SubHeaderContainer>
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
              pinnedColumns={parsePinnedColumns(columnsSelected)}
              onPinnedColumnsChange={setPinnedColumns}
            />
          </TableContainer>
        )
      }
      {
        (pageCount > 1 && !!data?.length) && (
          <PaginationContainer>
            <Note>
              <strong>Note : </strong>
              {`Showing the first 5000 records. Download the report to see all records.`}
            </Note>
            <Pagination
              pageCount={pageCount}
              currentPage={page}
              onPageChange={setPage}
            />
          </PaginationContainer>
        )
      }
      {
        isDownloadReportOpen && (
          <Modal position="center" className="DownloadReportModal" onClose={toggleDownloadReport} modalDialogStyle={{ height: "100vh" }}>
            <DownloadReport
              onClose={() => toggleDownloadReport(false)}
              filters={combinedFilters}
              advancedFilters={advancedFilters}
              advancedFiltersOptions={advancedFiltersOptions}
              widgetId="predictive_analytics_job_performance_table_pre_prod"
            />
          </Modal>
        )
      }
      {
        isColumnSelectionOpen && (
          <Modal position="center" className="ColumnSelectionModal" onClose={toggleColumnSelection} modalDialogStyle={{ height: "100vh" }}>
            <ColumnSelection
              dimensions={BREAKDOWN_TABLE_COLUMN_DEFAULTS.dimensions}
              metrics={BREAKDOWN_TABLE_COLUMN_DEFAULTS.metrics}
              selections={columnsSelected}
              onSubmit={handleColumnSelection}
              onClose={() => {
                toggleColumnSelection(false)
              }} />
          </Modal>
        )
      }

    </BreakdownTableContainer>
  );
};

export default BreakdownTable;